/**
 * Paski porównania (SVG, kl. IV) – porównywanie różnicowe („o ile?”) i ilorazowe („ile razy?”) na jednym rysunku.
 *
 * Dwa paski jeden pod drugim, wyrównane do lewej (albo dwie wieże z klocków – `uklad: wieze`; wieże „kładą się”
 * i stają się paskami). Dla małych liczb (skala do 40) paski są zbudowane z pojedynczych klocków.
 *
 * Tryb `porownaj` – znamy obie liczby i pytamy o porównanie:
 *   - „o ile?”: wystający kawałek dłuższego paska (limonkowy), przerywany obrys tego, czego brakuje krótszemu,
 *     klamra z różnicą i jedno odejmowanie, które daje oba zdania („o … więcej” i „o … mniej”),
 *   - „ile razy?”: krótszy pasek odkłada się wzdłuż dłuższego jak miarka (kopie w kolorze krótszego paska,
 *     ponumerowane), licznik odłożeń i dzielenie (z resztą, gdy miarka nie mieści się całkowitą liczbę razy),
 *   - `dodaj`: do obu pasków dokładamy tyle samo (jaśniejszy początek) – różnica zostaje, iloraz się zmienia,
 *   - końce pasków można przeciągać (zmienia `a` i `b`).
 * Tryb `zbuduj` – znamy jedną liczbę i zdanie z zadania, budujemy drugi pasek:
 *   - `relacja`: „o … więcej”, „o … mniej”, „… razy więcej”, „… razy mniej”,
 *   - `szyk`: „prosty” („Maja: o 12 więcej niż Kuba”) albo „odwrocony” („Kuba: 34 – to o 12 więcej niż Maja”);
 *     w odwróconym zdaniu to samo słowo prowadzi do działania odwrotnego – najpierw widać, czyj pasek jest dłuższy,
 *   - `pokaz` (0–3): 0 – zdanie i znany pasek, 1 – kto ma dłuższy pasek, 2 – działanie i wynik, 3 – sprawdzenie.
 * Kolory: pierwsza osoba fioletowa, druga niebieska, kawałek-różnica – akcent (limonka), słowo-pułapka – różowe.
 *
 * Elementy (id → YAML `parts`): pasek1, pasek2, roznica, miarka, zdanie, dzialanie.
 * Stan (`params` / `state` / `controls`):
 *   tryb ("porownaj" | "zbuduj"), kto1, kto2 (podpisy pasków), jedn (jednostka, np. "cm"; puste – bez),
 *   klocki (false – paski gładkie także dla małych liczb),
 *   porownaj: a, b (liczby), max (koniec skali – stały, żeby paski nie skakały przy przeciąganiu),
 *     min, krok (zakres i skok przeciągania), pytanie ("" | "oile" | "ilerazy"), dodaj (ile dołożyć obu),
 *     uklad ("paski" | "wieze" – wieże tylko dla klocków),
 *   zbuduj: a (znana liczba), relacja ("o-wiecej" | "o-mniej" | "razy-wiecej" | "razy-mniej"),
 *     szyk ("prosty" | "odwrocony"), o (ile w porównaniu „o …”), razy (ile w porównaniu „… razy”), pokaz (0–3),
 *     pulapka ("prosty" | "odwrocony" – który sposób czytania jest w tym zadaniu błędny; rysunek zaznacza go na różowo).
 */
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const X0 = 22;
const T = 36; // grubość paska
const LANE_Y = [114, 208] as const;
const TOP = 80; // wieże: najwyższy możliwy klocek
const BASE = 298; // wieże: podłoga
const C = [P.y, P.x] as const; // kolory osób
const INK = "#0b0a1c";
const NB = " ";

