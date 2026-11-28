/**
 * Porosty i miasto (2D, SVG) – dwa widoki do lekcji o wpływie człowieka na ekosystemy.
 *
 * Widok „porosty”: kawałek kory drzewa liściastego z gałązką. Suwak stężenia SO₂ (umowna skala 0–100,
 * bez jednostek) przesuwa stan powietrza przez skalę porostową z lekcji (strefy VII → I). Każda plecha ma
 * swój próg – najpierw znikają krzaczkowate (największa powierzchnia styku z powietrzem), potem listkowate,
 * na końcu skorupiaste; w strefie I na korze zostaje co najwyżej zielony nalot glonów.
 *   strefy VI–VII – krzaczkowate (oraz listkowate i skorupiaste), IV–V – listkowate i skorupiaste,
 *   II–III – tylko skorupiaste, I – pustynia porostowa.
 *
 * Widok „podworko”: szkolne podwórko z 20 kafelków (na start 80% kostki, reszta krótko koszony trawnik).
 * Kliknięcie kafelka zamienia go: kostka → ogród deszczowy → drzewo → kostka, trawnik → łąka kwietna → drzewo
 * → trawnik. Paski pokazują kierunek skutków, o których mówi lekcja: nagrzewanie (wyspa ciepła), wsiąkanie
 * wody (kałuże po burzy przy wejściu) i pokarm dla zapylaczy. Wartości pasków są umowne (porównanie, nie pomiar).
 *
 * Elementy (id → YAML `parts`):
 *   porosty:  kora, glony, skorupiaste, listkowate, krzaczkowate, skala
 *   podwórko: podworko, kaluze, cieplo, woda, zapylacze
 * Stan (`state` / `controls`):
 *   widok   ("porosty") – "porosty" | "podworko",
 *   so2     (20)        – stężenie SO₂, 0 (minimalne) … 100 (bardzo wysokie),
 *   kafle   ("kkkkkkkkkkkkkkkktttt") – 20 liter, wiersz po wierszu (5 × 4):
 *           k kostka, o ogród deszczowy (w miejscu kostki), p drzewo (w miejscu kostki),
 *           t trawnik, l łąka kwietna (w miejscu trawnika), d drzewo (w miejscu trawnika),
 *   termo   (false)     – mapa nagrzewania w upalny dzień.
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix, useStageAspect } from "./svg-wspolne";

/* ───────────────────────── porosty ───────────────────────── */

type Form = "skorupiaste" | "listkowate" | "krzaczkowate";
interface Lichen {
  form: Form;
  x: number;
  y: number;
  r: number;
  /** stężenie SO₂, od którego plecha ginie */
  limit: number;
  seed: number;
  /** pień (true) albo gałązka u góry (false, tylko krzaczkowate zwisające) */
  hang?: boolean;
  orange?: boolean;
}

const ZONE_W = 100 / 7;
/** strefa skali porostowej 1…7 (I…VII); dużo SO₂ → niska strefa */
const zoneOf = (so2: number) => clamp(7 - Math.floor(so2 / ZONE_W), 1, 7);
const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII"];
const ZONE_TEXT: Record<number, [string, string, string]> = {
  1: ["pustynia porostowa", "powietrze bardzo silnie", "zanieczyszczone"],
  2: ["tylko porosty skorupiaste", "powietrze silnie lub", "średnio zanieczyszczone"],
  4: ["porosty listkowate", "powietrze umiarkowanie", "zanieczyszczone lub dość czyste"],
  6: ["porosty krzaczkowate", "powietrze bardzo czyste", "(minimalne SO₂)"],
};
const zoneText = (z: number) => ZONE_TEXT[z >= 6 ? 6 : z >= 4 ? 4 : z >= 2 ? 2 : 1]!;

const LICHEN_COL = { crust: "#b9b8a0", foliose: "#93ad94", gold: "#d39a43", frut: "#b8c79c", algae: "#5e8f3c" };

