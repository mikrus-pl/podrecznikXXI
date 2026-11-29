/**
 * Wirtualny mikroskop tkanek człowieka (2D, SVG). W kółku pola widzenia leży preparat jednej z tkanek; uczeń zmienia
 * obiektyw (4×, 10×, 40× przy okularze 10×) – większe powiększenie to mniejszy wycinek i więcej szczegółów – kręci
 * śrubą (ostrość), przełącza barwnik (ten sam kształt w innym kolorze: tkankę rozpoznaje się po kształcie i układzie
 * komórek, a nie po kolorze) i czyta podpisy cech rozpoznawczych. Tryb „rozpoznaj” ukrywa nazwę preparatu: uczeń
 * wybiera odpowiedź, a scena mówi, po czym poznać tkankę (albo daje wskazówkę).
 * Rysunki komórek: `mikroskop-tkanek-wspolne.tsx` (generatory w µm, powtarzalne – funkcja skrótu położenia).
 * Pole widzenia jest umownie ok. 3 razy mniejsze niż w szkolnym mikroskopie; wielkości komórek zgadzają się z podziałką.
 *
 * Elementy (id → YAML `parts`):
 *   cechy preparatów (lista CECHY we wspólnym pliku) – nabłonki: "pecherzyk", "komorka-plaska", "jadro", "naczynie",
 *     "kosmek", "komorki-walcowate", "mikrokosmki", "komorka-kubkowa", "rzeski", "sluz", "warstwy",
 *     "warstwa-podstawna", "warstwa-rogowa"; mięśnie: "wlokno", "jadra-brzezne", "prazki", "komorka-wrzecionowata",
 *     "jadro-srodkowe", "komorka-serca", "wstawka", "jadra-serca"; kość: "osteon", "kanal-osteonu", "blaszki",
 *     "komorka-kostna"; chrząstka: "jamka-chrzestna", "komorka-chrzestna", "substancja-miedzykomorkowa";
 *     tłuszcz: "komorka-tluszczowa", "kropla-tluszczu", "jadro-z-boku"; krew: "erytrocyt", "leukocyt", "limfocyt",
 *     "plytki", "osocze"; tkanka nerwowa: "cialo-komorki", "jadro-neuronu", "dendryty", "akson", "glej".
 *     Klik w cechę innego preparatu albo niewidoczną przy danym obiektywie sam przestawia preparat / obiektyw.
 *   całe preparaty (atlas: klik w nazwę przełącza preparat) – "nablonek-plaski", "nablonek-walcowaty",
 *     "nablonek-migawkowy", "nablonek-wielowarstwowy", "miesien-szkieletowy", "miesien-gladki", "miesien-sercowy",
 *     "kosc", "chrzastka", "tluszczowa", "krew", "nerwowa";
 *   mikroskop: "powiekszenie" (napis z powiększeniem), "podzialka".
 * Stan (`params` / `controls` / `state` kroku):
 *   preparat  ("krew") – jeden z identyfikatorów preparatów wyżej,
 *   obiektyw  (10)     – 4 | 10 | 40,
 *   barwnik   ("he")   – "he" (róż i fiolet: hematoksylina i eozyna) | "niebieski" (błękit metylenowy) | "brak",
 *   ostrosc   (brak)   – 0–100, obraz ostry przy 60; bez tej wartości obraz jest ostry i scena nie pisze o ostrości,
 *   podpisy   (true)   – podpisy cech rozpoznawczych (krok z `focus` i wybrany element mają podpis zawsze),
 *   tryb      ("")     – "rozpoznaj": nazwa preparatu ukryta, podpisy dopiero po dobrej odpowiedzi,
 *   zagadka   ("?")    – numer preparatu w trybie „rozpoznaj” (preparat ustawiaj w `state` kroku, NIE w `controls`),
 *   odpowiedz ("")     – odpowiedź ucznia: "nablonek", "miesien-szkieletowy", "miesien-gladki", "miesien-sercowy",
 *                        "kosc", "chrzastka", "tluszczowa", "krew", "nerwowa" (kontrolka `choice`; krok zeruje ją `odpowiedz: ''`).
 */