type Tone = "own" | "copy" | "accent" | "added" | "ghost";
interface Piece {
  lane: 0 | 1;
  u0: number;
  u1: number;
  tone: Tone;
  alt?: boolean;
  num?: string;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const fit = (text: string, maxW: number, fs: number, k = 0.56) => Math.min(fs, maxW / Math.max(1, text.length * k));
const razyTxt = (n: number) => (n === 1 ? "raz" : "razy");

/** Liniowe narastanie 0 → `target` (odkładanie miarki). Zmiana `resetKey` zaczyna od zera, zmiana samego celu – skok. */
function useRamp(target: number, perSec: number, enabled: boolean, resetKey: string): number {
  const [p, setP] = useState(target);
  const keyRef = useRef(resetKey);
  useEffect(() => {
    const fresh = keyRef.current !== resetKey;
    keyRef.current = resetKey;
    if (!enabled || !fresh || target <= 0) {
      setP(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    setP(0);
    const tick = (now: number) => {
      const v = Math.min(target, (Math.max(0, now - start) / 1000) * perSec);
      setP(v);
      if (v < target) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, perSec, enabled, resetKey]);
  return Math.min(p, target);
}

export default function PaskiPorownania() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const motion = scene.motion > 0;
  const X1 = W - 22;

  const tryb = String(useSceneValue("tryb", "porownaj")) === "zbuduj" ? "zbuduj" : "porownaj";
  const kto = [String(useSceneValue("kto1", "A")), String(useSceneValue("kto2", "B"))] as const;
  const jedn = String(useSceneValue("jedn", ""));
  const num = (key: string, d: number) => {
    const v = Number(scene.state[key]);
    return scene.state[key] === undefined || scene.state[key] === null || !Number.isFinite(v) ? d : v;
  };
  const val = (v: number) => `${liczba(v)}${jedn ? NB + jedn : ""}`;

  /* ── liczby ── */
  const a = num("a", 6);
  const b = num("b", 18);
  const dodaj = tryb === "porownaj" ? Math.max(0, num("dodaj", 0)) : 0;
  const pytanieRaw = String(useSceneValue("pytanie", ""));
  const pytanie = tryb === "porownaj" && (pytanieRaw === "oile" || pytanieRaw === "ilerazy") ? pytanieRaw : "";
  const relacja = String(useSceneValue("relacja", "o-wiecej"));
  const odwrocony = String(useSceneValue("szyk", "prosty")) === "odwrocony";
  const pokaz = tryb === "zbuduj" ? clamp(Math.round(num("pokaz", 3)), 0, 3) : 3;
  const rodzajO = relacja.startsWith("o-");
  const slowoWiecej = relacja.endsWith("wiecej");
  const r = Math.max(1, rodzajO ? num("o", 5) : num("razy", 3));
  /** czy szukana (drugi pasek) jest większa od znanej */
  const szukanaWieksza = slowoWiecej !== odwrocony;
  const op = rodzajO ? (szukanaWieksza ? "+" : "−") : szukanaWieksza ? "·" : ":";
  const inv = op === "+" ? "−" : op === "−" ? "+" : op === "·" ? ":" : "·";
  /** `pulapka`: ten sposób czytania zdania ("prosty" | "odwrocony") jest błędnym odczytaniem zadania – rysunek to zaznacza */
  const pulapka = String(useSceneValue("pulapka", ""));
  const zle = tryb === "zbuduj" && pulapka !== "" && pulapka === (odwrocony ? "odwrocony" : "prosty");
  const ktoMaWiecej = kto[slowoWiecej !== (pulapka === "prosty") ? 1 : 0];

  const A = tryb === "porownaj" ? a + dodaj : a;
  const B = tryb === "porownaj" ? b + dodaj : op === "+" ? a + r : op === "−" ? Math.max(0, a - r) : op === "·" ? a * r : a / r;
  const maxTarget = tryb === "porownaj" ? Math.max(num("max", Math.ceil(Math.max(A, B) * 1.15)), A, B, 1) : Math.max(A, B, 1);
  // w trybie „zbuduj” o klockach decyduje największy pasek ze wszystkich wariantów osadzenia (`klocki: false` – zawsze gładkie)
  const klocki = scene.state.klocki !== false && Number.isInteger(A) && Number.isInteger(B) && maxTarget <= 40;
  const ukladIn = String(useSceneValue("uklad", "paski"));
  const wieze = tryb === "porownaj" && klocki && ukladIn === "wieze";

  const [t, maxT, At, Bt] = useTween([wieze ? 1 : 0, maxTarget, A, B], 7, motion) as [number, number, number, number];
  const vis: [number, number] = klocki ? [Math.round(At), Math.round(Bt)] : [At, Bt];
  const loV = Math.min(vis[0], vis[1]);
  const hiV = Math.max(vis[0], vis[1]);
  const lo = Math.min(A, B);
  const hi = Math.max(A, B);
  const longer: 0 | 1 | -1 = B > A ? 1 : A > B ? 0 : -1;
  const shorter: 0 | 1 | -1 = longer === -1 ? -1 : longer === 1 ? 0 : 1;
  const d = hi - lo;
  const q = lo > 0 ? Math.floor(hi / lo + 1e-9) : 0;
  const rest = lo > 0 ? hi - q * lo : 0;

  const ramp = useRamp(pytanie === "ilerazy" ? q : 0, 1.5, motion, `${pytanie}|${scene.step}`);

  /* ── układ ── */
  const sp = (X1 - X0) / maxT; // paski: piksele na jednostkę
  const sw = (BASE - TOP) / maxT; // wieże: piksele na klocek
  const bw = Math.min(76, W * 0.2);
  const towerX = [W * 0.3, W * 0.7] as const;
  const rectFor = (lane: 0 | 1, u0: number, u1: number) => ({
    x: lerp(X0 + u0 * sp, towerX[lane] - bw / 2, t),
    y: lerp(LANE_Y[lane], BASE - u1 * sw, t),
    w: lerp((u1 - u0) * sp, bw, t),
    h: lerp(T, (u1 - u0) * sw, t),
  });
  const paski = t < 0.5;
  const deco = Math.abs(1 - 2 * t); // przezroczystość podpisów przy zmianie układu

  /* ── kawałki pasków ── */
  const pieces: Piece[] = [];
  const add = (lane: 0 | 1, u0: number, u1: number, tone: Tone, extra?: Partial<Piece>) => {
    if (u1 - u0 > 1e-6) pieces.push({ lane, u0, u1, tone, ...extra });
  };
  if (tryb === "porownaj") {
    ([0, 1] as const).forEach((lane) => {
      const len = vis[lane];
      if (pytanie === "ilerazy" && lane === longer && loV > 0) {
        const cuRaw = Math.min(q, ramp) * loV;
        const cu = klocki ? Math.floor(cuRaw + 1e-6) : cuRaw;
        for (let j = 0; j * loV < cu - 1e-6; j++) {
          add(lane, j * loV, Math.min((j + 1) * loV, cu), "copy", { alt: j % 2 === 1, num: ramp >= j + 1 - 1e-6 ? String(j + 1) : undefined });
        }
        add(lane, cu, len, "own");
        return;
      }
      const d0 = Math.min(dodaj, len);
      add(lane, 0, d0, "added");
      add(lane, d0, Math.min(len, loV), "own");
      if (lane === longer) add(lane, loV, len, pytanie === "oile" ? "accent" : "own");
      if (lane === shorter && pytanie === "oile") add(lane, loV, hiV, "ghost");
    });
  } else {
    add(0, 0, op === "−" ? vis[1] : op === ":" ? 0 : vis[0], "own");
    if (pokaz >= 1) {
      if (op === "+") {
        add(0, vis[0], vis[1], "ghost");
        add(1, 0, Math.min(vis[0], vis[1]), "own");
        add(1, vis[0], vis[1], "accent");
      } else if (op === "−") {
        add(0, vis[1], vis[0], "accent");
        add(1, 0, vis[1], "own");
        add(1, vis[1], vis[0], "ghost");
      } else if (op === "·") {
        for (let j = 0; j * vis[0] < vis[1] - 1e-6 && vis[0] > 0; j++)
          add(1, j * vis[0], Math.min((j + 1) * vis[0], vis[1]), "own", { alt: j % 2 === 1, num: String(j + 1) });
      } else {
        for (let j = 0; j * vis[1] < vis[0] - 1e-6 && vis[1] > 0; j++)
          add(0, j * vis[1], Math.min((j + 1) * vis[1], vis[0]), "own", { alt: j % 2 === 1, num: String(j + 1) });
        add(1, 0, vis[1], "own");
      }
    } else {
      if (op === "−") add(0, vis[1], vis[0], "own");
      if (op === ":") add(0, 0, vis[0], "own");
    }
  }

  const drawPiece = (pc: Piece, key: string): ReactNode[] => {
    const col = pc.tone === "accent" || pc.tone === "ghost" ? P.accent : pc.tone === "copy" ? C[1 - pc.lane]! : C[pc.lane]!;
    const fo = pc.tone === "ghost" ? 0 : pc.tone === "added" ? 0.26 : pc.tone === "accent" ? 0.94 : pc.alt ? 0.45 : 0.92;
    const stroke = pc.tone === "ghost" || pc.tone === "added" ? col : "none";
    const one = (u0: number, u1: number, k: string) => {
      const g = rectFor(pc.lane, u0, u1);
      const inset = klocki ? Math.min(1, g.w * 0.12, g.h * 0.12) : 0.8;
      return (
        <rect
          key={k}
          x={g.x + inset}
          y={g.y + inset}
          width={Math.max(0.6, g.w - 2 * inset)}
          height={Math.max(0.6, g.h - 2 * inset)}
          rx={klocki ? Math.min(4, g.w * 0.25, g.h * 0.25) : 4}
          fill={pc.tone === "ghost" ? "none" : col}
          fillOpacity={fo}
          stroke={stroke}
          strokeWidth={stroke === "none" ? 0 : 1.6}
          strokeDasharray={pc.tone === "ghost" ? "5 4" : undefined}
        />
      );
    };
    if (!klocki || pc.tone === "ghost") return [one(pc.u0, pc.u1, key)];
    const out: ReactNode[] = [];
    for (let k = Math.round(pc.u0); k < Math.round(pc.u1); k++) out.push(one(k, k + 1, `${key}:${k}`));
    return out;
  };
  const byPart = (id: "pasek1" | "pasek2" | "roznica" | "miarka") =>
    pieces.flatMap((pc, i) => {
      const part = pc.tone === "accent" || pc.tone === "ghost" ? "roznica" : pc.tone === "copy" ? "miarka" : pc.lane === 0 ? "pasek1" : "pasek2";
      return part === id ? drawPiece(pc, `${id}${i}`) : [];
    });
  const nums = pieces
    .filter((pc) => pc.num)
    .map((pc, i) => {
      const g = rectFor(pc.lane, pc.u0, pc.u1);
      if (Math.min(g.w, g.h) < 13) return null;
      return (
        <text
          key={i}
          x={g.x + g.w / 2}
          y={g.y + g.h / 2 + 5.5}
          textAnchor="middle"
          fontSize={16}
          fontWeight={800}
          fill={P.text}
          stroke={INK}
          strokeWidth={3.2}
          paintOrder="stroke"
          strokeLinejoin="round"
          fontFamily={FONT}
          pointerEvents="none"
        >
          {pc.num}
        </text>
      );
    });

  /* ── przeciąganie końców (tryb „porownaj”) ── */
  const dragging = useRef<0 | 1 | null>(null);
  const krok = Math.max(1, num("krok", 1));
  const vMin = num("min", 1);
  const setFrom = (e: PointerEvent<SVGElement>) => {
    const lane = dragging.current;
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (lane === null || !p) return;
    const u = paski ? (p.x - X0) / sp : (BASE - p.y) / sw;
    const v = clamp(Math.round((u - dodaj) / krok) * krok, vMin, Math.floor((maxTarget - dodaj) / krok) * krok);
    if (v !== (lane === 0 ? a : b)) scene.setValue(lane === 0 ? "a" : "b", v);
  };
  const drag = (lane: 0 | 1) => ({
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      e.stopPropagation();
      dragging.current = lane;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      setFrom(e);
    },
    onPointerMove: setFrom,
    onPointerUp: () => (dragging.current = null),
    onPointerCancel: () => (dragging.current = null),
    onClick: (e: { stopPropagation(): void }) => e.stopPropagation(),
    style: { cursor: paski ? "ew-resize" : "ns-resize" },
  });
  const handle = (lane: 0 | 1) => {
    const g = rectFor(lane, vis[lane], vis[lane]);
    const cx = lerp(g.x, towerX[lane], t);
    const cy = lerp(LANE_Y[lane] + T / 2, g.y, t);
    const hw = lerp(9, bw + 14, t);
    const hh = lerp(T + 14, 9, t);
    return (
      <g
        key={lane}
        role="slider"
        aria-label={`${kto[lane]}: ${val(lane === 0 ? A : B)} – przeciągnij koniec`}
        aria-valuenow={lane === 0 ? a : b}
        {...drag(lane)}
      >
        <rect x={cx - 24} y={cy - Math.max(26, hh / 2 + 8)} width={48} height={Math.max(52, hh + 16)} fill="transparent" />
        <rect x={cx - hw / 2} y={cy - hh / 2} width={hw} height={hh} rx={4.5} fill={P.text} stroke={INK} strokeWidth={1.5} />
      </g>
    );
  };

  /* ── teksty ── */
  const name = (lane: 0 | 1 | -1) => (lane === -1 ? "" : kto[lane]);
  const bKnown = tryb === "porownaj" || pokaz >= 2;
  let eq = "";
  let s1 = "";
  let s2 = "";
  if (tryb === "porownaj") {
    if (pytanie === "oile") {
      eq = d === 0 ? `${liczba(hi)} − ${liczba(lo)} = 0` : `${liczba(hi)} − ${liczba(lo)} = ${liczba(d)}`;
      s1 = d === 0 ? "tyle samo – różnica wynosi 0" : `${name(longer)}: o ${val(d)} więcej`;
      s2 = d === 0 ? "" : `${name(shorter)}: o ${val(d)} mniej`;
    } else if (pytanie === "ilerazy" && lo > 0) {
      eq = rest === 0 ? `${liczba(hi)} : ${liczba(lo)} = ${q}` : `${liczba(hi)} : ${liczba(lo)} = ${q} r. ${liczba(rest)}`;
      if (d === 0) s1 = "tyle samo – miarka mieści się 1 raz";
      else if (rest === 0) {
        s1 = `${name(longer)}: ${q} razy więcej`;
        s2 = `${name(shorter)}: ${q} razy mniej`;
      } else s1 = `więcej niż ${q} ${razyTxt(q)}, ale mniej niż ${q + 1} razy więcej`;
    }
  } else if (pokaz >= 2) {
    eq = `${liczba(A)} ${op} ${liczba(r)} = ${liczba(B, 2)}`;
    if (zle) s1 = `ale w zadaniu więcej ma ${ktoMaWiecej}!`;
    else if (pokaz >= 3) s1 = `sprawdzenie: ${liczba(B, 2)} ${inv} ${liczba(r)} = ${liczba(A)} ✓`;
  }
  const relTxt = rodzajO ? `o ${val(r)}` : `${liczba(r)} razy`;
  const slowo = slowoWiecej ? "więcej" : "mniej";
  const trueRel = `${kto[1]}: ${relTxt} ${szukanaWieksza ? "więcej" : "mniej"}`;
  const header = (lane: 0 | 1) => (lane === 1 && !bKnown ? "?" : val(lane === 0 ? A : B));
  const nShown = Math.floor(ramp + 1e-6);
  const miarkaTxt =
    pytanie === "ilerazy" && lo > 0 && d > 0
      ? `${liczba(lo)} mieści się ${nShown} ${razyTxt(nShown)}${rest > 0 && nShown >= q ? ` i zostaje ${liczba(rest)}` : ""}`
      : "";
  const title = pytanie === "oile" ? "o ile?" : pytanie === "ilerazy" ? "ile razy?" : "";

  const xa = X0 + loV * sp;
  const xb = X0 + hiV * sp;
  const yBr = LANE_Y[1] + T + 10;
  const showDiff = (tryb === "porownaj" && pytanie === "oile" && d > 0) || (tryb === "zbuduj" && pokaz >= 1 && rodzajO);
  const diffLabel = tryb === "porownaj" ? `o ${val(d)}` : trueRel;
  const longerNow: 0 | 1 | -1 = tryb === "zbuduj" && pokaz < 1 ? -1 : longer;
  const yEq = paski ? 344 : 378;
  const twoLines = !!s2 && fit(`${s1}   ·   ${s2}`, W - 30, 17) < 16.5;
  const sentence = s2 && !twoLines ? `${s1}   ·   ${s2}` : s1;
  const aria =
    tryb === "porownaj"
      ? `${kto[0]}: ${val(A)}, ${kto[1]}: ${val(B)}. ${eq}`
      : `${kto[0]}: ${val(A)}. ${kto[1]}: ${bKnown ? val(B) : "szukana"}. ${eq}`;

  /* zdanie z zadania (tryb „zbuduj”) – słowo „więcej”/„mniej” wyróżnione */
  const zdLen = (odwrocony ? `${kto[0]}: ${val(A)} – to ${relTxt} ${slowo} niż ${kto[1]}` : `${kto[1]}: ${relTxt} ${slowo} niż ${kto[0]}`).length;
  const zdFs = fit("x".repeat(zdLen), W - 80, 19);
  const slowoCol = odwrocony ? P.warn : P.text;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria} style={{ touchAction: "none" }}>
      {/* podłoga wież */}
      {t > 0.02 && <line x1={W * 0.12} x2={W * 0.88} y1={BASE + 1} y2={BASE + 1} stroke={P.line} strokeWidth={2} opacity={t} />}

      {/* pionowa (pozioma) linia końca krótszego paska */}
      {((tryb === "porownaj" && pytanie === "oile" && d > 0) || (tryb === "zbuduj" && pokaz >= 1 && rodzajO)) &&
        (paski ? (
          <line x1={xa} x2={xa} y1={LANE_Y[0] - 6} y2={LANE_Y[1] + T + 6} stroke={P.faint} strokeWidth={1.5} strokeDasharray="4 5" opacity={deco} />
        ) : (
          <line
            x1={towerX[0] - bw / 2 - 10}
            x2={towerX[1] + bw / 2 + 10}
            y1={BASE - loV * sw}
            y2={BASE - loV * sw}
            stroke={P.faint}
            strokeWidth={1.5}
            strokeDasharray="4 5"
            opacity={deco}
          />
        ))}

      <SvgPart id="pasek1" anchor={paski ? [X1 - 22, LANE_Y[0] - 16] : [towerX[0] - bw / 2 - 26, BASE - 18]}>
        {byPart("pasek1")}
      </SvgPart>
      <SvgPart id="pasek2" anchor={paski ? [X1 - 22, LANE_Y[1] - 16] : [towerX[1] + bw / 2 + 26, BASE - 18]}>
        {byPart("pasek2")}
        {tryb === "zbuduj" && pokaz < 1 && (
          <g pointerEvents="none">
            <rect
              x={X0 + 1}
              y={LANE_Y[1] + 1}
              width={X1 - X0 - 2}
              height={T - 2}
              rx={5}
              fill="none"
              stroke={C[1]}
              strokeWidth={1.6}
              strokeDasharray="6 6"
              opacity={0.7}
            />
            <text x={(X0 + X1) / 2} y={LANE_Y[1] + T / 2 + 6} textAnchor="middle" fontSize={17} fill={P.muted} fontFamily={FONT}>
              dłuższy czy krótszy?
            </text>
          </g>
        )}
      </SvgPart>

      {/* podpisy pasków */}
      <g opacity={deco} pointerEvents="none">
        {([0, 1] as const).map((lane) =>
          paski ? (
            <g key={lane}>
              <text x={X0} y={LANE_Y[lane] - 11} fontSize={17} fontFamily={FONT}>
                <tspan fill={C[lane]} fontWeight={700}>
                  {kto[lane]}
                </tspan>
                <tspan fill={P.text} fontWeight={800} dx={10}>
                  {header(lane)}
                </tspan>
                {tryb === "porownaj" && dodaj > 0 && (
                  <tspan fill={P.muted} dx={8} fontSize={15}>
                    ({liczba(lane === 0 ? a : b)} + {liczba(dodaj)})
                  </tspan>
                )}
              </text>
              {longerNow === lane && (tryb === "zbuduj" || pytanie !== "") && (
                <text x={X1} y={LANE_Y[lane] - 11} textAnchor="end" fontSize={15} fontWeight={700} fill={zle ? P.warn : P.accent} fontFamily={FONT}>
                  dłuższy pasek
                </text>
              )}
            </g>
          ) : (
            <g key={lane}>
              <text x={towerX[lane]} y={BASE + 24} textAnchor="middle" fontSize={17} fontWeight={700} fill={C[lane]} fontFamily={FONT}>
                {kto[lane]}
              </text>
              <text x={towerX[lane]} y={BASE + 47} textAnchor="middle" fontSize={18} fontWeight={800} fill={P.text} fontFamily={FONT}>
                {header(lane)}
                {dodaj > 0 ? ` (${liczba(lane === 0 ? a : b)} + ${liczba(dodaj)})` : ""}
              </text>
            </g>
          ),
        )}
      </g>

      {/* różnica: wystający kawałek, brakujący kawałek, klamra */}
      <SvgPart id="roznica" anchor={paski ? [clamp((xa + xb) / 2 + 70, 60, W - 30), yBr + 22] : [W / 2, BASE - ((loV + hiV) / 2) * sw]}>
        {byPart("roznica")}
        {showDiff && paski && (
          <g opacity={deco} pointerEvents="none">
            <path d={`M ${xa} ${yBr} v 8 H ${xb} v -8`} fill="none" stroke={P.accent} strokeWidth={2.2} strokeLinejoin="round" />
            <text
              x={clamp((xa + xb) / 2, X0 + diffLabel.length * 4.9, X1 - diffLabel.length * 4.9)}
              y={yBr + 33}
              textAnchor="middle"
              fontSize={fit(diffLabel, W - 40, 18)}
              fontWeight={800}
              fill={zle ? P.warn : P.accent}
              fontFamily={FONT}
            >
              {diffLabel}
            </text>
          </g>
        )}
        {showDiff && !paski && longer !== -1 && (
          <g opacity={deco} pointerEvents="none">
            {(() => {
              const side = longer === 1 ? 1 : -1;
              const bx = towerX[longer] + side * (bw / 2 + 12);
              const y0 = BASE - loV * sw;
              const y1 = BASE - hiV * sw;
              return (
                <>
                  <path
                    d={`M ${bx} ${y0} h ${side * 8} V ${y1} h ${-side * 8}`}
                    fill="none"
                    stroke={P.accent}
                    strokeWidth={2.2}
                    strokeLinejoin="round"
                  />
                  <text
                    x={bx + side * 16}
                    y={(y0 + y1) / 2 + 6}
                    textAnchor={side === 1 ? "start" : "end"}
                    fontSize={18}
                    fontWeight={800}
                    fill={P.accent}
                    fontFamily={FONT}
                  >
                    {diffLabel}
                  </text>
                </>
              );
            })()}
          </g>
        )}
      </SvgPart>

      {/* miarka: kopie krótszego paska i licznik */}
      <SvgPart id="miarka" anchor={paski ? [X1 - 22, yBr + 22] : [W / 2, TOP + 20]}>
        {byPart("miarka")}
        {nums}
        {miarkaTxt && (
          <text
            x={W / 2}
            y={paski ? yBr + 33 : 66}
            textAnchor="middle"
            fontSize={fit(miarkaTxt, W - 40, 18)}
            fontWeight={700}
            fill={longer === -1 ? P.muted : C[shorter === -1 ? 0 : shorter]}
            fontFamily={FONT}
            opacity={deco}
            pointerEvents="none"
          >
            {miarkaTxt}
          </text>
        )}
        {tryb === "zbuduj" && pokaz >= 1 && !rodzajO && (
          <text
            x={W / 2}
            y={yBr + 33}
            textAnchor="middle"
            fontSize={fit(trueRel, W - 40, 18)}
            fontWeight={800}
            fill={zle ? P.warn : P.accent}
            fontFamily={FONT}
            pointerEvents="none"
          >
            {trueRel}
          </text>
        )}
      </SvgPart>

      {/* uchwyty do przeciągania */}
      {tryb === "porownaj" && ([0, 1] as const).map(handle)}

      {/* pytanie albo zdanie z zadania */}
      <SvgPart id="zdanie" anchor={[W - 30, 30]}>
        {tryb === "porownaj" ? (
          <text
            x={W / 2}
            y={paski ? 38 : 34}
            textAnchor="middle"
            fontSize={title ? 22 : 16}
            fontWeight={title ? 700 : 500}
            fill={title ? P.text : P.dim}
            fontFamily={title ? FONT_DISPLAY : FONT}
          >
            {title || (wieze ? "przeciągnij szczyt wieży i wybierz pytanie" : "przeciągnij koniec paska i wybierz pytanie")}
          </text>
        ) : (
          <text x={W / 2} y={40} textAnchor="middle" fontSize={zdFs} fontFamily={FONT} fill={P.text} fontWeight={600}>
            {odwrocony ? (
              <>
                <tspan fill={C[0]} fontWeight={800}>
                  {kto[0]}
                </tspan>
                {`: ${val(A)} – to ${relTxt} `}
                <tspan fill={slowoCol} fontWeight={800} textDecoration="underline">
                  {slowo}
                </tspan>
                {" niż "}
                <tspan fill={C[1]} fontWeight={800}>
                  {kto[1]}
                </tspan>
              </>
            ) : (
              <>
                <tspan fill={C[1]} fontWeight={800}>
                  {kto[1]}
                </tspan>
                {`: ${relTxt} `}
                <tspan fill={slowoCol} fontWeight={800} textDecoration="underline">
                  {slowo}
                </tspan>
                {" niż "}
                <tspan fill={C[0]} fontWeight={800}>
                  {kto[0]}
                </tspan>
              </>
            )}
          </text>
        )}
      </SvgPart>

      {/* działanie i zdania-wnioski */}
      <SvgPart id="dzialanie" anchor={[W - 30, yEq - 8]}>
        {eq && (
          <text
            x={W / 2}
            y={yEq}
            textAnchor="middle"
            fontSize={fit(eq, W - 70, 26, 0.6)}
            fontWeight={800}
            fill={zle ? P.warn : P.accent}
            fontFamily={FONT}
          >
            {eq}
          </text>
        )}
        {sentence && (
          <text
            x={W / 2}
            y={yEq + (paski ? 34 : 27)}
            textAnchor="middle"
            fontSize={fit(sentence, W - 30, 17)}
            fontWeight={600}
            fill={P.text}
            fontFamily={FONT}
          >
            {sentence}
          </text>
        )}
        {twoLines && (
          <text
            x={W / 2}
            y={yEq + (paski ? 60 : 51)}
            textAnchor="middle"
            fontSize={fit(s2, W - 30, 17)}
            fontWeight={600}
            fill={P.text}
            fontFamily={FONT}
          >
            {s2}
          </text>
        )}
      </SvgPart>
    </SvgStage>
  );
}
