/**
 * Ciąża i łożysko (2D, SVG) – dwa widoki:
 *   „os”      – oś 40 tygodni ciąży (liczonych od 1. dnia ostatniej miesiączki): trymestry, okres zarodkowy
 *               i płodowy, okres największej wrażliwości na teratogeny, orientacyjne terminy USG; nad osią
 *               schematyczna macica z zarodkiem/płodem (bez skali) i opis wybranego tygodnia z lekcji.
 *   „lozysko” – schemat bariery łożyskowej: u góry naczynie z krwią matki, u dołu naczynie płodu. Krwinki
 *               płyną każde swoim naczyniem i nie przechodzą przez barierę. Przełączniki pokazują, co przez
 *               nią przenika: tlen (i CO₂ w drugą stronę), glukoza, przeciwciała IgG, etanol, nikotyna
 *               (dodatkowo zwęża naczynia – mniej tlenu); większość bakterii zostaje zatrzymana.
 * Cząsteczki ruszają po każdej zmianie ustawień i zatrzymują się po kilkunastu sekundach (przy ograniczeniu
 * ruchu – od razu nieruchomy obraz).
 *
 * Elementy (id → YAML `parts`):
 *   oś:      macica, opis, trymestry, okresy, teratogeny, badania,
 *   łożysko: krew-matki, bariera, krew-plodu, substancje.
 * Stan (`state` / `controls`):
 *   widok     ("os")  – "os" | "lozysko",
 *   tydzien   (1)     – tydzień ciąży 1…40,
 *   tlen (true), glukoza (false), igg (false), etanol (false), nikotyna (false), bakterie (false) – substancje.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp, mix } from "./svg-wspolne";
import { useStageFrame } from "./cykl-menstruacyjny-wspolne";

const WEEKS = 40;
const BLOOD = "#e0505f";
const C_TERA = B.pink;
const C_USG = B.cyan;
const BG = "#16151f";

const tw = (s: string, fs: number) => s.length * fs * 0.54;

function wrap(text: string, maxW: number, fs: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (tw(next, fs) > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}

/* ───────────────────────── oś 40 tygodni ───────────────────────── */

const trimesterOf = (w: number) => (w <= 13 ? 1 : w <= 27 ? 2 : 3);
const TRI = ["", "I trymestr", "II trymestr", "III trymestr"];

function embryoText(w: number) {
  if (w <= 2) return "Ciążę liczy się od 1. dnia ostatniej miesiączki. Owulacja i zapłodnienie (w jajowodzie) – ok. 2. tygodnia.";
  if (w === 3) return "Bruzdkowanie i implantacja: ok. 6.–7. dnia po zapłodnieniu zarodek zagnieżdża się w endometrium; zaczyna się wydzielanie hCG.";
  if (w <= 10) return "Okres zarodkowy – organogeneza: zawiązują się układ nerwowy, bijące serce, zawiązki kończyn.";
  if (w <= 13) return "Początek okresu płodowego. Zawiązki narządów już są – teraz rosną i dojrzewają.";
  if (w <= 17) return "Szybki wzrost na długość; formują się rysy twarzy, brwi i paznokcie.";
  if (w <= 22) return "Płód odbiera dźwięki i połyka płyn owodniowy. Ok. 18.–22. tygodnia kobieta zaczyna wyczuwać jego ruchy.";
  if (w <= 27) return "Płód intensywnie rośnie, odbiera dźwięki, wyraźnie się porusza.";
  if (w <= 36) return "Szybki przyrost masy i tkanki tłuszczowej, rozwój kory mózgowej, dojrzewanie płuc (surfaktant).";
  return "Płód najczęściej leży główką w dół. Poród – średnio ok. 40. tygodnia.";
}
function motherText(t: number) {
  if (t === 1) return "Rosną hCG i progesteron; senność, nudności, tkliwość piersi, częstsze oddawanie moczu.";
  if (t === 2) return "Nudności zwykle ustępują; macica wyraźnie rośnie, objętość krwi zwiększa się (docelowo o 30–50%).";
  return "Macica uciska przeponę i pęcherz, obciąża kręgosłup; pojawiają się skurcze przepowiadające.";
}
const USG: { a: number; b: number; text: string }[] = [
  { a: 11, b: 14, text: "USG I trymestru i przesiewowe badania krwi matki (test podwójny albo NIPT)." },
  { a: 18, b: 22, text: "USG II trymestru – dokładna ocena budowy serca, mózgu, nerek, kręgosłupa." },
  { a: 28, b: 32, text: "USG III trymestru – wzrastanie płodu i położenie łożyska." },
];