function makeLichens(): Lichen[] {
  const rnd = seeded(23);
  const out: Lichen[] = [];
  const spots: { x: number; y: number }[] = [];
  const place = (minD: number, y0: number) => {
    for (let tries = 0; tries < 400; tries++) {
      const p = { x: 0.07 + rnd() * 0.86, y: y0 + rnd() * (0.93 - y0) };
      if (spots.every((q) => (q.x - p.x) ** 2 + ((q.y - p.y) * 0.9) ** 2 > minD * minD)) {
        spots.push(p);
        return p;
      }
    }
    const p = { x: 0.1 + rnd() * 0.8, y: y0 + rnd() * (0.9 - y0) };
    spots.push(p);
    return p;
  };
  // zwisające brodaczki z gałązki
  [0.2, 0.47, 0.76].forEach((x, i) => {
    out.push({ form: "krzaczkowate", x, y: 0.105, r: 0.2, limit: 12 + i * 6.5, seed: 100 + i, hang: true });
  });
  // krzaczki (mąklik) na korze
  for (let i = 0; i < 3; i++) {
    const p = place(0.17, 0.3);
    out.push({ form: "krzaczkowate", ...p, r: 0.07, limit: 9 + i * 7, seed: 200 + i });
  }
  for (let i = 0; i < 9; i++) {
    const p = place(0.15, 0.25);
    out.push({ form: "listkowate", ...p, r: 0.055 + rnd() * 0.025, limit: 33 + (i * 23) / 8, seed: 300 + i, orange: i % 3 === 1 });
  }
  for (let i = 0; i < 14; i++) {
    const p = place(0.11, 0.22);
    out.push({ form: "skorupiaste", ...p, r: 0.035 + rnd() * 0.025, limit: 61 + (i * 24) / 13, seed: 400 + i });
  }
  return out;
}
const LICHENS = makeLichens();

function blobPath(cx: number, cy: number, r: number, seed: number, n = 11, wob = 0.32) {
  const rnd = seeded(seed);
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const rr = r * (1 - wob / 2 + rnd() * wob);
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.85] as const;
  });
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = pts[i]!;
    const b = pts[(i + 1) % n]!;
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2;

    d += i === 0 ? `M${mx.toFixed(1)} ${my.toFixed(1)}` : "";
    const c = pts[(i + 1) % n]!;
    const nx = (c[0] + pts[(i + 2) % n]![0]) / 2;
    const ny = (c[1] + pts[(i + 2) % n]![1]) / 2;
    d += ` Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`;
  }
  return d + " Z";
}

function Crust({ x, y, r, seed }: { x: number; y: number; r: number; seed: number }) {
  const rnd = seeded(seed + 7);
  return (
    <g>
      <path d={blobPath(x, y, r, seed)} fill={LICHEN_COL.crust} stroke={mix(LICHEN_COL.crust, "#000000", 0.25)} strokeWidth={1} />
      {Array.from({ length: 5 }, (_, i) => (
        <circle key={i} cx={x + (rnd() - 0.5) * r * 1.1} cy={y + (rnd() - 0.5) * r * 0.9} r={Math.max(1.5, r * 0.09)} fill="#5b5446" />
      ))}
    </g>
  );
}

function Foliose({ x, y, r, seed, orange }: { x: number; y: number; r: number; seed: number; orange?: boolean }) {
  const rnd = seeded(seed + 3);
  const col = orange ? LICHEN_COL.gold : LICHEN_COL.foliose;
  const n = 7;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * 360 + rnd() * 20;
        const rr = r * (0.85 + rnd() * 0.3);
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y - rr * 0.5}
            rx={rr * 0.42}
            ry={rr * 0.55}
            transform={`rotate(${a.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})`}
            fill={col}
            stroke={mix(col, "#ffffff", 0.45)}
            strokeWidth={1.6}
          />
        );
      })}
      <circle cx={x} cy={y} r={r * 0.35} fill={mix(col, "#000000", 0.15)} />
    </g>
  );
}

function strands(x: number, y: number, len: number, seed: number, dir: 1 | -1, count: number, spread: number) {
  const rnd = seeded(seed + 11);
  const paths: string[] = [];
  for (let j = 0; j < count; j++) {
    let px = x + (rnd() - 0.5) * spread * 0.4;
    let py = y;
    const ang0 = (rnd() - 0.5) * spread;
    let d = `M${px.toFixed(1)} ${py.toFixed(1)}`;
    const segs = 6;
    const L = len * (0.6 + rnd() * 0.4);
    for (let k = 0; k < segs; k++) {
      const a = ang0 * (1 - k / segs) + (rnd() - 0.5) * 0.5;
      px += Math.sin(a) * (L / segs);
      py += dir * Math.cos(a) * (L / segs);
      d += ` L${px.toFixed(1)} ${py.toFixed(1)}`;
      if (k === 2 || k === 4) {
        const ba = a + (rnd() < 0.5 ? -0.6 : 0.6);
        paths.push(`M${px.toFixed(1)} ${py.toFixed(1)} l${(Math.sin(ba) * L * 0.25).toFixed(1)} ${(dir * Math.cos(ba) * L * 0.25).toFixed(1)}`);
      }
    }
    paths.push(d);
  }
  return paths;
}

