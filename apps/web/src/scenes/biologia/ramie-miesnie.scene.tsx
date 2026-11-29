/**
 * Ramię, mięśnie i stawy (2D, SVG) – dwa widoki jednej sceny (`widok`):
 *
 * 1. "ramie" – ramię z boku (przód w prawo): łopatka, kość ramienna, kości przedramienia, staw łokciowy (zawiasowy),
 *    mięsień dwugłowy (biceps, z przodu) i trójgłowy (triceps, z tyłu) przyczepione ścięgnami. Suwak `kat` zgina
 *    łokieć; przycisk „Zegnij rękę” / „Wyprostuj rękę” robi to płynnie. Kurczy się zawsze ten mięsień, który
 *    ciągnie przedramię w stronę ruchu (zginanie – biceps, prostowanie – triceps), drugi się rozluźnia. Mięsień
 *    krótszy jest grubszy (ta sama objętość), strzałka przy ścięgnie pokazuje, że mięsień tylko ciągnie.
 *    Przy `cieplo` panel energii skurczu: ok. 25–30% na ruch, ok. 70–75% na ciepło (liczby z lekcji); każdy ruch
 *    i przycisk „Dreszcze” (drobne, mimowolne skurcze bez przesuwania ręki) ogrzewa mięśnie – zabarwienie mięśni
 *    i falki nad nimi są umowne, nie pokazują temperatury w stopniach.
 * 2. "stawy" – budowa stawu w przekroju (główka, panewka, chrząstka stawowa, torebka stawowa, jama stawowa z mazią,
 *    więzadła) i porównanie ruchu: staw zawiasowy (łokieć, kolano) – w jednej płaszczyźnie, staw kulisty
 *    (bark, biodro) – we wszystkie strony. Przycisk „Poruszaj stawami” uruchamia jeden przebieg ruchu.
 *
 * Elementy (id → YAML `parts`):
 *   ramie: "biceps", "triceps", "sciegna", "kosc-ramienna", "przedramie", "staw-lokciowy", "lopatka", "energia"
 *   stawy: "glowka", "panewka", "chrzastka-stawowa", "torebka-stawowa", "jama-stawowa", "wiezadla",
 *          "staw-zawiasowy", "staw-kulisty"
 * Stan (`controls` / `state` / `params`):
 *   widok       ("ramie") – "ramie" | "stawy",
 *   kat         (0)       – zgięcie łokcia w stopniach (0 = ręka wyprostowana, 140 = mocno zgięta),
 *   ruch        ("")      – ustawia krok: "zginanie" | "prostowanie" | "" (który mięsień właśnie się kurczy),
 *   kubek       (false)   – kubek w dłoni,
 *   cieplo      (false)   – panel energii, zabarwienie ciepła, przycisk „Dreszcze”,
 *   rozgrzanie  (0)       – ile ciepła już wytworzyły mięśnie na starcie kroku (0–1, umownie),
 *   zgiecie     (30)      – widok "stawy": zgięcie w stawie zawiasowym (0–140°), gdy nic się nie porusza,
 *   kierunek    (130)     – widok "stawy": kierunek kości w stawie kulistym (0–360°, obrót wokół osi stożka).
 */
