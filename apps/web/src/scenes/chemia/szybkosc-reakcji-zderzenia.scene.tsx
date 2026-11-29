/**
 * Szybkość reakcji: zderzenia drobin, stoper i wykres (SVG).
 *
 * Lewa ramka – „powiększenie”: ruchome drobiny substratu (fiolet) odbijają się od ścianek i od ciała stałego
 * (kreda, tabletka) albo od ziaren katalizatora. Drobiny z limonkową obwódką mają dość energii: ich zderzenie
 * z powierzchnią jest skuteczne (błysk + pęcherzyk gazu, drobina przereagowała, z roztworu dopływa nowa).
 * Pozostałe zderzenia są nieskuteczne (szary pierścień – drobina tylko się odbija). Model jest deterministyczny
 * (`seeded`) – ten sam wariant wygląda przy każdym starcie tak samo.
 * Prawa strona – naczynie jak w pracowni: kolba z rurką i odwróconym cylindrem miarowym w krystalizatorze
 * (gaz wypiera wodę) albo zlewka z tabletką / kredą; stoper. Pod spodem wykres mierzonej wielkości w czasie.
 * Przycisk „Start” (pauza / dalej / od nowa) uruchamia pomiar; przebieg sam się kończy. Ukończone warianty
 * zostają na wykresie jako szare krzywe – można porównać czasy.
 *
 * Liczby – z tabel w lekcjach (zob. `szybkosc-reakcji-zderzenia-wspolne.tsx`); kształt krzywej między pomiarami
 * jest modelem. Czas w animacji jest przyspieszony (ta sama skala dla wszystkich wariantów jednego doświadczenia).
 * Różnice prędkości drobin są w modelu powiększone; drobiny nie zderzają się ze sobą (pokazujemy tylko zderzenia
 * z powierzchnią ciała stałego / katalizatora).
 *
 * Elementy (id → YAML `parts`): "warunki", "drobiny", "energia", "powierzchnia", "katalizator", "zderzenia",
 *   "kolba", "cylinder", "stoper", "wykres", "wynik".
 * Stan (`params` / `controls` / `state`):
 *   doswiadczenie – "pomiar" | "temperatura" | "stezenie" | "rozdrobnienie" | "katalizator" (domyślnie "pomiar")
 *   temperatura   – 10 | 20 | 40 | 60 (°C, doświadczenie „temperatura”, domyślnie 20)
 *   stezenie      – 3 | 6 | 10 (%, doświadczenie „stezenie”, domyślnie 6)
 *   rozdrobnienie – "brylka" | "grudki" | "proszek" (domyślnie "brylka")
 *   katalizator   – "brak" | "mno2" | "ziemniak" (domyślnie "mno2")
 *   wszystkie     – true: na wykresie wszystkie warianty doświadczenia (jak w tabeli lekcji), domyślnie false
 *   przyrosty     – true: w doświadczeniu „pomiar” przyrosty objętości co 10 s zamiast wartości, domyślnie false
 */
import { useEffect, useMemo, useRef } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { napisGuzika } from "../biologia/kosc-laboratorium-wspolne";
import { STYL_GUZIKA } from "../fizyka/rozpad-jadra-wspolne";
import { C, FONT, Guzik, Wzor, Zlewka, clamp, fmt, lerp, usePlay, useStanKroku } from "./svg-wspolne";
import {
  DOSWIADCZENIA,
  DT,
  ODCZYTY,
  R_DROB,
  Z,
  babelY,
  bryly,
  chwilePecherzykow,
  czasDla,
  ileSkutecznych,
  krok,
  nowaSym,
  powierzchnia,
  zostalo,
  type Bryla,
  type DoswId,
  type Doswiadczenie,
  type Sym,
  type Typ,
  type Wariant,
} from "./szybkosc-reakcji-zderzenia-wspolne";

const KOLOR: Record<Typ, { fill: string; stroke: string }> = {
  kreda: { fill: C.osad, stroke: "rgba(255,255,255,0.55)" },
  tabletka: { fill: "#eceaf4", stroke: "rgba(255,255,255,0.7)" },
  mno2: { fill: "#3a3848", stroke: "#8c89a8" },
  ziemniak: { fill: "#d9c27e", stroke: "#a8924f" },
};
const DROBINA = C.violet;