import { useEffect, useId, useMemo, useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, useStageAspect } from "./svg-wspolne";
import {
  BARWNIK_NAZWA,
  CECHY,
  FIELD,
  NAZWA,
  ODP,
  PALETY,
  PREPARATY,
  SCALE_UM,
  TILE,
  VIEW_R,
  WSKAZOWKA,
  circ,
  isBarwnik,
  isOdp,
  isPreparat,
  krewKafel,
  odpowiedzDla,
  platelet,
  preparat,
  type Cecha,
  type Layer,
  type Obj,
  type Paleta,
  type Preparat,
  type Pt,
} from "./mikroskop-tkanek-wspolne";

const SHARP = 60;
const FS = 24;
const UI_PARTS = ["powiekszenie", "podzialka"] as const;

const toObj = (v: unknown): Obj => {
  const n = Number(v);
  return n === 4 || n === 40 ? n : 10;
};
const nearestObj = (objs: Obj[], cur: Obj) =>
  objs.reduce((b, o) => (Math.abs(Math.log(o / cur)) < Math.abs(Math.log(b / cur)) ? o : b), objs[0]!);
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
/** szerokość napisu (przybliżenie dla kroju Inter) */
const textW = (s: string, fs: number) => s.length * fs * 0.54;
function wrapText(s: string, maxW: number, fs: number) {
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const t = cur ? `${cur} ${w}` : w;
    if (cur && textW(t, fs) > maxW) {
      out.push(cur);
      cur = w;
    } else cur = t;
  }
  if (cur) out.push(cur);
  return out;
}

interface Lab {
  id: string;
  text: string;
  t: Pt;
  x: number;
  y: number;
  w: number;
  h: number;
  hot: boolean;
}
/** podpisy z boku cechy, z kreską prowadzącą; nachodzące na siebie rozsuwamy w pionie */
function labelDir(t: Pt, c: Pt, R: number, dir?: Pt): Pt {
  if (dir) {
    const l = Math.hypot(dir[0], dir[1]);
    return [dir[0] / l, dir[1] / l];
  }
  const dx = t[0] - c[0];
  const dy = t[1] - c[1];
  const len = Math.hypot(dx, dy);
  return len < R * 0.22 ? [0.86, -0.5] : [dx / len, dy / len];
}
function layoutLabels(items: { id: string; text: string; t: Pt; hot: boolean; dir?: Pt }[], W: number, top: number, bottom: number, c: Pt, R: number): Lab[] {
  const h = 36;
  const out = items.map(({ id, text, t, hot, dir }) => {
    const [ux, uy] = labelDir(t, c, R, dir);
    const w = textW(text, FS) + 22;
    const px = t[0] + ux * 58;
    const py = t[1] + uy * 58;
    return { id, text, t, hot, w, h, x: clamp(ux >= 0 ? px : px - w, 8, W - 8 - w), y: clamp(py - h / 2, top, bottom - h) };
  });
  out.sort((a, b) => a.y - b.y);
  const hit = (a: Lab, b: Lab) => b.x < a.x + a.w + 6 && a.x < b.x + b.w + 6;
  for (let i = 1; i < out.length; i++)
    for (let j = 0; j < i; j++) {
      const a = out[j]!;
      const b = out[i]!;
      if (hit(a, b) && b.y < a.y + a.h + 6) b.y = a.y + a.h + 6;
    }
  for (let i = out.length - 1; i >= 0; i--) {
    const b = out[i]!;
    let lim = bottom - b.h;
    for (let j = i + 1; j < out.length; j++) if (hit(b, out[j]!)) lim = Math.min(lim, out[j]!.y - b.h - 6);
    b.y = Math.max(top, Math.min(b.y, lim));
  }
  return out;
}

function fillOf(l: Layer, pal: Paleta, uid: string) {
  if (!l.fill) return "none";
  if (l.fill === "pat-prazki") return `url(#${uid}-prazki)`;
  if (l.fill === "pat-prazki-serce") return `url(#${uid}-prazki-serce)`;
  if (l.fill === "pat-krew") return `url(#${uid}-krew)`;
  return pal[l.fill];
}

/** rozmaz krwi: kafel z krwinkami czerwonymi (z jaśniejszym środkiem) i płytkami – jako wzór SVG */
function useKrewKafel(on: boolean) {
  return useMemo(() => {
    if (!on) return null;
    const k = krewKafel();
    const body: string[] = [];
    const pale: string[] = [];
    const plt: string[] = [];
    const copies = (x: number, y: number, r: number, f: (x: number, y: number) => void) => {
      for (const dx of [-TILE, 0, TILE])
        for (const dy of [-TILE, 0, TILE]) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx + r < 0 || xx - r > TILE || yy + r < 0 || yy - r > TILE) continue;
          f(xx, yy);
        }
    };
    for (const q of k.rbc)
      copies(q.x, q.y, q.r, (x, y) => {
        body.push(circ(x, y, q.r));
        pale.push(circ(x, y, q.r * 0.42));
      });
    for (const q of k.plt) copies(q.x, q.y, q.r + 0.5, (x, y) => plt.push(platelet(x, y, q.r, q.a)));
    return { body: body.join(""), pale: pale.join(""), plt: plt.join("") };
  }, [on]);
}