import { useEffect, useRef, useState } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp, mix } from "./svg-wspolne";
import { FS, Guzik, K, Napis, VB_H, VB_W, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";

const VB = `0 0 ${VB_W} ${VB_H}`;
type Pt = [number, number];
const add = (a: Pt, b: Pt, k = 1): Pt => [a[0] + b[0] * k, a[1] + b[1] * k];
const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const len = (a: Pt) => Math.hypot(a[0], a[1]);
const deg = Math.PI / 180;

export default function RamieMiesnie() {
  const widok = String(useSceneValue("widok", "ramie"));
  return widok === "stawy" ? <Stawy /> : <Ramie />;
}

/* ═══════════════════════════ 1. ramię ═══════════════════════════ */

const S: Pt = [272, 96]; // staw barkowy
const E: Pt = [272, 322]; // staw łokciowy (oś zawiasu)
const FORE = 186; // przedramię do nadgarstka
const KMAX = 140;

/** brzusiec mięśnia między ścięgnami: wrzecionowaty kształt wybrzuszony w stronę `side` */
function spindle(A: Pt, Bp: Pt, tA: number, tB: number, hf: number, hb: number, side: 1 | -1) {
  const d = sub(Bp, A);
  const L = len(d);
  const u: Pt = [d[0] / L, d[1] / L];
  let pn: Pt = [-u[1], u[0]];
  if (pn[0] * side < 0) pn = [-pn[0], -pn[1]];
  const a = add(A, u, tA);
  const b = add(Bp, u, -tB);
  const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const cf = add(m, pn, 2 * hf);
  const cb = add(m, pn, -2 * hb);
  const path = `M${a[0].toFixed(1)},${a[1].toFixed(1)} Q${cf[0].toFixed(1)},${cf[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)} Q${cb[0].toFixed(1)},${cb[1].toFixed(1)} ${a[0].toFixed(1)},${a[1].toFixed(1)} Z`;
  // włókna: łuki od ścięgna do ścięgna, rozłożone w grubości brzuśca
  const fib = [0.25, 0.5, 0.75].map((k) => {
    const c = add(m, pn, 2 * lerp(-hb, hf, k) * 0.9);
    return `M${a[0].toFixed(1)},${a[1].toFixed(1)} Q${c[0].toFixed(1)},${c[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}`;
  });
  return { path, a, b, belly: len(sub(b, a)), mid: add(m, pn, hf * 0.6), u, fib: fib.join(" ") };
}
const fibers = (sp: { fib: string }) => sp.fib;

function Arrow({ from, to, color }: { from: Pt; to: Pt; color: string }) {
  const d = sub(to, from);
  const L = len(d);
  if (L < 4) return null;
  const u: Pt = [d[0] / L, d[1] / L];
  const h = 11;
  return (
    <g pointerEvents="none">
      <line x1={from[0]} y1={from[1]} x2={to[0] - u[0] * h * 0.6} y2={to[1] - u[1] * h * 0.6} stroke={color} strokeWidth={4} strokeLinecap="round" />
      <path d={`M${to[0]},${to[1]} L${to[0] - u[0] * h - u[1] * h * 0.6},${to[1] - u[1] * h + u[0] * h * 0.6} L${to[0] - u[0] * h + u[1] * h * 0.6},${to[1] - u[1] * h - u[0] * h * 0.6} Z`} fill={color} />
    </g>
  );
}

type Kier = "zginanie" | "prostowanie" | "";

function Ramie() {
  const scene = useScene();
  const kat = clamp(Number(useSceneValue<number>("kat", 0)), 0, KMAX);
  const ruchParam = String(useSceneValue("ruch", "")) as Kier;
  const kubek = !!useSceneValue("kubek", false);
  const cieplo = !!useSceneValue("cieplo", false);
  const rozgrzanie = clamp(Number(useSceneValue<number>("rozgrzanie", 0)), 0, 1);
  const anim = scene.motion > 0;
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;

  /* ───── stan lokalny: kierunek ruchu, ciepło, ostatnia czynność ───── */
  const [kier, setKier] = useState<Kier>(ruchParam);
  const [heat, setHeat] = useState(0);
  const [ostatnio, setOstatnio] = useState<"ruch" | "dreszcze">("ruch");
  const [stepSeen, setStepSeen] = useState(scene.step);
  // kąt po zakończonym ruchu przyciskiem – do chwili, gdy suwak go „dogoni” (bez klatki ze starym kątem)
  const [pending, setPending] = useState<number | null>(null);
  if (stepSeen !== scene.step) {
    setStepSeen(scene.step);
    setKier(ruchParam);
    setHeat(0);
    setOstatnio("ruch");
    setPending(null);
  }

  // ruch przyciskiem: od `from` do `to`
  const [mv, setMv] = useState({ id: 0, from: 0, to: 0 });
  const DUR_FULL = 1.6;
  const dur = Math.max(0.4, (Math.abs(mv.to - mv.from) / KMAX) * DUR_FULL);
  const play = usePlay(`m${mv.id}|${scene.step}`, dur, anim);
  const moving = mv.id > 0 && (play.faza === "run" || play.faza === "pause");
  // dreszcze
  const [dr, setDr] = useState(0);
  const SHIVER = 4;
  const shiver = usePlay(`d${dr}|${scene.step}`, SHIVER, anim);
  const shivering = dr > 0 && (shiver.faza === "run" || shiver.faza === "pause");

  // koniec ruchu przyciskiem: suwak przechodzi na nowy kąt, mięśnie oddają ciepło
  const skipKat = useRef(false);
  const mvRef = useRef(mv);
  mvRef.current = mv;
  useEffect(() => {
    if (play.faza !== "done" || mvRef.current.id === 0) return;
    const { from, to } = mvRef.current;
    setHeat((h) => clamp(h + Math.abs(to - from) / 560, 0, 1));
    skipKat.current = true;
    setPending(to);
    setValue.current("kat", to);
  }, [play.faza]);
  useEffect(() => {
    if (shiver.faza === "done" && dr > 0) setHeat((h) => clamp(h + 0.3, 0, 1));
  }, [shiver.faza, dr]);

  // przesunięcie suwaka przez ucznia: kierunek ruchu i ciepło (zmiany z kroku przewodnika pomijamy)
  const prevKat = useRef(kat);
  const prevStep = useRef(scene.step);
  useEffect(() => {
    const d = kat - prevKat.current;
    prevKat.current = kat;
    if (Math.abs(d) >= 0.01) setPending(null);
    const stepChanged = prevStep.current !== scene.step;
    prevStep.current = scene.step;
    if (skipKat.current) {
      skipKat.current = false;
      return;
    }
    if (stepChanged || Math.abs(d) < 0.5) return;
    setKier(d > 0 ? "zginanie" : "prostowanie");
    setOstatnio("ruch");
    setHeat((h) => clamp(h + Math.abs(d) / 560, 0, 1));
  }, [kat, scene.step]);

  const startMove = () => {
    if (moving) {
      play.toggle();
      return;
    }
    const to = kat < KMAX / 2 ? KMAX : 0;
    setKier(to > kat ? "zginanie" : "prostowanie");
    setOstatnio("ruch");
    setPending(null);
    setMv((m) => ({ id: m.id + 1, from: kat, to }));
  };
  // nowy ruch rusza sam po ustawieniu `mv` (klucz odtwarzacza się zmienił → faza „idle”)
  const startedFor = useRef(0);
  useEffect(() => {
    if (mv.id > 0 && startedFor.current !== mv.id && play.faza === "idle") {
      startedFor.current = mv.id;
      play.toggle();
    }
  }, [mv.id, play.faza]); // eslint-disable-line react-hooks/exhaustive-deps
  const startShiver = () => {
    if (shivering) {
      shiver.toggle();
      return;
    }
    setOstatnio("dreszcze");
    setDr((d) => d + 1);
  };
  const shStarted = useRef(0);
  useEffect(() => {
    if (dr > 0 && shStarted.current !== dr && shiver.faza === "idle") {
      shStarted.current = dr;
      shiver.toggle();
    }
  }, [dr, shiver.faza]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ───── geometria ───── */
  const shT = shiver.t;
  const jitter = shivering && shiver.faza === "run" ? Math.sin(shT * 2 * Math.PI * 7) : 0;
  const a = (moving ? lerp(mv.from, mv.to, smooth(play.t / dur)) : (pending ?? kat)) + jitter * 1.2;
  const phi = a * deg;
  const dirF: Pt = [Math.sin(phi), Math.cos(phi)];
  const nF: Pt = [Math.cos(phi), -Math.sin(phi)]; // przód przedramienia
  const W = add(E, dirF, FORE);
  const olecranon = add(add(E, dirF, -24), nF, -8);

  const bicA: Pt = [S[0] + 16, S[1] - 18];
  const bicB = add(add(E, dirF, 36), nF, 12);
  const triA: Pt = [S[0] - 20, S[1] + 14];
  const triB = olecranon;
  const L0b = 280 - 78; // długość brzuśca przy wyprostowanej ręce
  const L0t = 192 - 64;
  const bicActive = kier === "zginanie";
  const triActive = kier === "prostowanie";
  const pulseB = shivering ? 0.12 * (jitter > 0 ? 1 : 0) : 0;
  const pulseT = shivering ? 0.12 * (jitter < 0 ? 1 : 0) : 0;
  const bLen = len(sub(bicB, bicA)) - 78;
  const tLen = len(sub(triB, triA)) - 64;
  const bic = spindle(bicA, bicB, 48, 30, 24 * Math.sqrt(L0b / Math.max(60, bLen)) * (bicActive ? 1.2 : 1) * (1 + pulseB), 7, 1);
  const tri = spindle(triA, triB, 30, 34, 23 * Math.sqrt(L0t / Math.max(60, tLen)) * (triActive ? 1.2 : 1) * (1 + pulseT), 7, -1);

  const warm = clamp(rozgrzanie + heat + (shivering ? (shT / SHIVER) * 0.3 : 0) + (moving ? (Math.abs(a - mv.from) / 560) : 0), 0, 1);
  const muscleFill = cieplo ? mix(K.miesien, K.cieplo, warm) : K.miesien;
  const muscleFor = (active: boolean) => (active ? muscleFill : mix(muscleFill, "#3a3550", 0.25));

  const stan = (active: boolean, other: boolean) => (shivering ? "drży" : active ? "kurczy się" : other ? "rozluźnia się" : "rozluźniony");
  const stanColor = (active: boolean) => (shivering ? K.cieplo : active ? B.accent : B.muted);

  // ścięgno ciągnie: strzałka przy przyczepie aktywnego mięśnia, wzdłuż ścięgna
  const pullB: [Pt, Pt] = [bicB, add(bicB, bic.u, -34)];
  const pullT: [Pt, Pt] = [triB, add(triB, tri.u, -34)];

  const btnMove = moving ? napisGuzika(play.faza, "") : kat < KMAX / 2 ? "Zegnij rękę" : "Wyprostuj rękę";
  const btnShiver = shivering ? napisGuzika(shiver.faza, "") : "Dreszcze";

  // kubek: pionowo w dłoni
  const cupC = add(add(W, dirF, 26), nF, 16);

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Ramię z boku. Zgięcie łokcia ${Math.round(a)} stopni. Biceps: ${stan(bicActive, triActive)}. Triceps: ${stan(triActive, bicActive)}.`}>
      {/* sylwetka ręki (skóra) */}
      <g pointerEvents="none">
        <line x1={S[0]} y1={S[1] + 14} x2={E[0]} y2={E[1]} stroke={K.skoraBrzeg} strokeWidth={118} strokeLinecap="round" />
        <line x1={S[0]} y1={S[1] + 14} x2={E[0]} y2={E[1]} stroke="#11101f" strokeWidth={115} strokeLinecap="round" />
        <line x1={E[0]} y1={E[1]} x2={W[0]} y2={W[1]} stroke={K.skoraBrzeg} strokeWidth={66} strokeLinecap="round" />
        <line x1={E[0]} y1={E[1]} x2={W[0]} y2={W[1]} stroke="#11101f" strokeWidth={63} strokeLinecap="round" />
      </g>

      <SvgPart id="lopatka" anchor={[196, 150]}>
        <path d={`M${S[0] + 8},${S[1] - 30} Q${S[0] - 20},${S[1] - 44} ${S[0] - 40},${S[1] - 34} L${S[0] - 58},${S[1] + 118} Q${S[0] - 40},${S[1] + 70} ${S[0] - 18},${S[1] + 10} Z`} fill={K.kosc} opacity={0.3} stroke={K.koscCien} strokeWidth={1.5} />
      </SvgPart>

      <SvgPart id="kosc-ramienna" anchor={[S[0] + 2, 200]}>
        <line x1={S[0]} y1={S[1]} x2={E[0]} y2={E[1]} stroke={K.koscCiemna} strokeWidth={22} strokeLinecap="round" />
        <line x1={S[0]} y1={S[1]} x2={E[0]} y2={E[1]} stroke={K.kosc} strokeWidth={19} strokeLinecap="round" />
        <circle cx={S[0]} cy={S[1]} r={22} fill={K.kosc} stroke={K.koscCiemna} strokeWidth={1.6} />
      </SvgPart>

      <SvgPart id="przedramie" anchor={add(add(E, dirF, 110), nF, 30)}>
        {/* kość łokciowa (z wyrostkiem łokciowym za stawem) i promieniowa (z przodu) */}
        <line x1={olecranon[0]} y1={olecranon[1]} x2={W[0] - nF[0] * 4} y2={W[1] - nF[1] * 4} stroke={K.koscCiemna} strokeWidth={13} strokeLinecap="round" />
        <line x1={olecranon[0]} y1={olecranon[1]} x2={W[0] - nF[0] * 4} y2={W[1] - nF[1] * 4} stroke={K.kosc} strokeWidth={10.5} strokeLinecap="round" />
        {(() => {
          const r0 = add(add(E, dirF, 14), nF, 9);
          const r1 = add(W, nF, 6);
          return (
            <>
              <line x1={r0[0]} y1={r0[1]} x2={r1[0]} y2={r1[1]} stroke={K.koscCiemna} strokeWidth={11} strokeLinecap="round" />
              <line x1={r0[0]} y1={r0[1]} x2={r1[0]} y2={r1[1]} stroke={K.kosc} strokeWidth={8.5} strokeLinecap="round" />
            </>
          );
        })()}
        {/* dłoń */}
        <g transform={`translate(${W[0]} ${W[1]}) rotate(${(-a).toFixed(1)})`}>
          <ellipse cx={0} cy={22} rx={15} ry={24} fill="#2f2d42" stroke={K.skoraBrzeg} strokeWidth={2} />
          <ellipse cx={13} cy={10} rx={6} ry={13} transform="rotate(-25 13 10)" fill="#2f2d42" stroke={K.skoraBrzeg} strokeWidth={2} />
        </g>
      </SvgPart>

      <SvgPart id="staw-lokciowy" anchor={[E[0] - 46, E[1] + 40]}>
        <circle cx={E[0]} cy={E[1]} r={16} fill={K.kosc} stroke={K.koscCiemna} strokeWidth={1.6} />
        <circle cx={E[0]} cy={E[1]} r={16} fill="none" stroke={K.chrzastka} strokeWidth={4} opacity={0.9} />
        <circle cx={E[0]} cy={E[1]} r={3} fill={K.koscCiemna} />
        <Napis x={200} y={326} anchor="end" color={B.text} weight={600} size={FS.small}>
          staw łokciowy
        </Napis>
        <Napis x={200} y={351} anchor="end" size={FS.small}>
          (zawiasowy)
        </Napis>
      </SvgPart>

      {/* mięśnie */}
      <SvgPart id="triceps" anchor={add(tri.mid, [-30, 0])}>
        <path d={tri.path} fill={muscleFor(triActive)} stroke={triActive ? B.accent : K.miesienCiemny} strokeWidth={triActive ? 2.5 : 1.5} opacity={0.94} />
        <path d={fibers(tri)} fill="none" stroke={K.miesienCiemny} strokeWidth={1.4} opacity={0.6} />
      </SvgPart>
      <SvgPart id="biceps" anchor={add(bic.mid, [26, 0])}>
        <path d={bic.path} fill={muscleFor(bicActive)} stroke={bicActive ? B.accent : K.miesienCiemny} strokeWidth={bicActive ? 2.5 : 1.5} opacity={0.94} />
        <path d={fibers(bic)} fill="none" stroke={K.miesienCiemny} strokeWidth={1.4} opacity={0.6} />
      </SvgPart>
      <SvgPart id="sciegna" anchor={add(bicB, [24, 10])}>
        {(
          [
            [bicA, bic.a],
            [bic.b, bicB],
            [triA, tri.a],
            [tri.b, triB],
          ] as [Pt, Pt][]
        ).map(([p, q], i) => (
          <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={K.sciegno} strokeWidth={5} strokeLinecap="round" />
        ))}
        {[bicA, bicB, triA, triB].map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={4} fill={K.sciegno} />
        ))}
      </SvgPart>

      {/* ciepło nad mięśniami (umowne falki) */}
      {cieplo && warm > 0.15 && (
        <g pointerEvents="none" opacity={clamp((warm - 0.15) / 0.5, 0, 1)}>
          {[bic.mid, tri.mid].map((m, i) => {
            const dx = i === 0 ? 34 : -34;
            return [0, 1].map((j) => (
              <path
                key={`${i}${j}`}
                d={`M${m[0] + dx + j * 10 * Math.sign(dx)},${m[1] + 22} q6,-8 0,-16 q-6,-8 0,-16`}
                fill="none"
                stroke={K.cieplo}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            ));
          })}
        </g>
      )}

      {/* mięsień tylko ciągnie */}
      {bicActive && !shivering && <Arrow from={pullB[0]} to={pullB[1]} color={B.accent} />}
      {triActive && !shivering && <Arrow from={pullT[0]} to={pullT[1]} color={B.accent} />}

      {kubek && (
        <g pointerEvents="none">
          <path d={`M${cupC[0] - 15},${cupC[1] - 20} L${cupC[0] + 15},${cupC[1] - 20} L${cupC[0] + 12},${cupC[1] + 18} L${cupC[0] - 12},${cupC[1] + 18} Z`} fill="#4a4660" stroke={B.muted} strokeWidth={2} />
          <path d={`M${cupC[0] + 14},${cupC[1] - 10} q12,2 10,12 q-2,8 -11,7`} fill="none" stroke={B.muted} strokeWidth={3} />
        </g>
      )}

      {/* podpisy mięśni */}
      <g pointerEvents="none">
        <line x1={150} y1={96} x2={tri.mid[0] - 8} y2={tri.mid[1]} stroke={B.line} strokeWidth={1.6} />
        <Napis x={16} y={34} color={B.text} weight={700}>
          triceps
        </Napis>
        <Napis x={16} y={60} size={FS.small}>
          mięsień trójgłowy
        </Napis>
        <Napis x={16} y={88} size={FS.small} weight={700} color={stanColor(triActive)}>
          {stan(triActive, bicActive)}
        </Napis>
        <line x1={430} y1={96} x2={bic.mid[0] + 8} y2={bic.mid[1]} stroke={B.line} strokeWidth={1.6} />
        <Napis x={584} y={34} anchor="end" color={B.text} weight={700}>
          biceps
        </Napis>
        <Napis x={584} y={60} anchor="end" size={FS.small}>
          mięsień dwugłowy
        </Napis>
        <Napis x={584} y={88} anchor="end" size={FS.small} weight={700} color={stanColor(bicActive)}>
          {stan(bicActive, triActive)}
        </Napis>
      </g>

      {/* energia skurczu */}
      {cieplo && (
        <SvgPart id="energia" anchor={[214, 378]}>
          <rect x={10} y={376} width={214} height={138} rx={16} fill={B.panel} stroke={B.line} />
          {ostatnio === "dreszcze" ? (
            <>
              <Napis x={24} y={404} size={FS.small} color={B.text} weight={600}>
                dreszcze
              </Napis>
              <rect x={24} y={418} width={186} height={26} rx={6} fill={K.cieplo} opacity={0.85} />
              <Napis x={24} y={472} size={FS.small} color={K.cieplo} weight={700}>
                ręka stoi w miejscu –
              </Napis>
              <Napis x={24} y={498} size={FS.small} color={K.cieplo} weight={700}>
                energia → ciepło
              </Napis>
            </>
          ) : (
            <>
              <Napis x={24} y={404} size={FS.small} color={B.text} weight={600}>
                energia skurczu
              </Napis>
              <rect x={24} y={418} width={186 * 0.275} height={26} rx={6} fill={B.accent} opacity={0.85} />
              <rect x={24 + 186 * 0.275 + 3} y={418} width={186 * 0.725 - 3} height={26} rx={6} fill={K.cieplo} opacity={0.85} />
              <Napis x={24} y={472} size={FS.small} color={B.accent} weight={700}>
                ruch 25–30%
              </Napis>
              <Napis x={24} y={498} size={FS.small} color={K.cieplo} weight={700}>
                ciepło 70–75%
              </Napis>
            </>
          )}
        </SvgPart>
      )}

      <Guzik x={12} y={532} w={196} label={btnMove} onClick={startMove} />
      {cieplo && <Guzik x={404} y={532} w={184} label={btnShiver} onClick={startShiver} />}
    </SvgStage>
  );
}

/* ═══════════════════════════ 2. stawy ═══════════════════════════ */

const J: Pt = [300, 148]; // środek główki
const arcPts = (r: number, a0: number, a1: number, n = 24): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = (lerp(a0, a1, i / n) * Math.PI) / 180;
    return [J[0] + r * Math.cos(t), J[1] + r * Math.sin(t)] as Pt;
  });
const ptsStr = (p: Pt[]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");

function Stawy() {
  const scene = useScene();
  const anim = scene.motion > 0;
  const DUR = 6;
  const zgiecie = clamp(Number(useSceneValue<number>("zgiecie", 30)), 0, 140);
  const kierunek = Number(useSceneValue<number>("kierunek", 130));
  const play = usePlay(`s|${scene.step}`, DUR, anim);
  const running = play.faza === "run" || play.faza === "pause";
  const ph = running ? play.t / DUR : 0;
  // zawias: zgięcie 0° → 140° → 0° (dwa razy)
  const hinge = running ? 70 - 70 * Math.cos(ph * 4 * Math.PI) : zgiecie;
  // kulisty: koniec kości zakreśla koło (stożek ruchu), jedno okrążenie i trochę
  const beta = (running ? ph * 2 * Math.PI : 0) + kierunek * deg;

  // panewka (kość dolna) – brzeg i powierzchnia
  const sock = arcPts(60, 160, 20, 30);
  const lower: Pt[] = [[228, 166], ...sock, [372, 166], [362, 194], [330, 226], [328, 290], [272, 290], [270, 226], [238, 194]];
  const cav = [...arcPts(52.5, 168, 12, 24), ...arcPts(47, 12, 168, 24)];

  /* diagram zawiasu */
  const H: Pt = [215, 414];
  const hl = 80;
  const hp = hinge * deg;
  const hTip: Pt = [H[0] + hl * Math.sin(hp), H[1] + hl * Math.cos(hp)];
  /* diagram kulisty */
  const Q: Pt = [470, 410];
  const ql = 76;
  const alpha = 36 * deg;
  const tilt = 24 * deg;
  const d3 = [Math.sin(alpha) * Math.cos(beta), Math.cos(alpha), Math.sin(alpha) * Math.sin(beta)];
  const qTip: Pt = [Q[0] + ql * d3[0]!, Q[1] + ql * (d3[1]! * Math.cos(tilt) - d3[2]! * Math.sin(tilt))];
  const front = d3[2]! > 0;
  const ell = { cx: Q[0], cy: Q[1] + ql * Math.cos(alpha) * Math.cos(tilt), rx: ql * Math.sin(alpha), ry: ql * Math.sin(alpha) * Math.sin(tilt) };

  const lead = (x1: number, y1: number, x2: number, y2: number) => (
    <g pointerEvents="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={B.line} strokeWidth={1.6} />
      <circle cx={x2} cy={y2} r={3.2} fill={B.text} />
    </g>
  );
  const ballLever = (
    <g>
      <line x1={Q[0]} y1={Q[1]} x2={qTip[0]} y2={qTip[1]} stroke={K.koscCiemna} strokeWidth={front ? 17 : 13} strokeLinecap="round" />
      <line x1={Q[0]} y1={Q[1]} x2={qTip[0]} y2={qTip[1]} stroke={front ? K.kosc : mix(K.kosc, "#08081a", 0.35)} strokeWidth={front ? 14 : 10} strokeLinecap="round" />
    </g>
  );
  const btn = napisGuzika(play.faza, "Poruszaj stawami", "Poruszaj jeszcze raz");

  return (
    <SvgStage viewBox={VB} role="img" aria-label="Budowa stawu w przekroju oraz porównanie stawu zawiasowego i kulistego.">
      {/* ───── budowa stawu ───── */}
      <SvgPart id="torebka-stawowa" anchor={[378, 110]}>
        <path d="M268,92 C212,100 208,196 262,216 L338,216 C392,196 388,100 332,92 Z" fill={K.maz} fillOpacity={0.12} stroke={K.torebka} strokeWidth={5} />
        {lead(428, 86, 377, 120)}
        <Napis x={436} y={88} color={K.torebka} weight={600} size={FS.small}>
          torebka
        </Napis>
        <Napis x={436} y={112} color={K.torebka} weight={600} size={FS.small}>
          stawowa
        </Napis>
      </SvgPart>
      <SvgPart id="wiezadla" anchor={[214, 140]}>
        <path d="M276,64 Q150,140 254,210" fill="none" stroke={K.wiezadlo} strokeWidth={9} strokeLinecap="round" opacity={0.9} />
        <path d="M324,64 Q450,140 346,210" fill="none" stroke={K.wiezadlo} strokeWidth={9} strokeLinecap="round" opacity={0.9} />
        {lead(172, 256, 216, 176)}
        <Napis x={166} y={262} anchor="end" color={K.wiezadlo} weight={600} size={FS.small}>
          więzadło
        </Napis>
      </SvgPart>
      <SvgPart id="panewka" anchor={[300, 262]}>
        <polygon points={ptsStr(lower)} fill={K.kosc} stroke={K.koscCiemna} strokeWidth={1.6} />
        {lead(428, 246, 352, 200)}
        <Napis x={436} y={252} color={B.text} weight={600} size={FS.small}>
          panewka
        </Napis>
      </SvgPart>
      <SvgPart id="jama-stawowa" anchor={[343, 173]}>
        <polygon points={ptsStr(cav)} fill={K.maz} opacity={0.6} />
        {lead(428, 170, 338, 180)}
        <Napis x={436} y={172} color={K.maz} weight={600} size={FS.small}>
          jama stawowa
        </Napis>
        <Napis x={436} y={196} color={K.maz} size={FS.small}>
          z mazią
        </Napis>
      </SvgPart>
      <SvgPart id="glowka" anchor={[300, 110]}>
        <rect x={276} y={6} width={48} height={J[1] - 6} fill={K.kosc} stroke={K.koscCiemna} strokeWidth={1.6} />
        <circle cx={J[0]} cy={J[1]} r={42} fill={K.kosc} stroke={K.koscCiemna} strokeWidth={1.6} />
        <rect x={277.5} y={6} width={45} height={J[1] - 30} fill={K.kosc} />
        {lead(172, 108, 266, 132)}
        <Napis x={166} y={114} anchor="end" color={B.text} weight={600} size={FS.small}>
          główka
        </Napis>
      </SvgPart>
      <SvgPart id="chrzastka-stawowa" anchor={[255, 162]}>
        <polyline points={ptsStr(arcPts(44.5, 196, -16, 26))} fill="none" stroke={K.chrzastka} strokeWidth={5.5} strokeLinecap="round" />
        <polyline points={ptsStr(arcPts(56, 162, 18, 26))} fill="none" stroke={K.chrzastka} strokeWidth={6} strokeLinecap="round" />
        {lead(172, 176, 262, 168)}
        <Napis x={166} y={170} anchor="end" color={K.chrzastka} weight={600} size={FS.small}>
          chrząstka
        </Napis>
        <Napis x={166} y={194} anchor="end" color={K.chrzastka} weight={600} size={FS.small}>
          stawowa
        </Napis>
      </SvgPart>

      <line x1={16} x2={584} y1={306} y2={306} stroke={B.line} strokeWidth={1.5} />

      {/* ───── zawiasowy ───── */}
      <SvgPart id="staw-zawiasowy" anchor={[290, 340]}>
        <Napis x={18} y={338} color={B.text} weight={700}>
          staw zawiasowy
        </Napis>
        <Napis x={18} y={364} size={FS.small}>
          łokieć, kolano
        </Napis>
        {/* zakres ruchu: wycinek w jednej płaszczyźnie */}
        <path
          d={`M${H[0]},${H[1]} L${H[0]},${H[1] + hl + 8} A${hl + 8},${hl + 8} 0 0,0 ${H[0] + (hl + 8) * Math.sin(140 * deg)},${H[1] + (hl + 8) * Math.cos(140 * deg)} Z`}
          fill={B.accent}
          fillOpacity={0.08}
          stroke={B.accent}
          strokeOpacity={0.35}
          strokeDasharray="5 5"
        />
        {/* kość nieruchoma (jak ramię) – od góry; przy 0° obie kości są w jednej linii (ręka wyprostowana) */}
        <line x1={H[0]} y1={H[1] - 58} x2={H[0]} y2={H[1]} stroke={K.koscCiemna} strokeWidth={17} strokeLinecap="round" />
        <line x1={H[0]} y1={H[1] - 58} x2={H[0]} y2={H[1]} stroke={K.kosc} strokeWidth={14} strokeLinecap="round" />
        <line x1={H[0]} y1={H[1]} x2={hTip[0]} y2={hTip[1]} stroke={K.koscCiemna} strokeWidth={15} strokeLinecap="round" />
        <line x1={H[0]} y1={H[1]} x2={hTip[0]} y2={hTip[1]} stroke={K.kosc} strokeWidth={12} strokeLinecap="round" />
        {/* wałek zawiasu (oś prostopadła do rysunku) */}
        <circle cx={H[0]} cy={H[1]} r={17} fill={K.kosc} stroke={K.koscCiemna} strokeWidth={1.6} />
        <circle cx={H[0]} cy={H[1]} r={17} fill="none" stroke={K.chrzastka} strokeWidth={4} />
        <circle cx={H[0]} cy={H[1]} r={3.5} fill={K.koscCiemna} />
        <Napis x={150} y={526} anchor="middle" size={FS.small} color={B.accent} weight={700}>
          jedna płaszczyzna
        </Napis>
      </SvgPart>

      {/* ───── kulisty ───── */}
      <SvgPart id="staw-kulisty" anchor={[566, 330]}>
        <Napis x={318} y={338} color={B.text} weight={700}>
          staw kulisty
        </Napis>
        <Napis x={318} y={364} size={FS.small}>
          bark, biodro
        </Napis>
        <ellipse cx={ell.cx} cy={ell.cy} rx={ell.rx} ry={ell.ry} fill={B.accent} fillOpacity={0.08} stroke={B.accent} strokeOpacity={0.4} strokeDasharray="5 5" />
        <path d={`M${Q[0]},${Q[1]} L${ell.cx - ell.rx},${ell.cy} M${Q[0]},${Q[1]} L${ell.cx + ell.rx},${ell.cy}`} stroke={B.accent} strokeOpacity={0.25} strokeDasharray="4 5" />
        {!front && ballLever}
        {/* panewka (z kością nad nią) i kulista główka */}
        <line x1={Q[0]} y1={Q[1] - 54} x2={Q[0]} y2={Q[1] - 24} stroke={K.koscCiemna} strokeWidth={17} strokeLinecap="round" />
        <line x1={Q[0]} y1={Q[1] - 54} x2={Q[0]} y2={Q[1] - 24} stroke={K.kosc} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${Q[0] - 30},${Q[1] - 6} A30,30 0 0,1 ${Q[0] + 30},${Q[1] - 6}`} fill="none" stroke={K.kosc} strokeWidth={8} />
        <circle cx={Q[0]} cy={Q[1]} r={21} fill={K.kosc} stroke={K.koscCiemna} strokeWidth={1.6} />
        <circle cx={Q[0] - 7} cy={Q[1] - 7} r={6} fill="#fff" opacity={0.25} />
        {front && ballLever}
        <Napis x={450} y={526} anchor="middle" size={FS.small} color={B.accent} weight={700}>
          wszystkie strony
        </Napis>
      </SvgPart>

      <Guzik x={130} y={540} w={340} h={56} label={btn} onClick={play.toggle} />
    </SvgStage>
  );
}