const hash = (s: string) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

/* ───────────────────────── wykres ───────────────────────── */

const G = { x0: 66, x1: 584, y0: 342, y1: 482 } as const;

function sciezka(w: Wariant, t1: number, X: (t: number) => number, Y: (v: number) => number) {
  const n = 60;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const t = (t1 * i) / n;
    d += `${i ? "L" : "M"}${X(t).toFixed(1)},${Y(w.y(t)).toFixed(1)}`;
  }
  return d;
}

function Wykres({ dosw, war, tm, faza, zrobione, wszystkie, przyrosty, t50 }: { dosw: Doswiadczenie; war: Wariant; tm: number; faza: string; zrobione: string[]; wszystkie: boolean; przyrosty: boolean; t50: number }) {
  const X = (t: number) => G.x0 + (clamp(t, 0, dosw.tMax) / dosw.tMax) * (G.x1 - G.x0);
  const Y = (v: number) => G.y1 - (clamp(v, 0, dosw.yMax) / dosw.yMax) * (G.y1 - G.y0);
  const gaz = dosw.wielkosc === "gaz";
  const szare = dosw.warianty.filter((w) => (wszystkie || zrobione.includes(w.id)) && !(w.id === war.id && (faza !== "idle" || zrobione.includes(w.id))));
  const pokazBiezacy = faza !== "idle" || zrobione.includes(war.id);
  const etyk = (w: Wariant, i: number) => {
    const pol = (w.etykieta.length * 21 * 0.56) / 2 + 4; // połowa szacowanej szerokości napisu
    const ex = clamp(X(w.koniec), G.x0 + pol, 596 - pol);
    const ey = gaz ? Y(w.y(w.koniec)) - 10 : G.y1 - 12 - (i % 2) * 22;
    return { ex, ey };
  };
  const ytxt = (v: number) => (dosw.yMax <= 2 ? fmt(v, 0) : String(v));
  return (
    <SvgPart id="wykres" anchor={[G.x1 - 8, G.y0 - 4]}>
      <rect x={G.x0} y={G.y0 - 6} width={G.x1 - G.x0} height={G.y1 - G.y0 + 6} fill="transparent" />
      <Wzor x={8} y={G.y0 - 14} s={dosw.yTytul} size={21} color={C.muted} weight={500} />
      {dosw.yTicks.map((v) => (
        <g key={`y${v}`} pointerEvents="none">
          <line x1={G.x0} y1={Y(v)} x2={G.x1} y2={Y(v)} stroke={C.text} strokeOpacity={v === 0 ? 0.45 : 0.08} />
          <text x={G.x0 - 8} y={Y(v) + 6} textAnchor="end" fontSize={21} fill={C.muted} fontFamily={FONT}>
            {ytxt(v)}
          </text>
        </g>
      ))}
      {dosw.tTicks.map((t, i) => (
        <g key={`t${t}`} pointerEvents="none">
          <line x1={X(t)} y1={G.y0} x2={X(t)} y2={G.y1} stroke={C.text} strokeOpacity={t === 0 ? 0.45 : 0.06} />
          <text x={X(t)} y={G.y1 + 22} textAnchor={i === dosw.tTicks.length - 1 ? "end" : "middle"} fontSize={21} fill={C.muted} fontFamily={FONT}>
            {i === dosw.tTicks.length - 1 ? `${t} s` : t}
          </text>
        </g>
      ))}
      {gaz && (
        <g pointerEvents="none">
          <line x1={G.x0} y1={Y(50)} x2={G.x1} y2={Y(50)} stroke={C.light} strokeOpacity={0.6} strokeDasharray="6 6" strokeWidth={1.4} />
          {!dosw.yTicks.includes(50) && (
            <text x={G.x0 - 8} y={Y(50) + 6} textAnchor="end" fontSize={21} fill={C.light} fontFamily={FONT}>
              50
            </text>
          )}
        </g>
      )}

      {/* ukończone warianty (albo wszystkie z tabeli) – szare */}
      {szare.map((w) => {
        const { ex, ey } = etyk(w, dosw.warianty.indexOf(w));
        return (
          <g key={w.id} pointerEvents="none">
            <path d={sciezka(w, w.koniec, X, Y)} fill="none" stroke={C.muted} strokeOpacity={0.7} strokeWidth={2} />
            <circle cx={X(w.koniec)} cy={Y(w.y(w.koniec))} r={3.5} fill={C.muted} />
            {dosw.id !== "pomiar" && (
              <text x={ex} y={ey} textAnchor="middle" fontSize={21} fill={C.muted} fontFamily={FONT} stroke={C.ink} strokeWidth={4} paintOrder="stroke">
                {w.etykieta}
              </text>
            )}
          </g>
        );
      })}

      {/* bieżący pomiar */}
      {pokazBiezacy && tm > 0 && (
        <g pointerEvents="none">
          <path d={sciezka(war, tm, X, Y)} fill="none" stroke={C.accent} strokeWidth={3} strokeLinejoin="round" />
          <circle cx={X(tm)} cy={Y(war.y(tm))} r={5} fill={C.accent} />
          {dosw.id !== "pomiar" && faza === "done" && (
            <text x={etyk(war, dosw.warianty.indexOf(war)).ex} y={etyk(war, dosw.warianty.indexOf(war)).ey} textAnchor="middle" fontSize={21} fontWeight={700} fill={C.accent} fontFamily={FONT} stroke={C.ink} strokeWidth={4} paintOrder="stroke">
              {war.etykieta}
            </text>
          )}
        </g>
      )}

      {/* doświadczenie „pomiar”: odczyty co 10 s i chwila zebrania 50 cm³ */}
      {dosw.id === "pomiar" && (
        <g pointerEvents="none">
          {ODCZYTY.slice(1).map(([t, v], i) => {
            if (tm < t - 1e-6 && !wszystkie) return null;
            const prev = ODCZYTY[i]![1];
            const d = v - prev;
            return (
              <g key={t}>
                {przyrosty && d > 0 && <line x1={X(t)} y1={Y(prev)} x2={X(t)} y2={Y(v)} stroke={C.light} strokeWidth={3} />}
                <circle cx={X(t)} cy={Y(v)} r={5} fill={C.ink} stroke={C.light} strokeWidth={2.2} />
                <text
                  x={przyrosty ? X(t) + 8 : X(t)}
                  y={przyrosty ? Y((v + prev) / 2) + 7 : Y(v) - 12}
                  textAnchor={przyrosty ? "start" : "middle"}
                  fontSize={21}
                  fontWeight={600}
                  fill={C.light}
                  fontFamily={FONT}
                  stroke={C.ink}
                  strokeWidth={4}
                  paintOrder="stroke"
                >
                  {przyrosty ? (d > 0 ? `+${d}` : "0") : v}
                </text>
              </g>
            );
          })}
          {(tm >= t50 || wszystkie) && (
            <g>
              <line x1={X(t50)} y1={Y(50)} x2={X(t50)} y2={G.y1} stroke={C.accent} strokeWidth={1.6} strokeDasharray="4 5" />
              <text x={X(t50) + 6} y={G.y1 - 8} fontSize={21} fontWeight={700} fill={C.accent} fontFamily={FONT} stroke={C.ink} strokeWidth={4} paintOrder="stroke">
                {`ok. ${Math.round(t50)} s`}
              </text>
            </g>
          )}
        </g>
      )}
    </SvgPart>
  );
}