function Fruticose({ x, y, r, seed, hang }: { x: number; y: number; r: number; seed: number; hang?: boolean }) {
  const ps = useMemo(() => (hang ? strands(x, y, r, seed, 1, 9, 0.9) : strands(x, y + r * 0.5, r * 1.3, seed, -1, 7, 1.8)), [x, y, r, seed, hang]);
  return (
    <g fill="none" stroke={LICHEN_COL.frut} strokeWidth={hang ? 2.6 : 3} strokeLinecap="round" strokeLinejoin="round">
      {ps.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </g>
  );
}

function FormIcon({ form, x, y, s }: { form: Form; x: number; y: number; s: number }) {
  if (form === "skorupiaste") return <Crust x={x} y={y} r={11 * s} seed={401} />;
  if (form === "listkowate") return <Foliose x={x} y={y} r={13 * s} seed={301} />;
  return <Fruticose x={x} y={y - 6 * s} r={13 * s} seed={201} />;
}

function Porosty() {
  const scene = useScene();
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  // układ boczny (kora | panel): szeroki ekran albo płótno obok panelu kroków; wąski (telefon) – panel pod korą
  const wide = aspect >= 1.05;
  const so2 = clamp(Number(useSceneValue<number>("so2", 20)), 0, 100);
  const zone = zoneOf(so2);
  const anim = scene.motion > 0;
  const L = !wide
    ? { vb: "0 0 540 560", bx: 14, by: 12, bw: 512, bh: 250, px: 14, py: 274, pw: 512, ph: 276, fs: 21, big: 28 }
    : aspect >= 1.25
      ? { vb: "0 0 960 540", bx: 28, by: 28, bw: 540, bh: 484, px: 600, py: 28, pw: 334, ph: 484, fs: 18, big: 30 }
      : { vb: "0 0 760 560", bx: 16, by: 20, bw: 344, bh: 520, px: 376, py: 20, pw: 368, ph: 520, fs: 20, big: 32 };
  const X = (x: number) => L.bx + x * L.bw;
  const Y = (y: number) => L.by + y * L.bh;
  const R = (r: number) => r * L.bw;
  const shown = (l: Lichen) => so2 < l.limit;
  const fade = (on: boolean) => ({ opacity: on ? 1 : 0, transition: anim ? "opacity 0.6s ease" : undefined });

  const algae = clamp((so2 - 55) / 35, 0, 1);
  const bark = useMemo(() => {
    const rnd = seeded(9);
    return Array.from({ length: 16 }, (_, i) => {
      const x = (i + 0.3 + rnd() * 0.4) / 16;
      let d = `M${x.toFixed(3)} 0.16`;
      let xx = x;
      for (let k = 1; k <= 8; k++) {
        xx += (rnd() - 0.5) * 0.02;
        d += ` L${xx.toFixed(3)} ${(0.16 + (k * 0.84) / 8).toFixed(3)}`;
      }
      return d;
    });
  }, []);
  const algaeSpots = useMemo(() => {
    const rnd = seeded(41);
    return Array.from({ length: 9 }, () => ({ x: 0.08 + rnd() * 0.84, y: 0.25 + rnd() * 0.68, rx: 0.08 + rnd() * 0.09, ry: 0.05 + rnd() * 0.06 }));
  }, []);

  const count = (f: Form) => LICHENS.filter((l) => l.form === f && shown(l)).length;
  const total = (f: Form) => LICHENS.filter((l) => l.form === f).length;
  const firstShown = (f: Form) => LICHENS.find((l) => l.form === f && shown(l)) ?? LICHENS.find((l) => l.form === f)!;
  const anchorOf = (f: Form): [number, number] => {
    const l = firstShown(f);
    return l.hang ? [X(l.x) + 24, Y(l.y) + R(l.r) * 0.55] : [X(l.x) + R(l.r) + 6, Y(l.y) - R(l.r) - 4];
  };
  const txt = zoneText(zone);

  // skala porostowa: VII po lewej (czysto), I po prawej (dużo SO₂) – tak jak suwak
  const sx = L.px + 22;
  const sw = L.pw - 44;
  const sy = wide ? L.py + L.ph - 108 : L.py + 180;
  const segW = sw / 7;

  return (
    <SvgStage ref={ref} viewBox={L.vb} role="img" aria-label={`Kora drzewa przy stężeniu SO₂ ${Math.round(so2)} na 100. Strefa ${ROMAN[zone]} skali porostowej: ${txt[0]}.`}>
      <defs>
        <clipPath id="porosty-kora-clip">
          <rect x={L.bx} y={L.by} width={L.bw} height={L.bh} rx={18} />
        </clipPath>
      </defs>
      <SvgPart id="kora" anchor={[L.bx + 30, L.by + L.bh - 30]}>
        <g clipPath="url(#porosty-kora-clip)">
          <rect x={L.bx} y={L.by} width={L.bw} height={L.bh} fill="#4a3f36" />
          <g transform={`translate(${L.bx} ${L.by}) scale(${L.bw} ${L.bh})`}>
            {bark.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="#3a312a" strokeWidth={0.012} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 5 }} />
            ))}
          </g>
          {/* niebo i gałązka u góry */}
          <rect x={L.bx} y={L.by} width={L.bw} height={L.bh * 0.12} fill="#2b2d3a" />
          <path
            d={`M${L.bx} ${Y(0.1)} C${X(0.3)} ${Y(0.08)} ${X(0.6)} ${Y(0.12)} ${L.bx + L.bw} ${Y(0.09)} L${L.bx + L.bw} ${Y(0.14)} C${X(0.6)} ${Y(0.165)} ${X(0.3)} ${Y(0.135)} ${L.bx} ${Y(0.15)} Z`}
            fill="#5a4c40"
            stroke="#2f2721"
            strokeWidth={2}
          />
        </g>
        <rect x={L.bx} y={L.by} width={L.bw} height={L.bh} rx={18} fill="none" stroke={B.line} strokeWidth={1.5} />
      </SvgPart>

      <SvgPart id="glony" anchor={[X(0.5), Y(0.62)]}>
        <g clipPath="url(#porosty-kora-clip)" style={fade(algae > 0)}>
          {algaeSpots.map((s, i) => (
            <ellipse key={i} cx={X(s.x)} cy={Y(s.y)} rx={R(s.rx)} ry={R(s.ry)} fill={LICHEN_COL.algae} opacity={0.2 + 0.4 * algae} />
          ))}
        </g>
      </SvgPart>

      <SvgPart id="skorupiaste" anchor={anchorOf("skorupiaste")}>
        {LICHENS.filter((l) => l.form === "skorupiaste").map((l, i) => (
          <g key={i} style={fade(shown(l))}>
            <Crust x={X(l.x)} y={Y(l.y)} r={R(l.r)} seed={l.seed} />
          </g>
        ))}
      </SvgPart>
      <SvgPart id="listkowate" anchor={anchorOf("listkowate")}>
        {LICHENS.filter((l) => l.form === "listkowate").map((l, i) => (
          <g key={i} style={fade(shown(l))}>
            <Foliose x={X(l.x)} y={Y(l.y)} r={R(l.r)} seed={l.seed} orange={l.orange} />
          </g>
        ))}
      </SvgPart>
      <SvgPart id="krzaczkowate" anchor={anchorOf("krzaczkowate")}>
        {LICHENS.filter((l) => l.form === "krzaczkowate").map((l, i) => (
          <g key={i} style={fade(shown(l))}>
            <Fruticose x={X(l.x)} y={Y(l.y)} r={R(l.r)} seed={l.seed} hang={l.hang} />
          </g>
        ))}
      </SvgPart>

      {/* panel ze skalą porostową */}
      <SvgPart id="skala" anchor={[L.pw + L.px - 24, sy - 20]}>
        <rect x={L.px} y={L.py} width={L.pw} height={L.ph} rx={16} fill={B.panel} stroke={B.line} />
        <g fontFamily={FONT}>
          <text x={L.px + 22} y={L.py + (wide ? 46 : 38)} fontSize={L.big} fontWeight={700} fill={B.text}>
            strefa {ROMAN[zone]}
          </text>
          <text
            x={wide ? L.px + 22 : L.px + L.pw - 22}
            y={wide ? L.py + 80 : L.py + 38}
            textAnchor={wide ? "start" : "end"}
            fontSize={L.fs}
            fontWeight={600}
            fill={B.accent}
          >
            {txt[0]}
          </text>
          {wide ? (
            <>
              <text x={L.px + 22} y={L.py + 110} fontSize={L.fs - 2} fill={B.muted}>
                {txt[1]}
              </text>
              <text x={L.px + 22} y={L.py + 134} fontSize={L.fs - 2} fill={B.muted}>
                {txt[2]}
              </text>
            </>
          ) : (
            <>
              <text x={L.px + 22} y={L.py + 70} fontSize={L.fs} fill={B.muted}>
                {txt[1]}
              </text>
              <text x={L.px + 22} y={L.py + 96} fontSize={L.fs} fill={B.muted}>
                {txt[2]}
              </text>
            </>
          )}
          {(["krzaczkowate", "listkowate", "skorupiaste"] as Form[]).map((f, i) => {
            const n = count(f);
            const label = n === 0 ? "brak" : n === total(f) ? (wide ? `wszystkie (${n})` : "wszystkie") : `${n} z ${total(f)}`;
            if (!wide) {
              // telefon: trzy kolumny
              const cx = L.px + 22 + i * ((L.pw - 30) / 3);
              return (
                <g key={f}>
                  <text x={cx} y={L.py + 134} fontSize={L.fs} fill={n ? B.text : B.dim}>
                    {f}
                  </text>
                  <text x={cx} y={L.py + 160} fontSize={L.fs - 1} fill={n ? B.muted : B.dim}>
                    {label}
                  </text>
                </g>
              );
            }
            const y = L.py + 194 + i * (L.fs + 32);
            return (
              <g key={f}>
                <FormIcon form={f} x={L.px + 40} y={y - 6} s={1} />
                <text x={L.px + 70} y={y} fontSize={L.fs} fill={n ? B.text : B.dim}>
                  {f}
                </text>
                <text x={L.px + L.pw - 22} y={y} textAnchor="end" fontSize={L.fs - 1} fill={n ? B.muted : B.dim}>
                  {label}
                </text>
              </g>
            );
          })}
          {Array.from({ length: 7 }, (_, i) => {
            const z = 7 - i;
            const on = z === zone;
            return (
              <g key={z}>
                <rect
                  x={sx + i * segW + 2}
                  y={sy}
                  width={segW - 4}
                  height={wide ? 34 : 30}
                  rx={6}
                  fill={on ? "rgba(200,242,87,0.16)" : mix("#3a3a48", "#2a2a33", i / 6)}
                  stroke={on ? B.accent : B.line}
                  strokeWidth={on ? 2 : 1}
                />
                <text x={sx + (i + 0.5) * segW} y={sy + (wide ? 24 : 22)} textAnchor="middle" fontSize={wide ? L.fs - 3 : L.fs - 2} fontWeight={on ? 700 : 500} fill={on ? B.accent : B.muted}>
                  {ROMAN[z]}
                </text>
              </g>
            );
          })}
          <path d={`M${sx + (so2 / 100) * sw} ${sy + (wide ? 40 : 35)} l9 14 l-18 0 Z`} fill={B.text} />
          <text x={sx} y={sy + (wide ? 76 : 76)} fontSize={wide ? L.fs - 3 : L.fs - 1} fill={B.muted}>
            mało SO₂
          </text>
          <text x={sx + sw} y={sy + 76} textAnchor="end" fontSize={wide ? L.fs - 3 : L.fs - 1} fill={B.muted}>
            dużo SO₂
          </text>
          {wide && (
            <text x={sx} y={sy - 14} fontSize={L.fs - 3} fill={B.dim}>
              skala porostowa
            </text>
          )}
        </g>
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── podwórko ───────────────────────── */