function Fetus({ w, cx, cy, s }: { w: number; cx: number; cy: number; s: number }) {
  if (w <= 2) return null;
  if (w === 3) return <circle cx={cx} cy={cy - 30 * s} r={4} fill={B.text} />;
  if (w <= 10) {
    const k = s * (0.25 + (0.35 * (w - 4)) / 6);
    return (
      <g transform={`translate(${cx} ${cy}) scale(${k})`}>
        <path d="M-6 -22 C 14 -26 22 -6 14 10 C 8 22 -6 24 -10 14 C -4 12 4 6 4 -4 C 4 -12 -2 -16 -6 -14 Z" fill={B.text} opacity={0.85} />
        <circle cx={-2} cy={-18} r={9} fill={B.text} opacity={0.85} />
      </g>
    );
  }
  // płód: główka w górze do ok. 31. tyg., potem obrót główką w dół
  const k = s * (0.55 + (0.45 * (w - 11)) / 29);
  const turn = smooth((w - 29) / 3) * 180;
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${turn}) scale(${k})`}>
      <ellipse cx={2} cy={8} rx={20} ry={27} fill={B.text} opacity={0.85} />
      <circle cx={-2} cy={-30} r={17} fill={B.text} opacity={0.85} />
      <path d="M-14 14 C -24 24 -12 34 0 30" fill="none" stroke={BG} strokeWidth={3} strokeLinecap="round" />
      <path d="M10 -6 C 20 0 18 12 8 14" fill="none" stroke={BG} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

function OsCiazy({ W, H, wide }: { W: number; H: number; wide: boolean }) {
  const w = clamp(Math.round(Number(useSceneValue<number>("tydzien", 1))), 1, WEEKS);
  const t = trimesterOf(w);
  const fs = wide ? 19 : 22;
  const big = wide ? 24 : 26;
  const x0 = 20;
  const x1 = W - 20;
  const wkW = (x1 - x0) / WEEKS;
  const X = (wk: number) => x0 + (wk - 1) * wkW; // lewy brzeg tygodnia wk
  const xc = X(w) + wkW / 2;

  /* góra: opis + rysunek */
  const picW = wide ? 230 : W > 600 ? 200 : 130;
  const picX = x1 - picW;
  const textW = picX - x0 - 18;
  const yHead = 14 + big;
  const lineH = fs * 1.3;
  const usg = USG.find((u) => w >= u.a && w <= u.b);
  const rowH = wide || W > 600 ? fs + 34 : fs + 28;
  const barH = wide || W > 600 ? 16 : 14;
  let blocks: { label: string; color: string; text: string }[] = [
    { label: w <= 10 && w >= 3 ? "zarodek" : w <= 2 ? "początek" : "płód", color: B.text, text: embryoText(w) },
    { label: "kobieta", color: B.muted, text: motherText(t) },
    ...(usg ? [{ label: "badanie", color: C_USG, text: usg.text }] : []),
  ];
  // wąskie płótno: gdy opis nie mieści się nad osią, pomijamy zmiany u kobiety (są w tabeli i w krokach)
  const textBudget = H - 4 * rowH - (fs + 30) - 24 - (yHead + 16);
  const textHeight = (bs: typeof blocks) => bs.reduce((h, b) => h + wrap(`${b.label}: ${b.text}`, textW, fs).length * lineH + 8, 0);
  if (textHeight(blocks) > textBudget) blocks = blocks.filter((b) => b.label !== "kobieta");
  let ty = yHead + 16;
  const textEls = blocks.map((b, i) => {
    const lines = wrap(`${b.label}: ${b.text}`, textW, fs);
    const y = ty;
    ty += lines.length * lineH + 8;
    return (
      <text key={i} x={x0} y={y + fs} fontSize={fs} fill={b.label === "kobieta" ? B.muted : B.text} fontFamily={FONT}>
        {lines.map((l, j) => {
          if (j === 0) {
            const k = l.indexOf(":");
            return (
              <tspan key={j} x={x0} dy={0}>
                <tspan fontWeight={700} fill={b.color === B.muted ? B.text : b.color}>
                  {l.slice(0, k + 1)}
                </tspan>
                {l.slice(k + 1)}
              </tspan>
            );
          }
          return (
            <tspan key={j} x={x0} dy={lineH}>
              {l}
            </tspan>
          );
        })}
      </text>
    );
  });
  const topEnd = Math.max(ty, yHead + 16 + picW * 1.1);

  /* dół: wiersze osi */
  const rowsTop = Math.max(topEnd + 10, H - 4 * rowH - (fs + 30) - 14);
  const rowY = (i: number) => rowsTop + i * rowH;
  const yAx = rowY(4) + 4;

  const bar = (a: number, b: number, y: number, col: string, label: string, key: string) => {
    const xa = X(a) + 1;
    const xb = X(b) + wkW - 1;
    const on = w >= a && w <= b;
    const fits = tw(label, fs - 2) < xb - xa - 8;
    return (
      <g key={key}>
        <rect x={xa} y={y} width={xb - xa} height={barH + (fits ? 10 : 0)} rx={6} fill={col} fillOpacity={on ? 0.42 : 0.16} stroke={on ? col : "none"} strokeWidth={1.5} />
        {fits && (
          <text x={(xa + xb) / 2} y={y + barH + 1} textAnchor="middle" fontSize={fs - 2} fill={on && col === B.text ? BG : B.text} fontWeight={on ? 700 : 400} fontFamily={FONT}>
            {label}
          </text>
        )}
      </g>
    );
  };
  const rowTitle = (i: number, s: string, col: string = B.muted) => (
    <text x={x0} y={rowY(i) + fs - 2} fontSize={fs - 1} fill={col} fontFamily={FONT}>
      {s}
    </text>
  );
  const barY = (i: number) => rowY(i) + fs + 4;

  /* rysunek macicy */
  const grow = 0.45 + 0.55 * smooth((w - 2) / 36);
  const ucx = picX + picW / 2;
  const ucy = yHead + 16 + picW * 0.55;
  const uR = (picW / 2 - 6) * grow;
  const fetusS = (picW / 170) * (0.55 + 0.45 * grow);

  return (
    <>
      <text x={x0} y={yHead} fontSize={big} fontWeight={700} fill={B.text} fontFamily={FONT}>
        Tydzień {w} · {TRI[t]}
      </text>

      <SvgPart id="opis" anchor={[x0 + textW - 10, yHead + 30]}>
        {textEls}
      </SvgPart>

      <SvgPart id="macica" anchor={[picX + 16, yHead + 30]}>
        {/* macica: gruszkowaty kształt, rośnie z tygodniami */}
        <path
          d={`M${ucx - uR} ${ucy - uR * 0.2} C ${ucx - uR} ${ucy - uR * 1.15}, ${ucx + uR} ${ucy - uR * 1.15}, ${ucx + uR} ${ucy - uR * 0.2} C ${ucx + uR} ${ucy + uR * 0.6}, ${ucx + uR * 0.3} ${ucy + uR * 0.9}, ${ucx + uR * 0.18} ${ucy + uR * 1.15} L ${ucx - uR * 0.18} ${ucy + uR * 1.15} C ${ucx - uR * 0.3} ${ucy + uR * 0.9}, ${ucx - uR} ${ucy + uR * 0.6}, ${ucx - uR} ${ucy - uR * 0.2} Z`}
          fill={mix("#e0a08a", BG, 0.55)}
          stroke="#e0a08a"
          strokeWidth={2.5}
        />
        {/* owodnia z płynem */}
        {w >= 4 && <ellipse cx={ucx} cy={ucy - uR * 0.1} rx={uR * 0.78} ry={uR * 0.82} fill={mix(B.cyan, BG, 0.78)} stroke={B.cyan} strokeOpacity={0.5} strokeWidth={1.5} />}
        {/* łożysko na ścianie macicy i pępowina */}
        {w >= 4 && (
          <>
            <path d={`M${ucx + uR * 0.35} ${ucy - uR * 0.9} A ${uR * 0.95} ${uR * 0.95} 0 0 1 ${ucx + uR * 0.92} ${ucy - uR * 0.2}`} fill="none" stroke={BLOOD} strokeWidth={Math.max(5, uR * 0.16)} strokeLinecap="round" opacity={0.85} />
            {w >= 8 && <path d={`M${ucx + uR * 0.6} ${ucy - uR * 0.55} Q ${ucx + uR * 0.2} ${ucy - uR * 0.1} ${ucx + uR * 0.02} ${ucy + uR * 0.05}`} fill="none" stroke={B.sun} strokeWidth={2} opacity={0.8} />}
          </>
        )}
        {w <= 3 && (
          <text x={ucx} y={ucy + 6} textAnchor="middle" fontSize={fs - 3} fill={B.dim} fontFamily={FONT}>
            {w <= 2 ? "endometrium" : "implantacja"}
          </text>
        )}
        <Fetus w={w} cx={ucx - uR * 0.05} cy={ucy - uR * 0.05} s={fetusS} />
      </SvgPart>

      {/* 1. trymestry */}
      <SvgPart id="trymestry" anchor={[x1 - 16, rowY(0) + 10]}>
        {rowTitle(0, "trymestry")}
        {bar(1, 13, barY(0), B.text, "I", "t1")}
        {bar(14, 27, barY(0), B.text, "II", "t2")}
        {bar(28, 40, barY(0), B.text, "III", "t3")}
      </SvgPart>

      {/* 2. okres zarodkowy i płodowy */}
      <SvgPart id="okresy" anchor={[x1 - 16, rowY(1) + 10]}>
        {rowTitle(1, "okres zarodkowy → okres płodowy")}
        {bar(3, 10, barY(1), B.sun, "zarodek", "z")}
        {bar(11, 40, barY(1), B.sun, "płód", "p")}
      </SvgPart>

      {/* 3. teratogeny */}
      <SvgPart id="teratogeny" anchor={[x1 - 16, rowY(2) + 10]}>
        {rowTitle(2, wide ? "największa wrażliwość na teratogeny (organogeneza)" : "największa wrażliwość na teratogeny", C_TERA)}
        {bar(3, 13, barY(2), C_TERA, "organogeneza", "o")}
        <rect x={X(14) + 1} y={barY(2) + 4} width={X(40) + wkW - X(14) - 2} height={barH - 8} rx={4} fill={C_TERA} fillOpacity={0.12} />
      </SvgPart>

      {/* 4. badania USG */}
      <SvgPart id="badania" anchor={[x1 - 16, rowY(3) + 10]}>
        {rowTitle(3, "USG prenatalne (terminy orientacyjne)", C_USG)}
        {USG.map((u, i) => bar(u.a, u.b, barY(3), C_USG, "USG", `u${i}`))}
      </SvgPart>

      {/* oś tygodni */}
      <g>
        <line x1={x0} x2={x1} y1={yAx} y2={yAx} stroke={B.line} strokeWidth={1.5} />
        {Array.from({ length: WEEKS }, (_, i) => i + 1).map((k) => (
          <line key={k} x1={X(k) + wkW / 2} x2={X(k) + wkW / 2} y1={yAx} y2={yAx + (k % 10 === 0 || k === 1 ? 9 : 4)} stroke={B.muted} strokeWidth={1.1} />
        ))}
        {[1, 10, 20, 30, 40].map((k) =>
          Math.abs(k - w) < (wide ? 1.6 : 2.6) ? null : (
            <text key={k} x={X(k) + wkW / 2} y={yAx + fs + 10} textAnchor="middle" fontSize={fs - 1} fill={B.muted} fontFamily={FONT}>
              {k}
            </text>
          ),
        )}
      </g>

      {/* wybrany tydzień */}
      <g pointerEvents="none">
        <line x1={xc} x2={xc} y1={rowsTop - 6} y2={yAx} stroke={B.accent} strokeWidth={2.2} />
        <rect x={xc - 22} y={yAx + 4} width={44} height={fs + 10} rx={(fs + 10) / 2} fill={B.accent} />
        <text x={xc} y={yAx + 4 + (fs + 10) / 2 + fs * 0.35} textAnchor="middle" fontSize={fs - 1} fontWeight={700} fill={BG} fontFamily={FONT}>
          {w}
        </text>
      </g>
    </>
  );
}

/* ───────────────────────── bariera łożyskowa ───────────────────────── */

type Sub = "tlen" | "co2" | "glukoza" | "igg" | "etanol" | "nikotyna" | "bakterie";
const SUBS: { id: Sub; key: string; name: string; status: string; short: string; color: string; up?: boolean; stop?: boolean }[] = [
  { id: "tlen", key: "tlen", name: "tlen", status: "z krwi matki do krwi płodu", short: "tlen → płód", color: B.cyan },
  { id: "co2", key: "tlen", name: "CO₂", status: "od płodu do krwi matki", short: "CO₂ → matka", color: B.muted, up: true },
  { id: "glukoza", key: "glukoza", name: "glukoza", status: "przechodzi do płodu", short: "glukoza → płód", color: B.sun },
  { id: "igg", key: "igg", name: "przeciwciała IgG", status: "przechodzą do płodu", short: "IgG → płód", color: B.violet },
  { id: "etanol", key: "etanol", name: "etanol", status: "przenika łatwo i szybko", short: "etanol → płód", color: B.pink },
  { id: "nikotyna", key: "nikotyna", name: "nikotyna", status: "przenika; zwęża naczynia", short: "nikotyna → płód", color: B.pink },
  { id: "bakterie", key: "bakterie", name: "większość bakterii", status: "zatrzymana", short: "bakterie – stop", color: B.mint, stop: true },
];
const RUN_MS = 14000;

function Glyph({ id, x, y, s = 1, color }: { id: Sub; x: number; y: number; s?: number; color: string }) {
  switch (id) {
    case "tlen":
    case "co2":
      return <circle cx={x} cy={y} r={6 * s} fill={color} />;
    case "glukoza": {
      const r = 7 * s;
      const pts = Array.from({ length: 6 }, (_, i) => `${x + r * Math.cos((i * Math.PI) / 3)},${y + r * Math.sin((i * Math.PI) / 3)}`).join(" ");
      return <polygon points={pts} fill={color} />;
    }
    case "igg":
      return (
        <path
          d={`M${x} ${y + 8 * s} V${y} L${x - 6 * s} ${y - 7 * s} M${x} ${y} L${x + 6 * s} ${y - 7 * s}`}
          fill="none"
          stroke={color}
          strokeWidth={3 * s}
          strokeLinecap="round"
        />
      );
    case "etanol":
      return <rect x={x - 5 * s} y={y - 5 * s} width={10 * s} height={10 * s} transform={`rotate(45 ${x} ${y})`} fill={color} />;
    case "nikotyna":
      return <polygon points={`${x},${y - 7 * s} ${x + 7 * s},${y + 6 * s} ${x - 7 * s},${y + 6 * s}`} fill={color} />;
    case "bakterie":
      return <rect x={x - 10 * s} y={y - 4.5 * s} width={20 * s} height={9 * s} rx={4.5 * s} fill={color} />;
  }
}

function Lozysko({ W, H, wide }: { W: number; H: number; wide: boolean }) {
  const scene = useScene();
  const on: Record<string, boolean> = {
    tlen: !!useSceneValue("tlen", true),
    glukoza: !!useSceneValue("glukoza", false),
    igg: !!useSceneValue("igg", false),
    etanol: !!useSceneValue("etanol", false),
    nikotyna: !!useSceneValue("nikotyna", false),
    bakterie: !!useSceneValue("bakterie", false),
  };
  const sig = Object.entries(on)
    .map(([k, v]) => (v ? k : ""))
    .join("");
  const nic = on.nikotyna!;

  /* zegar: rusza po każdej zmianie, staje po RUN_MS */
  const motion = scene.motion > 0;
  const [time, setTime] = useState(3.2);
  useEffect(() => {
    if (!motion) {
      setTime(3.2);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const el = Math.max(0, now - start);
      setTime(el / 1000);
      if (el < RUN_MS) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [motion, sig]);

  const fs = wide ? 19 : 22;
  const big = wide ? 24 : 26;
  const x0 = 20;
  const cx1 = wide ? 600 : W - 20; // prawy brzeg naczyń
  const yHead = 14 + big;
  const top = yHead + 22;
  const chanH = wide ? Math.min(190, (H - top - 80) * 0.42) : Math.min(130, (H - top) * 0.2);
  const mTop = top + fs + 8;
  const mH = chanH;
  const mNarrow = nic ? 0.55 : 1;
  const mMid = mTop + mH / 2;
  const mh = mH * mNarrow;
  const bY = mTop + mH + 18; // bariera
  const fTop = bY + 22 + fs + 8;
  const fH = chanH * 0.78;
  const fMid = fTop + fH / 2;
  const legendTop = wide ? top : fTop + fH + fs + 22;
  const lx = wide ? 640 : x0;

  const cells = useMemo(() => {
    const r = seeded(11);
    return Array.from({ length: 28 }, (_, i) => ({ x: r(), y: r() * 2 - 1, side: i % 2 }));
  }, []);
  const parts = useMemo(() => {
    const r = seeded(23);
    return SUBS.map((s) => ({ s, items: Array.from({ length: 7 }, () => ({ x: 0.04 + r() * 0.92, ph: r(), dy: r() * 2 - 1 })) }));
  }, []);

  const span = cx1 - x0;
  const cellEls = cells.map((c, i) => {
    const maternal = c.side === 0;
    const speed = maternal ? 0.045 : -0.035;
    const fx = (((c.x + speed * time) % 1) + 1) % 1;
    const x = x0 + 14 + fx * (span - 28);
    const y = maternal ? mMid + c.y * (mh / 2 - 12) : fMid + c.y * (fH / 2 - 12);
    if (maternal && nic && i % 4 === 0) return null; // w zwężonym naczyniu płynie mniej krwi
    return <ellipse key={i} cx={x} cy={y} rx={11} ry={6.5} fill={BLOOD} opacity={0.9} />;
  });

  const active = SUBS.filter((s) => on[s.key]);
  const partEls = parts.flatMap(({ s, items }) => {
    if (!on[s.key]) return [];
    const n = s.id === "tlen" && nic ? 3 : items.length;
    return items.slice(0, n).map((it, i) => {
      const p = (time / 5 + it.ph) % 1;
      const yM = mMid + it.dy * (mh / 2 - 14) * 0.6;
      const yF = fMid + it.dy * (fH / 2 - 14) * 0.6;
      let y: number;
      let op = 1;
      if (s.stop) {
        y = lerp(yM, bY - 12, smooth(Math.min(1, p * 1.8)));
        op = p > 0.85 ? 1 - (p - 0.85) / 0.15 : 1;
      } else {
        const q = smooth(p);
        y = s.up ? lerp(yF, yM, q) : lerp(yM, yF, q);
        op = p < 0.1 ? p / 0.1 : p > 0.9 ? (1 - p) / 0.1 : 1;
      }
      const x = x0 + 14 + it.x * (span - 28);
      return (
        <g key={`${s.id}${i}`} opacity={op}>
          <Glyph id={s.id} x={x} y={y} color={s.color} />
        </g>
      );
    });
  });

  const lineH = fs * (wide ? 1.35 : 1.25);
  const legendRows = [
    { id: null as Sub | null, name: "krwinki", status: "zostają w swoim naczyniu", short: "krwinki – stop", color: BLOOD },
    ...active,
  ];

  return (
    <>
      <text x={x0} y={yHead} fontSize={big} fontWeight={700} fill={B.text} fontFamily={FONT}>
        Bariera łożyskowa
      </text>

      <SvgPart id="krew-matki" anchor={[cx1 - 20, mTop + 16]}>
        <text x={x0} y={mTop - 8} fontSize={fs} fontWeight={700} fill={B.text} fontFamily={FONT}>
          krew matki →{nic && <tspan fill={B.pink} fontWeight={400}>{wide ? "  naczynia zwężone – mniej tlenu" : "  zwężone naczynie"}</tspan>}
        </text>
        <rect x={x0} y={mMid - mh / 2} width={span} height={mh} rx={Math.min(24, mh / 2)} fill={mix(BLOOD, BG, 0.82)} stroke={BLOOD} strokeOpacity={0.6} strokeWidth={2} />
      </SvgPart>

      <SvgPart id="bariera" anchor={[cx1 - 20, bY]}>
        <path
          d={Array.from({ length: 41 }, (_, i) => {
            const x = x0 + (i / 40) * span;
            return `${i ? "L" : "M"}${x.toFixed(1)},${(bY - 4 + 3 * Math.sin(i * 0.9)).toFixed(1)}`;
          }).join(" ")}
          fill="none"
          stroke={B.text}
          strokeWidth={2}
          opacity={0.7}
        />
        <path
          d={Array.from({ length: 41 }, (_, i) => {
            const x = x0 + (i / 40) * span;
            return `${i ? "L" : "M"}${x.toFixed(1)},${(bY + 6 + 3 * Math.sin(i * 0.9)).toFixed(1)}`;
          }).join(" ")}
          fill="none"
          stroke={B.text}
          strokeWidth={2}
          opacity={0.7}
        />
        <text x={x0} y={bY + 22 + fs} fontSize={fs - 1} fill={B.muted} fontFamily={FONT}>
          cienka bariera łożyskowa – krew się nie miesza
        </text>
      </SvgPart>

      <SvgPart id="krew-plodu" anchor={[cx1 - 20, fTop + 16]}>
        <rect x={x0} y={fTop} width={span} height={fH} rx={Math.min(24, fH / 2)} fill={mix(B.violet, BG, 0.85)} stroke={B.violet} strokeOpacity={0.5} strokeWidth={2} />
        <text x={x0} y={fTop + fH + fs + 4} fontSize={fs} fontWeight={700} fill={B.text} fontFamily={FONT}>
          ← krew płodu (pępowiną do płodu)
        </text>
      </SvgPart>

      <g pointerEvents="none">
        {cellEls}
        {partEls}
      </g>

      <SvgPart id="substancje" anchor={[lx + (wide ? 280 : W - 60), legendTop + 14]}>
        <text x={lx} y={legendTop + fs + 6} fontSize={fs} fontWeight={700} fill={B.text} fontFamily={FONT}>
          Co przechodzi przez barierę?
        </text>
        {legendRows.map((r, i) => {
          // tryb: dwie linie (szeroko, mało wierszy), jedna linia, albo dwie kolumny skrótów (wąsko, dużo wierszy)
          const mode = wide ? (legendRows.length <= 5 ? "two" : "short") : legendRows.length <= 4 ? "one" : "cols";
          const colW = (W - 2 * x0) / 2;
          const col = mode === "cols" ? i % 2 : 0;
          const row = mode === "cols" ? Math.floor(i / 2) : i;
          const gx = lx + col * colW;
          const y = legendTop + fs + 16 + row * (lineH * (mode === "two" ? 2 : 1) + 8);
          const harmful = r.id === "etanol" || r.id === "nikotyna";
          return (
            <g key={r.name}>
              {r.id ? (
                <Glyph id={r.id} x={gx + 14} y={y + fs * 0.6} color={r.color} />
              ) : (
                <ellipse cx={gx + 14} cy={y + fs * 0.6} rx={11} ry={6.5} fill={BLOOD} />
              )}
              <text x={gx + 36} y={y + fs} fontSize={fs} fill={B.text} fontFamily={FONT}>
                {mode === "short" || mode === "cols" ? (
                  <tspan fontWeight={700} fill={harmful ? B.pink : B.text}>
                    {r.short}
                  </tspan>
                ) : (
                  <>
                    <tspan fontWeight={700} fill={harmful ? B.pink : B.text}>
                      {r.name}
                    </tspan>
                    {mode === "two" ? (
                      <tspan x={gx + 36} dy={lineH} fill={B.muted}>
                        {r.status}
                      </tspan>
                    ) : (
                      <tspan fill={B.muted}> – {r.status}</tspan>
                    )}
                  </>
                )}
              </text>
            </g>
          );
        })}
      </SvgPart>
    </>
  );
}

export default function CiazaILozysko() {
  const widok = useSceneValue<string>("widok", "os") === "lozysko" ? "lozysko" : "os";
  const tydzien = clamp(Math.round(Number(useSceneValue<number>("tydzien", 1))), 1, WEEKS);
  const { ref, aspect, W, wide } = useStageFrame<SVGSVGElement>();
  const H = Math.round(clamp(W / aspect, wide ? 540 : 600, wide ? 760 : 900));
  const t = trimesterOf(tydzien);
  return (
    <SvgStage
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        widok === "os"
          ? `Tydzień ciąży ${tydzien} z 40, ${TRI[t]}. ${embryoText(tydzien)}`
          : "Schemat bariery łożyskowej: krew matki u góry, krew płodu u dołu, rozdzielone cienką barierą. Krew się nie miesza."
      }
    >
      {widok === "os" ? <OsCiazy W={W} H={H} wide={wide} /> : <Lozysko W={W} H={H} wide={wide} />}
    </SvgStage>
  );
}