/* ───────────────────────── naczynia ───────────────────────── */

/** Kostka w rzucie ukośnym: przód, wierzch i bok; (x, y) – środek dolnej krawędzi przodu. */
function Kostka({ x, y, a }: { x: number; y: number; a: number }) {
  if (a < 0.8) return null;
  const g = a * 0.32;
  const L = x - a / 2;
  const P = x + a / 2;
  return (
    <g>
      <path d={`M${L},${y - a} L${L + g},${y - a - g} L${P + g},${y - a - g} L${P},${y - a} Z`} fill="#ece7d8" stroke="rgba(0,0,0,0.25)" strokeWidth={0.8} />
      <path d={`M${P},${y - a} L${P + g},${y - a - g} L${P + g},${y - g} L${P},${y} Z`} fill="#b9b3a2" stroke="rgba(0,0,0,0.25)" strokeWidth={0.8} />
      <rect x={L} y={y - a} width={a} height={a} fill={C.osad} stroke="rgba(0,0,0,0.25)" strokeWidth={0.8} />
    </g>
  );
}

const KUPKA = (() => {
  const rnd = seeded(91);
  return Array.from({ length: 64 }, () => {
    const u = rnd() * 2 - 1;
    return { dx: u * 46, dy: rnd() * 13 * (1 - u * u) };
  });
})();