type Tile = "k" | "o" | "p" | "t" | "l" | "d";
const DEFAULT_TILES = "kkkkkkkkkkkkkkkktttt";
const NEXT: Record<Tile, Tile> = { k: "o", o: "p", p: "k", t: "l", l: "d", d: "t" };
const TILE_NAME: Record<Tile, string> = { k: "kostka", o: "ogród deszczowy", p: "drzewo", t: "trawnik", l: "łąka kwietna", d: "drzewo" };
/** umowne „wagi” – kierunek skutków z lekcji, nie pomiar */
const HEAT: Record<Tile, number> = { k: 1, t: 0.55, l: 0.4, o: 0.3, p: 0.2, d: 0.15 };
const SOAK: Record<Tile, number> = { k: 0, t: 0.5, l: 0.8, o: 1, p: 0.6, d: 0.7 };
/** ogród deszczowy przyjmuje też wodę z rynien i z sąsiedniej kostki */
const RAIN_GARDEN_EXTRA = 1.5;
const POLL: Record<Tile, number> = { k: 0, t: 0.05, l: 1, o: 0.5, p: 0.45, d: 0.5 };
const COLS = 5;
const ROWS = 4;

function parseTiles(s: unknown): Tile[] {
  const str = typeof s === "string" ? s : DEFAULT_TILES;
  return Array.from({ length: COLS * ROWS }, (_, i) => {
    const c = str[i] as Tile | undefined;
    return c && c in NEXT ? c : (DEFAULT_TILES[i] as Tile);
  });
}