export default function MikroskopTkanek() {
  const scene = useScene();
  const uid = useId().replace(/:/g, "");
  const quiz = String(useSceneValue("tryb", "")) === "rozpoznaj";
  const rawPrep = String(useSceneValue("preparat", "krew"));
  const prep: Preparat = isPreparat(rawPrep) ? rawPrep : "krew";
  const obj = toObj(useSceneValue("obiektyw", 10));
  const rawStain = String(useSceneValue("barwnik", "he"));
  const stain = isBarwnik(rawStain) ? rawStain : "he";
  const pal = PALETY[stain];
  const labelsOn = useSceneValue<boolean>("podpisy", true) !== false;
  const focusRaw = scene.state["ostrosc"];
  const hasFocus = focusRaw !== undefined && focusRaw !== null;
  const ostrosc = hasFocus ? Number(focusRaw) : SHARP;
  const rawAns = String(useSceneValue("odpowiedz", ""));
  const answer = quiz && isOdp(rawAns) ? rawAns : null;
  const zagadka = String(useSceneValue("zagadka", "?"));
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const drawing = useMemo(() => preparat(prep, obj), [prep, obj]);
  const kafel = useKrewKafel(prep === "krew");

  /* ───── klik w cechę innego preparatu (albo niewidoczną przy tym obiektywie) przestawia preparat / obiektyw ───── */
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const setActive = useRef(scene.setActive);
  setActive.current = scene.setActive;
  const cur = useRef({ prep, obj });
  cur.current = { prep, obj };
  const active = scene.active;
  const activeRef = useRef(active);
  activeRef.current = active;
  useEffect(() => {
    if (!active || quiz) return;
    const { prep: p, obj: o } = cur.current;
    if (isPreparat(active)) {
      if (active !== p) setValue.current("preparat", active);
      return;
    }
    let meta = CECHY[p].find((c) => c.id === active);
    if (!meta) {
      const home = PREPARATY.find((q) => CECHY[q].some((c) => c.id === active));
      if (!home) return;
      meta = CECHY[home].find((c) => c.id === active)!;
      setValue.current("preparat", home);
    }
    if (!meta.objs.includes(o)) setValue.current("obiektyw", nearestObj(meta.objs, o));
  }, [active, quiz]);
  // uczeń sam zmienił preparat albo obiektyw i wybranej cechy już nie widać – zdejmujemy wybór
  useEffect(() => {
    const id = activeRef.current;
    if (!id || quiz || (UI_PARTS as readonly string[]).includes(id)) return;
    if (isPreparat(id)) {
      if (id !== prep) setActive.current(null);
      return;
    }
    const meta = CECHY[prep].find((c) => c.id === id);
    if (!meta || !meta.objs.includes(obj)) setActive.current(null);
  }, [prep, obj, quiz]);

  /* ───── układ ───── */
  const a = clamp(aspect, 0.75, 1.6);
  const W = Math.round(600 * Math.max(1, a));
  const H = Math.round(600 * Math.max(1, 1 / a));
  const cx = W / 2;
  const cy = H / 2;
  const R = VIEW_R;
  const k = R / FIELD[obj];
  const tr = `translate(${cx} ${cy}) scale(${k})`;
  const T = (p: Pt): Pt => [cx + p[0] * k, cy + p[1] * k];

  const dF = Math.abs(ostrosc - SHARP);
  const blur = dF * (obj === 40 ? 0.13 : obj === 10 ? 0.08 : 0.05);
  const focusText = dF <= 3 ? "obraz ostry" : dF <= 12 ? "prawie ostro…" : "obraz rozmyty";

  /* ───── tryb „rozpoznaj” ───── */
  const truth = odpowiedzDla(prep);
  const correct = answer !== null && answer === truth;
  let fb: { head: string; body: string; color: string } | null = null;
  if (quiz)
    fb = !answer
      ? { head: "Jaka to tkanka?", body: "Wybierz nazwę pod obrazem.", color: B.text }
      : correct
        ? { head: `✓ Tak – to ${ODP[truth].nazwa}!`, body: `Poznasz ją po: ${ODP[truth].cecha}.`, color: B.mint }
        : { head: `✕ To nie ${ODP[answer].nazwa}.`, body: `Wskazówka: ${WSKAZOWKA[prep]}`, color: B.pink };
  const fbW = W - 32;
  const fbLines = fb ? (fb.body ? wrapText(fb.body, fbW - 30, 23) : []) : [];
  const fbH = fb ? 22 + 30 + fbLines.length * 29 + (answer ? 0 : -4) : 0;
  const fbY = H - 10 - fbH;

  /* ───── cechy: podświetlenie, podpisy, elementy do klikania ───── */
  const selected = scene.active ?? scene.focus;
  const metas: Cecha[] = CECHY[prep].filter((c) => c.objs.includes(obj) && drawing.feats[c.id]);
  const inField = (c: Cecha) => {
    const p = drawing.feats[c.id]!.at;
    return Math.hypot(p[0], p[1]) * k < R * 0.97;
  };
  // podpisy: w trybie „rozpoznaj” dopiero po dobrej odpowiedzi; przy wybranej cesze (krok z `focus`, klik) – tylko jej;
  // w „Odkrywaj” cechy z numerowanymi znacznikami dostają podpis dopiero po kliknięciu (znaczniki i podpisy by się tłoczyły)
  const explore = scene.step < 0;
  let shown: Cecha[];
  if (quiz) shown = correct ? metas : [];
  else if (selected && metas.some((m) => m.id === selected)) shown = metas.filter((m) => m.id === selected);
  else shown = labelsOn ? metas.filter((m) => !(explore && scene.parts.has(m.id))) : [];
  const labels = layoutLabels(
    shown.filter(inField).map((m) => ({ id: m.id, text: m.label, t: T(drawing.feats[m.id]!.at), hot: m.id === selected, dir: drawing.feats[m.id]!.dir })),
    W,
    84,
    quiz && fb ? fbY - 6 : H - 52,
    [cx, cy],
    R,
  );

  const ring = (d: string, strong: boolean) => (
    <g pointerEvents="none" clipPath={`url(#${uid}-clip)`}>
      <path d={d} transform={tr} fill="none" stroke="#12122a" strokeWidth={strong ? 5.5 : 4} vectorEffect="non-scaling-stroke" opacity={0.7} strokeLinejoin="round" />
      <path d={d} transform={tr} fill="none" stroke={B.accent} strokeWidth={strong ? 2.6 : 1.6} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </g>
  );

  /* ───── podpisy na dole i u góry ───── */
  const scaleUm = SCALE_UM[obj];
  const scaleLen = scaleUm * k;
  const magBox = { x: 10, y: 6, w: 150, h: 72 };
  // w trybie „rozpoznaj” dół zajmuje pytanie – podziałka idzie wtedy do prawego górnego rogu, pod numer preparatu
  const scaleW = scaleLen + 10 + textW(`${scaleUm} µm`, 23);
  const sbx = quiz ? W - 18 - scaleW : 18;
  const sby = quiz ? 58 : H - 31;
  const scaleBox = { x: sbx - 8, y: sby - 17, w: scaleW + 16, h: 40 };
  const uiHot = (id: string) => selected === id;

  const aria = `${quiz ? `Preparat ${zagadka} pod mikroskopem` : `Pod mikroskopem: ${NAZWA[prep]}`}. Powiększenie ${10 * obj} razy, ${BARWNIK_NAZWA[stain]}.${hasFocus ? ` ${focusText}.` : ""}${fb && answer ? ` ${fb.head} ${fb.body}` : ""}`;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria}>
      <defs>
        <radialGradient id={`${uid}-light`} cx="50%" cy="48%" r="55%">
          <stop offset="0" stopColor={pal.bg0} />
          <stop offset="0.75" stopColor={pal.bg1} />
          <stop offset="1" stopColor={pal.bg2} />
        </radialGradient>
        <clipPath id={`${uid}-clip`}>
          <circle cx={cx} cy={cy} r={R} />
        </clipPath>
        <filter id={`${uid}-blur`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
        <pattern id={`${uid}-prazki`} patternUnits="userSpaceOnUse" width={2.5} height={20} patternTransform={`rotate(${(drawing.theta * 180) / Math.PI})`}>
          <rect width={1.5} height={20} fill={pal.band} fillOpacity={0.5} />
        </pattern>
        <pattern id={`${uid}-prazki-serce`} patternUnits="userSpaceOnUse" width={2} height={20} patternTransform={`rotate(${(drawing.theta * 180) / Math.PI})`}>
          <rect width={1.1} height={20} fill={pal.band} fillOpacity={0.3} />
        </pattern>
        {kafel && (
          <pattern id={`${uid}-krew`} patternUnits="userSpaceOnUse" x={-TILE / 2} y={-TILE / 2} width={TILE} height={TILE}>
            <path d={kafel.body} fill={pal.rbc} stroke={pal.edge} strokeWidth={0.35} strokeOpacity={0.6} />
            <path d={kafel.pale} fill={pal.rbcPale} />
            <path d={kafel.plt} fill={pal.plt} />
          </pattern>
        )}
      </defs>

      {/* pole widzenia – jasne koło światła */}
      <circle cx={cx} cy={cy} r={R + 10} fill="#02020a" />
      <circle cx={cx} cy={cy} r={R} fill={`url(#${uid}-light)`} />

      {/* preparat */}
      <g clipPath={`url(#${uid}-clip)`} pointerEvents="none">
        <g filter={blur > 0.05 ? `url(#${uid}-blur)` : undefined}>
          <g transform={tr}>
            {drawing.layers.map((l, i) =>
              l.d ? (
                <path
                  key={i}
                  d={l.d}
                  fill={fillOf(l, pal, uid)}
                  stroke={l.stroke ? pal[l.stroke] : "none"}
                  strokeWidth={l.sw ?? 1}
                  vectorEffect={l.um ? undefined : "non-scaling-stroke"}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fillRule={l.rule}
                  opacity={l.op}
                />
              ) : null,
            )}
          </g>
        </g>
      </g>

      {/* atlas: cały preparat jako element do wybrania */}
      {!quiz && scene.parts.has(prep) && (
        <SvgPart id={prep} anchor={[cx + R * 0.68, cy - R * 0.68]}>
          <circle cx={cx} cy={cy} r={R} fill="rgba(0,0,0,0.001)" />
          {selected === prep && <circle cx={cx} cy={cy} r={R + 4} fill="none" stroke={B.accent} strokeWidth={3} pointerEvents="none" />}
        </SvgPart>
      )}

      {/* cechy rozpoznawcze: obszar do kliknięcia i obrys po wybraniu */}
      {!quiz &&
        metas.map((m) => {
          const f = drawing.feats[m.id]!;
          const hot = selected === m.id;
          const hov = scene.hovered === m.id;
          const content = (
            <>
              {scene.parts.has(m.id) && (
                <g clipPath={`url(#${uid}-clip)`}>
                  <path d={f.ring} transform={tr} fill="rgba(0,0,0,0.001)" fillRule="evenodd" />
                </g>
              )}
              {(hot || hov) && ring(f.ring, hot)}
            </>
          );
          if (!scene.parts.has(m.id)) return hot ? <g key={m.id}>{content}</g> : null;
          const t = T(f.at);
          // znacznik po przeciwnej stronie niż podpis
          const u = labelDir(t, [cx, cy], R, f.dir);
          let ax = t[0] - u[0] * 30;
          let ay = t[1] - u[1] * 30;
          const dc = Math.hypot(ax - cx, ay - cy);
          if (dc > R - 20) {
            ax = cx + ((ax - cx) / dc) * (R - 20);
            ay = cy + ((ay - cy) / dc) * (R - 20);
          }
          return (
            <SvgPart key={m.id} id={m.id} anchor={[ax, ay]}>
              {content}
            </SvgPart>
          );
        })}

      {/* winieta i obręcz okularu */}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth={16} pointerEvents="none" />
      <circle cx={cx} cy={cy} r={R + 6} fill="none" stroke="#2f3448" strokeWidth={6} pointerEvents="none" />

      {/* podpisy cech */}
      <g pointerEvents="none" fontFamily={FONT}>
        {labels.map((l) => {
          const nx = clamp(l.t[0], l.x, l.x + l.w);
          const ny = clamp(l.t[1], l.y, l.y + l.h);
          const inside = nx === l.t[0] && ny === l.t[1];
          return (
            <g key={l.id}>
              {!inside && (
                <>
                  <line x1={l.t[0]} y1={l.t[1]} x2={nx} y2={ny} stroke="rgba(255,255,255,0.75)" strokeWidth={4.5} strokeLinecap="round" />
                  <line x1={l.t[0]} y1={l.t[1]} x2={nx} y2={ny} stroke="#14142a" strokeWidth={2} strokeLinecap="round" />
                </>
              )}
              <circle cx={l.t[0]} cy={l.t[1]} r={3.2} fill="#14142a" stroke="#fff" strokeWidth={1.3} />
              <rect x={l.x} y={l.y} width={l.w} height={l.h} rx={11} fill="rgba(10,10,26,0.88)" stroke={l.hot ? B.accent : "rgba(255,255,255,0.2)"} strokeWidth={l.hot ? 2 : 1} />
              <text x={l.x + 11} y={l.y + l.h / 2 + FS * 0.35} fontSize={FS} fill={l.hot ? B.accent : B.text}>
                {l.text}
              </text>
            </g>
          );
        })}
      </g>

      {/* powiększenie (lewy górny róg) */}
      {(() => {
        const g = (
          <g fontFamily={FONT}>
            <rect x={magBox.x} y={magBox.y} width={magBox.w} height={magBox.h} rx={12} fill={uiHot("powiekszenie") ? "rgba(200,242,87,0.1)" : "rgba(0,0,0,0.001)"} stroke={uiHot("powiekszenie") ? B.accent : "none"} strokeWidth={2} />
            <text x={18} y={40} fontSize={34} fontWeight={700} fill={B.text}>
              {10 * obj}×
            </text>
            <text x={18} y={68} fontSize={23} fill={B.muted}>
              10× · {obj}×
            </text>
          </g>
        );
        return scene.parts.has("powiekszenie") ? (
          <SvgPart id="powiekszenie" anchor={[magBox.x + magBox.w + 14, 30]}>
            {g}
          </SvgPart>
        ) : (
          <g pointerEvents="none">{g}</g>
        );
      })()}

      {/* barwnik albo numer preparatu (prawy górny róg) */}
      <text x={W - 18} y={36} textAnchor="end" fontSize={23} fontFamily={FONT} fill={quiz ? B.text : B.muted} fontWeight={quiz ? 700 : 400} pointerEvents="none">
        {quiz ? `preparat ${zagadka}` : BARWNIK_NAZWA[stain]}
      </text>

      {/* podziałka (lewy dolny róg) */}
      {(() => {
        const g = (
          <g fontFamily={FONT}>
            <rect x={scaleBox.x} y={scaleBox.y} width={scaleBox.w} height={scaleBox.h} rx={12} fill={uiHot("podzialka") ? "rgba(200,242,87,0.1)" : "rgba(0,0,0,0.001)"} stroke={uiHot("podzialka") ? B.accent : "none"} strokeWidth={2} />
            <rect x={sbx} y={sby} width={scaleLen} height={6} rx={3} fill={B.mint} />
            <text x={sbx + scaleLen + 10} y={sby + 11} fontSize={23} fill={B.text}>
              {scaleUm} µm
            </text>
          </g>
        );
        return scene.parts.has("podzialka") ? (
          <SvgPart id="podzialka" anchor={quiz ? [scaleBox.x - 22, sby + 3] : [scaleBox.x + scaleBox.w + 16, sby + 3]}>
            {g}
          </SvgPart>
        ) : (
          <g pointerEvents="none">{g}</g>
        );
      })()}

      {/* ostrość (prawy dolny róg) */}
      {hasFocus && !quiz && (
        <text x={W - 18} y={H - 20} textAnchor="end" fontSize={23} fontWeight={600} fontFamily={FONT} fill={dF <= 3 ? B.mint : B.sun} pointerEvents="none">
          {focusText}
        </text>
      )}

      {/* tryb „rozpoznaj”: pytanie albo odpowiedź sceny */}
      {fb && (
        <g pointerEvents="none" fontFamily={FONT}>
          <rect x={16} y={fbY} width={fbW} height={fbH} rx={16} fill="rgba(10,10,26,0.92)" stroke={answer ? fb.color : B.line} strokeWidth={answer ? 2 : 1} />
          <text x={32} y={fbY + 36} fontSize={24} fontWeight={700} fill={fb.color}>
            {fb.head}
          </text>
          {fbLines.map((ln, i) => (
            <text key={i} x={32} y={fbY + 36 + 30 + i * 29} fontSize={23} fill={B.muted}>
              {ln}
            </text>
          ))}
        </g>
      )}
    </SvgStage>
  );
}