interface Babelek {
  x: number;
  y: number;
}

/** Kolba z rurką, krystalizator i odwrócony cylinder miarowy; gaz wypiera wodę z cylindra. */
function ZestawGazowy({ dosw, war, tm, V, f, bable, bableCyl }: { dosw: Doswiadczenie; war: Wariant; tm: number; V: number; f: number; bable: Babelek[]; bableCyl: Babelek[] }) {
  const lvl = 226;
  const xL = (y: number) => 348 - ((y - 160) * 34) / 144;
  const xR = (y: number) => 368 + ((y - 160) * 34) / 144;
  const px = 150 / 60;
  const yg = 88 + clamp(V, 0, 60) * px;
  const s = Math.cbrt(f);
  return (
    <>
      <SvgPart id="kolba" anchor={[318, 186]}>
        <path d={`M${xL(lvl)},${lvl} L314,304 Q314,312 322,312 L394,312 Q402,312 402,304 L${xR(lvl)},${lvl} Z`} fill={C.woda} />
        <line x1={xL(lvl)} y1={lvl} x2={xR(lvl)} y2={lvl} stroke={C.wodaBrzeg} strokeWidth={2} />
        {war.id === "mno2" && (
          <g>
            <ellipse cx={358} cy={309} rx={24} ry={4.5} fill={KOLOR.mno2.fill} stroke={KOLOR.mno2.stroke} strokeWidth={1} />
          </g>
        )}
        {war.id === "ziemniak" && <rect x={342} y={296} width={32} height={14} rx={4} fill={KOLOR.ziemniak.fill} stroke={KOLOR.ziemniak.stroke} />}
        {dosw.id !== "katalizator" && s > 0.03 && <rect x={358 - 17 * s} y={310 - 20 * s} width={34 * s} height={20 * s} rx={4 * s} fill={C.osad} stroke="rgba(0,0,0,0.3)" />}
        {bable.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={3.2} fill="none" stroke={C.text} strokeOpacity={0.75} strokeWidth={1.3} />
        ))}
        <path d="M348,104 L348,160 L314,304 Q314,312 322,312 L394,312 Q402,312 402,304 L368,160 L368,104" fill="none" stroke={C.szklo} strokeWidth={2.2} strokeLinejoin="round" />
        <rect x={343} y={98} width={30} height={12} rx={3} fill="#57526a" />
      </SvgPart>
      <SvgPart id="cylinder" anchor={[566, 96]}>
        {/* rurka odprowadzająca */}
        <path d="M358,98 L358,90 L476,90 L476,300 L514,300 L514,294" fill="none" stroke={C.szklo} strokeWidth={3} strokeLinejoin="round" />
        {/* krystalizator z wodą */}
        <rect x={447} y={262} width={144} height={49} fill={C.woda} />
        <line x1={447} y1={262} x2={591} y2={262} stroke={C.wodaBrzeg} strokeWidth={1.6} />
        <path d="M446,248 L446,306 Q446,312 452,312 L586,312 Q592,312 592,306 L592,248" fill="none" stroke={C.szklo} strokeWidth={2.2} />
        {/* cylinder: woda, nad nią zebrany gaz */}
        <rect x={495} y={86} width={42} height={206} fill={C.woda} />
        <rect x={495} y={86} width={42} height={yg - 86} fill="rgba(240,240,255,0.09)" />
        <line x1={495} y1={yg} x2={537} y2={yg} stroke={C.wodaBrzeg} strokeWidth={2} />
        {bableCyl.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={3} fill="none" stroke={C.text} strokeOpacity={0.75} strokeWidth={1.3} />
        ))}
        {V >= 14 && dosw.gaz && <Wzor x={516} y={(86 + yg) / 2 + 7} s={dosw.gaz} size={19} anchor="middle" color={C.text} />}
        <path d="M494,294 L494,96 Q494,84 506,84 L526,84 Q538,84 538,96 L538,294" fill="none" stroke={C.szklo} strokeWidth={2.2} />
        {[0, 10, 20, 30, 40, 50, 60].map((v) => (
          <line key={v} x1={v % 20 === 0 || v === 50 ? 526 : 531} y1={88 + v * px} x2={538} y2={88 + v * px} stroke={v === 50 ? C.light : C.szklo} strokeWidth={v === 50 ? 2 : 1.2} />
        ))}
        {[0, 20, 40, 50, 60].map((v) => (
          <text key={v} x={545} y={88 + v * px + 7} fontSize={20} fill={v === 50 ? C.light : C.muted} fontWeight={v === 50 ? 700 : 400} fontFamily={FONT}>
            {v}
          </text>
        ))}
        <text x={591} y={280} textAnchor="end" fontSize={20} fill={C.muted} fontFamily={FONT}>
          cm³
        </text>
      </SvgPart>
      <Stoper x={420} y={146} tm={tm} />
    </>
  );
}