function TileArt({ t, x, y, w, seed }: { t: Tile; x: number; y: number; w: number; seed: number }) {
  const rnd = seeded(seed);
  const base = t === "k" || t === "o" || t === "p" ? "#4b4b55" : t === "t" ? "#4d7a3c" : "#577f3f";
  const pavedBase = t === "k";
  return (
    <g>
      <rect x={x} y={y} width={w} height={w} fill={t === "p" ? "#5a5248" : base} />
      {pavedBase &&
        [0.25, 0.5, 0.75].map((f, i) => (
          <g key={i} stroke="#3c3c44" strokeWidth={2}>
            <line x1={x} x2={x + w} y1={y + f * w} y2={y + f * w} />
            {[0, 1, 2, 3].map((j) => {
              const xx = x + ((j + (i % 2 ? 0.5 : 0)) / 3) * w;
              return xx > x && xx < x + w ? <line key={j} x1={xx} x2={xx} y1={y + (f - 0.25) * w} y2={y + f * w} /> : null;
            })}
          </g>
        ))}
      {t === "t" &&
        [0.2, 0.4, 0.6, 0.8].map((f) => <line key={f} x1={x + 4} x2={x + w - 4} y1={y + f * w} y2={y + f * w} stroke="#57864a" strokeWidth={6} />)}
      {t === "l" &&
        Array.from({ length: 16 }, (_, i) => {
          const cx = x + 8 + rnd() * (w - 16);
          const cy = y + 8 + rnd() * (w - 16);
          const col = ["#f2f1f8", "#ecc35a", "#9d8cf5", "#ec7aa2"][i % 4]!;
          return (
            <g key={i}>
              <line x1={cx} x2={cx} y1={cy} y2={cy + 9} stroke="#3e6431" strokeWidth={2} />
              <circle cx={cx} cy={cy} r={4} fill={col} opacity={0.9} />
            </g>
          );
        })}
      {t === "o" && (
        <g>
          <ellipse cx={x + w / 2} cy={y + w / 2} rx={w * 0.44} ry={w * 0.4} fill="#5d6b3c" stroke="#7b6a4e" strokeWidth={3} />
          <ellipse cx={x + w / 2} cy={y + w / 2 + 4} rx={w * 0.26} ry={w * 0.18} fill="#3f6a85" />
          {Array.from({ length: 7 }, (_, i) => {
            const a = (i / 7) * Math.PI * 2;
            const cx = x + w / 2 + Math.cos(a) * w * 0.33;
            const cy = y + w / 2 + Math.sin(a) * w * 0.3;
            return <path key={i} d={`M${cx} ${cy + 8} l-4 -16 M${cx} ${cy + 8} l0 -18 M${cx} ${cy + 8} l4 -15`} stroke="#8fb36b" strokeWidth={2.2} strokeLinecap="round" />;
          })}
        </g>
      )}
      {(t === "p" || t === "d") && (
        <g>
          <ellipse cx={x + w / 2 + 8} cy={y + w / 2 + 10} rx={w * 0.42} ry={w * 0.36} fill="#000000" opacity={0.25} />
          <circle cx={x + w / 2} cy={y + w / 2} r={w * 0.4} fill="#3e6b39" stroke="#2c4f29" strokeWidth={2} />
          <circle cx={x + w / 2 - w * 0.12} cy={y + w / 2 - w * 0.1} r={w * 0.18} fill="#4b7d44" />
          <circle cx={x + w / 2 + w * 0.14} cy={y + w / 2 + w * 0.05} r={w * 0.16} fill="#467541" />
        </g>
      )}
    </g>
  );
}