/** Zlewka z tabletką albo kredą (doświadczenia, w których mierzymy czas zaniku ciała stałego). */
function Zlewkowy({ dosw, war, tm, f, bable }: { dosw: Doswiadczenie; war: Wariant; tm: number; f: number; bable: Babelek[] }) {
  const s = Math.cbrt(f);
  const cx = 405;
  const dno = 305;
  return (
    <>
      <SvgPart id="kolba" anchor={[346, 134]}>
        <Zlewka x={330} y={118} w={150} h={190} poziom={0.72} />
        {dosw.id === "temperatura" && s > 0.03 && <rect x={cx - 35 * s} y={dno - 16 * s} width={70 * s} height={16 * s} rx={5 * s} fill={KOLOR.tabletka.fill} stroke="rgba(0,0,0,0.25)" />}
        {dosw.id === "rozdrobnienie" && war.id === "brylka" && <Kostka x={cx - 6} y={dno} a={44 * s} />}
        {dosw.id === "rozdrobnienie" &&
          war.id === "grudki" &&
          [
            [358, 298],
            [386, 298],
            [414, 298],
            [442, 298],
            [366, 305],
            [394, 305],
            [422, 305],
            [450, 305],
          ].map(([x, y], i) => <Kostka key={i} x={x!} y={y!} a={22 * s} />)}
        {dosw.id === "rozdrobnienie" &&
          war.id === "proszek" &&
          s > 0.03 &&
          KUPKA.map((k, i) => <circle key={i} cx={cx + k.dx} cy={dno - 2 - k.dy} r={2.4 * s} fill={C.osad} />)}
        {bable.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={3.2} fill="none" stroke={C.text} strokeOpacity={0.75} strokeWidth={1.3} />
        ))}
      </SvgPart>
      <Stoper x={540} y={146} tm={tm} />
    </>
  );
}

function Stoper({ x, y, tm }: { x: number; y: number; tm: number }) {
  const kat = ((tm % 60) / 60) * Math.PI * 2;
  const r = 24;
  return (
    <SvgPart id="stoper" anchor={[x + 30, y - 26]}>
      <rect x={x - 5} y={y - r - 8} width={10} height={7} rx={2} fill={C.muted} />
      <circle cx={x} cy={y} r={r} fill={C.ink} stroke={C.text} strokeWidth={2} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={x + Math.sin(a) * (r - 6)} y1={y - Math.cos(a) * (r - 6)} x2={x + Math.sin(a) * (r - 2)} y2={y - Math.cos(a) * (r - 2)} stroke={C.muted} strokeWidth={1.3} />;
      })}
      <line x1={x} y1={y} x2={x + Math.sin(kat) * (r - 5)} y2={y - Math.cos(kat) * (r - 5)} stroke={C.accent} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={2.6} fill={C.accent} />
      <text x={x} y={y + r + 25} textAnchor="middle" fontSize={23} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {`${Math.floor(tm + 1e-6)} s`}
      </text>
    </SvgPart>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function SzybkoscReakcjiZderzenia() {
  const scene = useScene();
  const ruch = scene.motion !== 0;
  const dId = String(useSceneValue("doswiadczenie", "pomiar")) as DoswId;
  const dosw = DOSWIADCZENIA[dId] ?? DOSWIADCZENIA.pomiar;
  const vTemp = useSceneValue<unknown>("temperatura", 20);
  const vStez = useSceneValue<unknown>("stezenie", 6);
  const vRozdr = useSceneValue<unknown>("rozdrobnienie", "brylka");
  const vKat = useSceneValue<unknown>("katalizator", "mno2");
  const wszystkie = useSceneValue<unknown>("wszystkie", false) === true;
  const przyrosty = useSceneValue<unknown>("przyrosty", false) === true;
  const wybor = dosw.id === "temperatura" ? vTemp : dosw.id === "stezenie" ? vStez : dosw.id === "rozdrobnienie" ? vRozdr : dosw.id === "katalizator" ? vKat : "kreda";
  const war = dosw.warianty.find((w) => w.id === String(wybor)) ?? dosw.warianty[0]!;

  const D = war.koniec / dosw.k; // czas animacji (s)
  const play = usePlay(`${dosw.id}|${war.id}`, D, ruch);
  const tau = play.t;
  const tm = Math.min(war.koniec, tau * dosw.k); // czas modelu = wskazanie stopera
  const yNow = war.y(tm);
  const f = zostalo(dosw, yNow);
  const t50 = useMemo(() => (dosw.id === "pomiar" ? czasDla(war.y, 50, war.koniec) : 0), [dosw, war]);

  // ukończone warianty – zostają na wykresie (do zmiany doświadczenia); przebieg nie zeruje się przy zmianie kroku
  const [zrobione, setZrobione] = useStanKroku<string[]>(dosw.id, () => []);
  useEffect(() => {
    if (play.faza === "done" && !zrobione.includes(war.id)) setZrobione([...zrobione, war.id]);
  }, [play.faza, war.id]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── model drobinowy: kroki po 1/60 s od zera do bieżącej chwili (powtarzalnie) ── */
  const symRef = useRef<Sym | null>(null);
  const symKlucz = `${dosw.id}|${war.id}`;
  let sym = symRef.current;
  if (!sym || sym.klucz !== symKlucz || tau < sym.tau - 1e-6) {
    sym = nowaSym(symKlucz, war, bryly(dosw, war, 1), hash(symKlucz));
    symRef.current = sym;
  }
  while (sym.tau + DT <= tau + 1e-9) {
    const tS = Math.min(war.koniec, sym.tau * dosw.k);
    const yS = war.y(tS);
    const aktywna = tS < war.koniec - 1e-6 && (dosw.id !== "pomiar" || tS < 50);
    krok(sym, bryly(dosw, war, zostalo(dosw, yS)), aktywna, ileSkutecznych(dosw, yS));
  }
  const teraz: Bryla[] = bryly(dosw, war, f);
  const katalizator = dosw.id === "katalizator";

  /* ── pęcherzyki w naczyniu (z przebiegu: co 1,5 cm³ gazu albo co 1/30 ciała stałego) ── */
  const chwile = useMemo(() => chwilePecherzykow(dosw, war), [dosw, war]);
  const gazowy = dosw.wielkosc === "gaz";
  const bable: Babelek[] = [];
  const bableCyl: Babelek[] = [];
  const rb = seeded(hash(symKlucz) + 5);
  const losX = chwile.map(() => rb() - 0.5);
  chwile.forEach((tj, j) => {
    const wiek = (tm - tj) / dosw.k; // sekundy animacji od wypuszczenia
    if (wiek < 0) return;
    if (gazowy) {
      if (wiek <= 0.9) bable.push({ x: 358 + losX[j]! * 26, y: lerp(302, 232, wiek / 0.9) });
      const w2 = wiek - 0.3;
      const yg = 88 + clamp(yNow, 0, 60) * (150 / 60);
      if (w2 >= 0 && w2 <= 0.35) bableCyl.push({ x: 516 + losX[j]! * 12, y: lerp(290, yg + 5, w2 / 0.35) });
    } else if (wiek <= 0.9) {
      const szer = dosw.id === "temperatura" ? 60 : 80;
      bable.push({ x: 405 + losX[j]! * szer, y: lerp(296, 188, wiek / 0.9) });
    }
  });

  /* ── napisy ── */
  const fmtY = (v: number) =>
    dosw.wielkosc === "gaz" ? (v <= 0 ? "V = 0 cm³" : v < 1 ? "V < 1 cm³" : `V = ${Math.round(v)} cm³`) : dosw.wielkosc === "tabletka" ? `zostało ${Math.round(v)}% tabletki` : `zostało ${fmt(v, 1)} g kredy`;
  let linia1 = "Stoper na zero";
  let linia2 = "Naciśnij start.";
  if (play.faza === "run" || play.faza === "pause") {
    linia1 = fmtY(yNow);
    linia2 = play.faza === "pause" ? "Pauza." : dosw.id === "pomiar" ? (tm >= t50 ? `50 cm³ po ok. ${Math.round(t50)} s` : "Odczyt co 10 s – patrz na wykres.") : "Pomiar trwa…";
  } else if (play.faza === "done") {
    if (dosw.id === "pomiar") {
      linia1 = `50 cm³ po ok. ${Math.round(t50)} s`;
      linia2 = "Od 50 s gaz nie przybywa: koniec.";
    } else {
      linia1 = war.wynik;
      linia2 = katalizator ? (war.id === "brak" ? "Za wysoki próg energii." : war.id === "mno2" ? "MnO2 po reakcji: bez zmian." : "Katalaza w ziemniaku: bez zmian.") : "Krótszy czas = szybsza reakcja.";
    }
  }

  /* ── znaczek w powiększeniu ── */
  const znaczek =
    dosw.id === "temperatura"
      ? `dość energii: ${war.en} z ${war.n}`
      : dosw.id === "stezenie"
        ? `drobin kwasu: ${war.n}`
        : dosw.id === "rozdrobnienie"
          ? `powierzchnia: ×${powierzchnia(war)}`
          : katalizator
            ? war.id === "brak"
              ? "próg energii: wysoki"
              : "próg energii: niski"
            : "";

  const lupa = gazowy ? { x: 358, y: 296, r: 22 } : { x: 405, y: 290, r: 28 };
  const opis = `${dosw.reakcja}; wariant: ${war.etykieta}; stoper ${Math.floor(tm)} s; ${fmtY(yNow)}.`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      <style>{STYL_GUZIKA}</style>

      {/* reakcja i stałe warunki */}
      <SvgPart id="warunki" anchor={[582, 22]}>
        <rect x={8} y={6} width={584} height={60} fill="transparent" />
        <Wzor x={300} y={30} s={dosw.reakcja} size={23} anchor="middle" />
        <Wzor x={300} y={59} s={dosw.warunki} size={22} color={C.muted} weight={500} anchor="middle" />
      </SvgPart>

      {/* powiększenie: drobiny */}
      <rect x={8} y={72} width={284} height={240} rx={14} fill={C.panel} stroke={C.line} />
      <rect x={Z.x0} y={Z.y0} width={Z.x1 - Z.x0} height={Z.y1 - Z.y0} rx={6} fill={C.woda} />
      {znaczek && (
        <text x={Z.x1 - 6} y={Z.y0 + 24} textAnchor="end" fontSize={22} fontWeight={650} fill={C.accent} fontFamily={FONT} stroke={C.ink} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
          {znaczek}
        </text>
      )}

      <SvgPart id={katalizator ? "katalizator" : "powierzchnia"} anchor={[Z.x1 - 18, Z.y1 - 52]}>
        {teraz.map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx={b.typ === "tabletka" ? 6 : b.typ === "ziemniak" ? 7 : Math.min(3, b.w / 4)}
            fill={KOLOR[b.typ].fill}
            stroke={dosw.id === "rozdrobnienie" ? C.accent : KOLOR[b.typ].stroke}
            strokeOpacity={dosw.id === "rozdrobnienie" ? 0.8 : 1}
            strokeWidth={dosw.id === "rozdrobnienie" ? 1.6 : 1.2}
          />
        ))}
        {teraz.length === 0 && <rect x={Z.x0} y={Z.y1 - 30} width={Z.x1 - Z.x0} height={30} fill="transparent" />}
      </SvgPart>

      <SvgPart id="zderzenia" anchor={[Z.x0 + 22, Z.y1 - 58]}>
        {sym.slady.map((s, i) => {
          const wiek = sym.tau - s.t;
          if (s.ok) return <circle key={i} cx={s.x} cy={s.y} r={6 + 26 * (wiek / 0.5)} fill="none" stroke={C.accent} strokeWidth={2.4} opacity={Math.max(0, 1 - wiek / 0.5)} />;
          if (wiek > 0.3) return null;
          return <circle key={i} cx={s.x} cy={s.y} r={5 + 9 * (wiek / 0.3)} fill="none" stroke={C.muted} strokeWidth={1.4} opacity={0.7 * (1 - wiek / 0.3)} />;
        })}
        {sym.bable.map((b, i) => (
          <circle key={`b${i}`} cx={b.x} cy={babelY(b, sym.tau)} r={4.5} fill="none" stroke={C.text} strokeOpacity={0.8} strokeWidth={1.4} />
        ))}
      </SvgPart>

      <SvgPart id="drobiny" anchor={[28, 128]}>
        <circle cx={24} cy={89} r={R_DROB} fill={DROBINA} />
        <Wzor x={36} y={97} s={dosw.drobina} size={22} color={C.text} weight={500} />
        {sym.d.map((p, i) => (p.ukryta > 0 ? null : <circle key={i} cx={p.x} cy={p.y} r={R_DROB} fill={DROBINA} />))}
      </SvgPart>

      <SvgPart id="energia" anchor={[278, 84]}>
        <circle cx={140} cy={89} r={R_DROB} fill={DROBINA} />
        <circle cx={140} cy={89} r={R_DROB + 3.5} fill="none" stroke={C.accent} strokeWidth={2.2} />
        <text x={152} y={97} fontSize={22} fill={C.text} fontFamily={FONT}>
          dość energii
        </text>
        {sym.d.map((p, i) => (p.ukryta > 0 || !p.en ? null : <circle key={i} cx={p.x} cy={p.y} r={R_DROB + 3.5} fill="none" stroke={C.accent} strokeWidth={2.2} />))}
      </SvgPart>

      {/* lupa: skąd pochodzi powiększenie */}
      <g pointerEvents="none" opacity={0.6}>
        <circle cx={lupa.x} cy={lupa.y} r={lupa.r} fill="none" stroke={C.muted} strokeWidth={1.3} strokeDasharray="4 4" />
        <line x1={292} y1={250} x2={lupa.x - lupa.r * 0.8} y2={lupa.y - lupa.r * 0.6} stroke={C.muted} strokeWidth={1.1} strokeDasharray="4 5" />
        <line x1={292} y1={312} x2={lupa.x - lupa.r * 0.8} y2={lupa.y + lupa.r * 0.6} stroke={C.muted} strokeWidth={1.1} strokeDasharray="4 5" />
      </g>

      {/* naczynie */}
      {gazowy ? <ZestawGazowy dosw={dosw} war={war} tm={tm} V={yNow} f={f} bable={bable} bableCyl={bableCyl} /> : <Zlewkowy dosw={dosw} war={war} tm={tm} f={f} bable={bable} />}

      <Wykres dosw={dosw} war={war} tm={tm} faza={play.faza} zrobione={zrobione} wszystkie={wszystkie} przyrosty={przyrosty} t50={t50} />

      {/* start / pauza + wynik */}
      <Guzik x={8} y={524} w={176} h={62} label={napisGuzika(play.faza, "Start", "Od nowa")} opis={napisGuzika(play.faza, "Start pomiaru", "Pomiar od nowa")} onClick={play.toggle} fs={24} />
      <SvgPart id="wynik" anchor={[580, 534]}>
        <rect x={196} y={522} width={396} height={66} fill="transparent" />
        <Wzor x={200} y={550} s={linia1} size={23} color={play.faza === "done" ? C.accent : C.text} weight={650} />
        <Wzor x={200} y={581} s={linia2} size={21} color={C.muted} weight={500} />
      </SvgPart>
    </SvgStage>
  );
}