function level(v: number, words: [number, string][]) {
  for (const [t, w] of words) if (v >= t) return w;
  return words[words.length - 1]![1];
}

function Podworko() {
  const scene = useScene();
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.05;
  const tiles = parseTiles(useSceneValue<string>("kafle", DEFAULT_TILES));
  const termo = !!useSceneValue("termo", false);
  const anim = scene.motion > 0;
  const L = !wide
    ? { vb: "0 0 540 590", gx: 80, gy: 66, tw: 76, px: 14, py: 428, pw: 512, ph: 156, fs: 22 }
    : aspect >= 1.25
      ? { vb: "0 0 960 540", gx: 50, gy: 112, tw: 92, px: 600, py: 28, pw: 334, ph: 484, fs: 18 }
      : { vb: "0 0 760 520", gx: 20, gy: 100, tw: 70, px: 390, py: 20, pw: 354, ph: 480, fs: 20 };
  const gw = L.tw * COLS;
  const bh = wide ? 62 : 48;

  const n = tiles.length;
  const heat = tiles.reduce((a, t) => a + HEAT[t], 0) / n;
  const soak = clamp(tiles.reduce((a, t) => a + SOAK[t] + (t === "o" ? RAIN_GARDEN_EXTRA : 0), 0) / n, 0, 1);
  const poll = tiles.reduce((a, t) => a + POLL[t], 0) / n;
  const sealed = Math.round((tiles.filter((t) => t === "k").length / n) * 100);
  const puddles = soak < 0.3;

  const set = (i: number) => {
    const next = tiles.map((t, j) => (j === i ? NEXT[t] : t)).join("");
    scene.setValue("kafle", next);
  };

  const bars: { id: string; label: string; v: number; word: string; col: string }[] = [
    {
      id: "cieplo",
      label: "nagrzewanie w upał",
      v: heat,
      word: level(heat, [
        [0.8, "bardzo silne"],
        [0.6, "silne"],
        [0.42, "umiarkowane"],
        [0, "słabe"],
      ]),
      col: B.sun,
    },
    {
      id: "woda",
      label: "woda wsiąka na miejscu",
      v: soak,
      word: level(soak, [
        [0.6, "prawie cała"],
        [0.3, "część"],
        [0, "mało – kałuże"],
      ]),
      col: B.cyan,
    },
    {
      id: "zapylacze",
      label: "pokarm dla zapylaczy",
      v: poll,
      word: level(poll, [
        [0.4, "dużo"],
        [0.15, "trochę"],
        [0, "prawie brak"],
      ]),
      col: B.accent,
    },
  ];

  const doorX = L.gx + gw / 2;
  const heatCol = (v: number) => (v > 0.5 ? mix("#ecc35a", "#ec7a5a", (v - 0.5) / 0.5) : mix("#6fcde6", "#ecc35a", v / 0.5));

  return (
    <SvgStage
      ref={ref}
      viewBox={L.vb}
      role="img"
      aria-label={`Szkolne podwórko: ${sealed}% szczelnej kostki. Nagrzewanie ${bars[0]!.word}, wsiąkanie wody: ${bars[1]!.word}, pokarm dla zapylaczy: ${bars[2]!.word}.`}
    >
      {/* budynek szkoły z rynną i wejściem */}
      <g fontFamily={FONT}>
        <rect x={L.gx} y={L.gy - bh - 14} width={gw} height={bh} rx={8} fill="#3b3a4a" stroke={B.line} />
        <text x={L.gx + 18} y={L.gy - 38} fontSize={L.fs} fontWeight={600} fill={B.muted}>
          szkoła
        </text>
        <rect x={doorX - 26} y={L.gy - 14 - bh * 0.6} width={52} height={bh * 0.6} rx={4} fill="#2a2936" stroke={B.line} />
        <rect x={L.gx + gw - 30} y={L.gy - bh - 14} width={10} height={bh + 4} fill="#77768a" />
        <text x={L.gx + gw - 40} y={L.gy - 38} textAnchor="end" fontSize={L.fs - 3} fill={B.dim}>
          rynna
        </text>
      </g>

      <SvgPart id="podworko" anchor={[L.gx - 2, L.gy + gw * 0.82 - 4]}>
        <rect x={L.gx - 6} y={L.gy - 6} width={gw + 12} height={L.tw * ROWS + 12} rx={12} fill="none" stroke={B.line} strokeWidth={1.5} />
      </SvgPart>

      {/* kafelki – przyciski */}
      {tiles.map((t, i) => {
        const x = L.gx + (i % COLS) * L.tw;
        const y = L.gy + Math.floor(i / COLS) * L.tw;
        return (
          <g
            key={i}
            role="button"
            tabIndex={0}
            aria-label={`Pole ${i + 1}: ${TILE_NAME[t]}. Zamień na: ${TILE_NAME[NEXT[t]]}.`}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              set(i);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                set(i);
              }
            }}
          >
            <TileArt t={t} x={x} y={y} w={L.tw} seed={i * 13 + 5} />
            {termo && <rect x={x} y={y} width={L.tw} height={L.tw} fill={heatCol(HEAT[t])} opacity={0.5} style={{ pointerEvents: "none" }} />}
            <rect x={x + 1} y={y + 1} width={L.tw - 2} height={L.tw - 2} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth={2} />
          </g>
        );
      })}

      {/* kałuże przy wejściu po burzy */}
      <SvgPart id="kaluze" anchor={[doorX + 70, L.gy + 30]}>
        <g style={{ opacity: puddles ? 1 : 0, transition: anim ? "opacity 0.6s ease" : undefined, pointerEvents: puddles ? undefined : "none" }}>
          <ellipse cx={doorX - 20} cy={L.gy + 34} rx={52} ry={16} fill="#4f7d9c" opacity={0.85} stroke="#9fc3da" strokeWidth={1.5} />
          <ellipse cx={doorX + 46} cy={L.gy + 62} rx={30} ry={10} fill="#4f7d9c" opacity={0.85} stroke="#9fc3da" strokeWidth={1.5} />
        </g>
      </SvgPart>

      {/* odczyty */}
      <rect x={L.px} y={L.py} width={L.pw} height={L.ph} rx={16} fill={B.panel} stroke={B.line} />
      <g fontFamily={FONT}>
        <text x={L.px + 22} y={L.py + (wide ? 44 : 32)} fontSize={L.fs + (wide ? 2 : 1)} fontWeight={700} fill={B.text}>
          szczelna nawierzchnia: {sealed}%
        </text>
        {wide && (
          <text x={L.px + 22} y={L.py + 72} fontSize={L.fs - 3} fill={B.dim}>
            kliknij kafelek, żeby go zamienić
          </text>
        )}
      </g>
      {bars.map((b, i) => {
        const y = wide ? L.py + 128 + i * 104 : L.py + 68 + i * 36;
        const bw = L.pw - 44;
        return (
          <SvgPart key={b.id} id={b.id} anchor={[L.px + L.pw - 24, y - 30]}>
            <g fontFamily={FONT}>
              <text x={L.px + 22} y={y} fontSize={L.fs} fill={B.text}>
                {b.label}
              </text>
              <text
                x={wide ? L.px + 22 : L.px + L.pw - 22}
                y={wide ? y + 56 : y}
                textAnchor={wide ? "start" : "end"}
                fontSize={L.fs - 1}
                fontWeight={600}
                fill={b.col}
              >
                {b.word}
              </text>
              <rect x={L.px + 22} y={y + (wide ? 12 : 8)} width={bw} height={wide ? 16 : 9} rx={wide ? 8 : 4.5} fill="rgba(255,255,255,0.07)" />
              <rect
                x={L.px + 22}
                y={y + (wide ? 12 : 8)}
                width={Math.max(6, bw * b.v)}
                height={wide ? 16 : 9}
                rx={wide ? 8 : 4.5}
                fill={b.col}
                opacity={0.85}
                style={{ transition: anim ? "width 0.5s ease" : undefined }}
              />
            </g>
          </SvgPart>
        );
      })}
      {wide && (
        <g fontFamily={FONT}>
          <text x={L.px + 22} y={L.py + L.ph - 46} fontSize={L.fs - 4} fill={B.dim}>
            paski porównują ustawienia (umownie),
          </text>
          <text x={L.px + 22} y={L.py + L.ph - 24} fontSize={L.fs - 4} fill={B.dim}>
            to nie są pomiary
          </text>
        </g>
      )}
      {termo && (
        <g fontFamily={FONT}>
          <rect x={L.gx} y={L.gy + L.tw * ROWS + (wide ? 16 : 12)} width={gw} height={wide ? 12 : 10} rx={5} fill="url(#termo-skala)" />
          <defs>
            <linearGradient id="termo-skala" x1="0" x2="1">
              <stop offset="0" stopColor="#6fcde6" />
              <stop offset="0.5" stopColor="#ecc35a" />
              <stop offset="1" stopColor="#ec7a5a" />
            </linearGradient>
          </defs>
          <text x={L.gx} y={L.gy + L.tw * ROWS + (wide ? 50 : 46)} fontSize={wide ? L.fs - 3 : L.fs - 1} fill={B.muted}>
            chłodniej
          </text>
          <text x={L.gx + gw} y={L.gy + L.tw * ROWS + (wide ? 50 : 46)} textAnchor="end" fontSize={wide ? L.fs - 3 : L.fs - 1} fill={B.muted}>
            {wide ? "goręcej (kostka: ponad 45 °C)" : "goręcej"}
          </text>
        </g>
      )}
    </SvgStage>
  );
}

export default function PorostyIMiasto() {
  const widok = useSceneValue<string>("widok", "porosty");
  return widok === "podworko" ? <Podworko /> : <Porosty />;
}
