/**
 * Dzwonek pod kloszem próżniowym i fala dźwiękowa w zbliżeniu na cząsteczki powietrza (SVG).
 *
 * Dwa układy (parametr `klosz`):
 *   klosz: true  – u góry doświadczenie: dzwonek elektryczny na nitkach pod szklanym kloszem, pompa z manometrem,
 *                  ucho obok; u dołu ZBLIŻENIE drogi od czaszy dzwonka przez powietrze pod kloszem i szkło do ucha.
 *                  Suwak `powietrze` zabiera cząsteczki spod klosza (na zewnątrz zawsze jest ich tyle samo).
 *   klosz: false – sam pasek powietrza między membraną głośnika a uchem (pierwsze spotkanie z falą podłużną).
 *
 * Elementy (id → YAML `parts`): "dzwonek", "nitki", "klosz", "pompa", "zrodlo" (membrana głośnika, układ bez klosza),
 *   "powietrze" (cząsteczki pod kloszem / między głośnikiem a uchem), "otoczenie" (powietrze na zewnątrz klosza),
 *   "czasteczka" (śledzone cząsteczki z kreską miejsca spoczynku), "zageszczenie" (limonkowe pasma i podpisy),
 *   "kierunek" (strzałka biegu fali), "ucho".
 * Stan (`params` / `controls` / `state`):
 *   klosz      (bool, true)  – układ z kloszem i pompą; false = głośnik w otwartym powietrzu,
 *   powietrze  (0–100, 100)  – ile powietrza zostało pod kloszem [%],
 *   dzwoni     (bool, false) – dzwonek włączony (źródło drga bez przerwy); przełącznik w `controls`,
 *   ruch       ("stoi" | "wprzod" | "wtyl" | "drga", "stoi") – co robi membrana: jedno pchnięcie, cofnięcie, drgania,
 *   zwolnij    (bool, false) – ruch ×0,4,
 *   pasma      (bool, false) – zaznacz zagęszczenia limonkowymi pasmami i podpisz zagęszczenie / rozrzedzenie.
 *   `dzwoni` i `ruch: drga` scena sama wyłącza po 30 s bez żadnej zmiany (woła `setValue`), dlatego w krokach
 *   ustawiaj je tylko wtedy, gdy są w `controls`.
 * Źródło (czaszę / membranę) w zbliżeniu można przeciągać palcem, gdy nie drga – każdy ruch wysyła w powietrze
 * własne zaburzenie. Scena w spoczynku stoi: pętla animacji działa tylko, dopóki coś się porusza, i tylko na ekranie.
 * Dźwięk: przycisk w scenie (domyślnie wyłączony); głośność tonu = amplituda drgań błony bębenkowej w danej chwili
 * (słupki i napis przy uchu pokazują to samo), więc ton cichnie razem z ubywaniem powietrza – z opóźnieniem biegu fali.
 *
 * Fizyka: fala podłużna. Scena pamięta ruch źródła (bufor historii); cząsteczka w odległości x od źródła powtarza
 * jego ruch sprzed x/v sekund, wokół własnego miejsca spoczynku. Zagęszczenie powstaje tam, gdzie sąsiednie
 * cząsteczki zbliżyły się do siebie (−∂s/∂x > 0) – pasma i podpisy są liczone z tych samych przesunięć, które widać.
 * Źródło nie porusza się szybciej niż 0,55 v, więc cząsteczki nigdy się nie mijają.
 * Klosz: czasza porusza najbliższe powietrze zawsze tak samo, ale im mniej cząsteczek, tym słabiej pchają szkło –
 * wychylenie szkła i fali na zewnątrz jest proporcjonalne do ilości powietrza (przy pełnym kloszu 75% wychylenia
 * czaszy). Ilość powietrza działa w chwili przejścia fali przez szkło, więc dźwięk cichnie z opóźnieniem.
 * Łuki na obrazie całości to te same zagęszczenia, które biegną w zbliżeniu (ta sama chwila wysłania i prędkość).
 * Uproszczenia (nazwane w lekcji): brak bezładnego ruchu cieplnego cząsteczek, brak odbić od szkła i tłumienia,
 * szkło bez grubości akustycznej, ruch zwolniony tysiące razy, cząsteczki i ich wychylenia ogromnie powiększone.
 */
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, svgPoint, useElementSize, viewWidth } from "./svg-wspolne";
import { Historia, KROK, Poziom, PrzyciskDzwieku, Ucho, logiczna, rozsyp, slowoGlosnosci, useTakt, useTon } from "./dzwonek-pod-kloszem-wspolne";

const T_DROGI = 3.6; // s – tyle fala biegnie od źródła do ucha
const F_WID = 1; // Hz – częstotliwość drgań źródła na ekranie (ruch zwolniony)
const OMEGA = 2 * Math.PI * F_WID;
const SCISK = 0.55; // największe względne zagęszczenie w fali (A·k)
const PRZEPUST = 0.75; // część wychylenia przechodząca przez szkło przy pełnym kloszu
const UW = 0.47; // ułamek drogi źródło–ucho, na którym stoi ścianka klosza
const BEZCZYNNOSC = 30; // s – po tylu sekundach bez zmian źródło samo się wyłącza
const NB = 60; // liczba pasm zagęszczenia
const NL = 7; // największa liczba łuków na obrazie całości
const FAZA0 = 0.9; // faza obrazu nieruchomego (ograniczenie ruchu)

/* obraz całości (współrzędne względem osi klosza) */
const JR = 82; // połowa szerokości klosza
const JT = 14; // szczyt klosza
const JB = 200; // talerz pompy
const GX = 4; // środek czaszy
const GY = 112;
const GR = 23;
const EARX = 145; // wejście do ucha
const R_USZKA = EARX - GX;
const R_SZKLA = JR - GX;

interface Pt {
  x: number;
  y: number;
  rank: number;
  /** 0 – przed szkłem (albo układ bez klosza), 1 – za szkłem */
  reg: 0 | 1;
  /** opóźnienie względem źródła (reg 0) albo szkła (reg 1) [s] */
  delay: number;
  hi: boolean;
}

export default function DzwonekPodKloszem() {
  const scene = useScene();
  const kl = useSceneValue<unknown>("klosz", true);
  const klosz = !(kl === false || kl === "false");
  const powietrzeIn = useSceneValue<unknown>("powietrze", 100);
  const p = klosz ? clamp(Number(powietrzeIn) || 0, 0, 100) / 100 : 1;
  const dzwoni = logiczna(useSceneValue<unknown>("dzwoni", false));
  const ruch = String(useSceneValue<unknown>("ruch", "stoi"));
  const drga = dzwoni || ruch === "drga";
  const zwolnij = logiczna(useSceneValue<unknown>("zwolnij", false));
  const sel = scene.active ?? scene.focus;
  const pasma = logiczna(useSceneValue<unknown>("pasma", false)) || sel === "zageszczenie";
  const still = scene.motion === 0;

  const H = klosz ? 460 : 340;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, klosz ? 440 : 330, klosz ? 720 : 620, klosz ? 560 : 470);
  const pp = size.w && size.h ? Math.min(size.w / W, size.h / H) : 1;
  const fsS = clamp(13 / pp, 13, 21);
  const btnH = clamp(40 / pp, 40, 64);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  /* ───── geometria paska (zbliżenia) ───── */
  const g = useMemo(() => {
    const sx0 = 12;
    const sx1 = W - 12;
    const row = fsS + 8;
    const sy0 = klosz ? 232 : btnH + 20;
    const sy1 = H - (fsS + (klosz ? 13 : 22));
    const py0 = sy0 + row;
    const py1 = sy1 - row;
    const xg = sx0 + (klosz ? 28 : 50);
    const xe = sx1 - 40;
    const Ltot = xe - xg;
    const V = Ltot / T_DROGI;
    const lambda = V / F_WID;
    const A = (SCISK * lambda) / (2 * Math.PI);
    const xw1 = klosz ? xg + UW * Ltot - 6 : xe;
    const xw2 = xw1 + 12;
    const cell = clamp(lambda / 7, 10, 14);
    const r = cell * 0.25;
    const pts: Pt[] = [];
    const add = (x0: number, x1: number, reg: 0 | 1, from: number, seed: number) => {
      for (const k of rozsyp(x0, x1, py0 + 3, py1 - 3, cell, seed)) pts.push({ ...k, reg, delay: (k.x - from) / V, hi: false });
    };
    if (klosz) {
      add(xg + r + 2, xw1 - A - r - 1, 0, xg, 11);
      add(xw2 + r + 2, xe - r - 2, 1, xw2, 29);
    } else add(xg + r + 2, xe - r - 2, 0, xg, 11);
    // śledzone cząsteczki: najbliższe wybranym punktom; znikają jako ostatnie
    const cy = (py0 + py1) / 2;
    const span = py1 - py0;
    const targets: [number, number, 0 | 1][] = klosz
      ? [
          [xg + (xw1 - xg) * 0.3, cy - span * 0.2, 0],
          [xg + (xw1 - xg) * 0.72, cy + span * 0.18, 0],
          [xw2 + (xe - xw2) * 0.5, cy - span * 0.05, 1],
        ]
      : [
          [xg + Ltot * 0.24, cy - span * 0.22, 0],
          [xg + Ltot * 0.52, cy + span * 0.2, 0],
          [xg + Ltot * 0.8, cy - span * 0.08, 0],
        ];
    targets.forEach(([tx, ty, reg], n) => {
      let best = -1;
      let bd = Infinity;
      pts.forEach((q, i) => {
        if (q.reg !== reg || q.hi) return;
        const d = (q.x - tx) ** 2 + (q.y - ty) ** 2;
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      const q = pts[best];
      if (q) {
        q.hi = true;
        q.rank = 0.004 * (n + 1);
      }
    });
    return { sx0, sx1, sy0, sy1, py0, py1, row, xg, xe, Ltot, V, lambda, A, xw1, xw2, r, pts, tWall: (xw1 - xg) / V, tOut: (xe - xw2) / V };
  }, [W, H, klosz, fsS, btnH]);
  const { sx0, sx1, sy0, sy1, py0, py1, xg, xe, Ltot, V, A, xw1, xw2, pts } = g;
  const VLIM = SCISK * V;
  const ox = clamp(W * 0.43, 192, Math.max(192, W - 236));

  /* ───── stan symulacji (poza Reactem – rysujemy wprost do DOM) ───── */
  const sim = useRef({
    src: new Historia(),
    wall: new Historia(),
    phase: 0,
    amp: 0,
    off: 0,
    vel: 0,
    x: 0,
    v1: 0,
    v2: 0,
    t: 0,
    acc: 0,
    ear: 0,
    earV: 0,
    lp: 0,
    ham: 0,
    quiet: 99,
    cichnie: 99,
    idle: 0,
    crests: [] as { t: number; s: number }[],
  }).current;
  const manual = useRef<number | null>(null);
  const drag = useRef<{ id: number; dx: number } | null>(null);
  const [kick, setKick] = useState(0);
  const [dzwiek, setDzwiek] = useState(false);
  const ton = useTon(klosz ? "dzwonek" : "czysty");

  const els = useRef<(SVGCircleElement | null)[]>([]);
  const slabEl = useRef<SVGGElement>(null);
  const wallEl = useRef<SVGGElement>(null);
  const drumEl = useRef<SVGGElement>(null);
  const bandEls = useRef<(SVGRectElement | null)[]>([]);
  const labZ = useRef<SVGGElement>(null);
  const labR = useRef<SVGGElement>(null);
  const tickZ = useRef<SVGPathElement>(null);
  const tickR = useRef<SVGPathElement>(null);
  const arcIn = useRef<(SVGCircleElement | null)[]>([]);
  const arcOut = useRef<(SVGCircleElement | null)[]>([]);
  const hamEl = useRef<SVGGElement>(null);
  const barsEl = useRef<SVGGElement>(null);
  const wordEl = useRef<SVGTextElement>(null);
  const shown = useRef({ word: "", bars: -1 });

  // nowa geometria (zmiana rozmiaru) – stare próbki były w innej skali; samo ponowne uruchomienie efektu
  // (np. odświeżenie modułu w trybie deweloperskim) niczego nie kasuje
  const skala = useRef(Ltot);
  useEffect(() => {
    if (skala.current === Ltot) return;
    skala.current = Ltot;
    sim.src.clear();
    sim.wall.clear();
    sim.crests.length = 0;
    sim.off = sim.amp = sim.vel = sim.x = sim.lp = sim.ear = sim.earV = 0;
    sim.quiet = 99;
  }, [Ltot, sim]);
  // zmiana kroku albo ustawień źródła kończy ręczne przesuwanie
  useEffect(() => {
    manual.current = null;
  }, [ruch, dzwoni, scene.step]);
  // każda zmiana ustawień liczy się jako „ktoś patrzy”
  useEffect(() => {
    sim.idle = 0;
  }, [p, drga, ruch, zwolnij, pasma, scene.step, scene.active, kick, sim]);

  const stepTarget = ruch === "wprzod" ? 1.6 * A : ruch === "wtyl" ? -1.6 * A : 0;

  const krok = () => {
    const s = sim;
    const cel = drga ? 0 : (manual.current ?? stepTarget);
    const vCel = clamp((cel - s.off) * 12, -VLIM, VLIM);
    s.vel += (vCel - s.vel) * (1 - Math.exp(-40 * KROK));
    s.off += s.vel * KROK;
    s.amp += ((drga ? A : 0) - s.amp) * (1 - Math.exp(-5 * KROK));
    if (drga || s.amp > 0.01 * A) s.phase += OMEGA * KROK;
    else s.phase = 0;
    const x = s.off + s.amp * Math.sin(s.phase);
    const vx = (x - s.x) / KROK;
    s.x = x;
    s.src.push(x);
    if (klosz) s.wall.push(PRZEPUST * p * s.src.at(g.tWall));
    s.t += KROK;
    // największa prędkość źródła „w przód” = środek zagęszczenia → łuk na obrazie całości
    if (s.v1 > s.v2 && s.v1 >= vx && s.v1 > 0.18 * V) {
      s.crests.push({ t: s.t - KROK, s: Math.min(1, s.v1 / VLIM) });
      if (s.crests.length > NL) s.crests.shift();
    }
    s.v2 = s.v1;
    s.v1 = vx;
    // amplituda drgań błony bębenkowej: z prędkości i przyspieszenia (dla drgań o częstości ω daje dokładnie
    // amplitudę wychylenia, bez tętnień; stałe przesunięcie po pojedynczym pchnięciu nie liczy się jako dźwięk)
    const ear = klosz ? s.wall.at(g.tOut) : s.src.at(T_DROGI);
    const ve = (ear - s.ear) / KROK;
    const ae = (ve - s.earV) / KROK;
    s.ear = ear;
    s.earV = ve;
    s.lp += (Math.hypot(ve, ae / OMEGA) / OMEGA - s.lp) * (1 - Math.exp(-KROK / 0.12));
    s.ham += ((drga ? 1 : 0) - s.ham) * (1 - Math.exp(-6 * KROK));
    s.quiet = Math.abs(vx) > 0.4 ? 0 : s.quiet + KROK;
    // ton słychać tylko od drgań (pojedyncze pchnięcie ręką to nie dźwięk o stałej wysokości)
    s.cichnie = drga || s.amp > 0.02 * A ? 0 : s.cichnie + KROK;
  };

  /** pełna głośność przy uchu: amplituda drgań błony, gdy pod kloszem jest całe powietrze */
  const pelna = (klosz ? PRZEPUST : 1) * A;

  const draw = () => {
    const s = sim;
    const dIn = (delay: number) => (still ? (drga ? A * Math.sin(FAZA0 - OMEGA * delay) : stepTarget) : s.src.at(delay));
    const dOut = (delay: number) => (still ? PRZEPUST * p * dIn(g.tWall + delay) : s.wall.at(delay));
    const list = els.current;
    for (let i = 0; i < pts.length; i++) {
      const q = pts[i]!;
      const el = list[i];
      if (el) el.setAttribute("cx", (q.x + (q.reg === 0 ? dIn(q.delay) : dOut(q.delay))).toFixed(2));
    }
    slabEl.current?.setAttribute("transform", `translate(${dIn(0).toFixed(2)} 0)`);
    if (klosz) wallEl.current?.setAttribute("transform", `translate(${dOut(0).toFixed(2)} 0)`);
    const ear = klosz ? dOut(g.tOut) : dIn(T_DROGI);
    drumEl.current?.setAttribute("transform", `translate(${ear.toFixed(2)} 0)`);

    /* pasma zagęszczenia i podpisy jadące z falą */
    const field = (x: number) => (x <= xw1 ? dIn((x - xg) / V) : dOut((x - xw2) / V));
    const e = 3;
    const bw = (xe - xg) / NB;
    let zMax = 0;
    let zX = 0;
    let rMin = 0;
    let rX = 0;
    const wx0 = xg + 26;
    const wx1 = (klosz ? xw1 : xe) - 22;
    for (let j = 0; j < NB; j++) {
      const x = xg + (j + 0.5) * bw;
      const inGlass = klosz && x + e > xw1 && x - e < xw2;
      // nadmiar cząsteczek w paśmie: względne ściśnięcie razy to, ile powietrza w ogóle tam jest
      const c = inGlass ? 0 : (-(field(x + e) - field(x - e)) / (2 * e)) * (x <= xw1 ? p : 1);
      const el = bandEls.current[j];
      if (el) el.setAttribute("fill-opacity", pasma ? (clamp(c / SCISK, 0, 1.4) * 0.3).toFixed(3) : "0");
      if (x > wx0 && x < wx1) {
        if (c > zMax) {
          zMax = c;
          zX = x;
        }
        if (c < rMin) {
          rMin = c;
          rX = x;
        }
      }
    }
    const edge = (x: number) => clamp(Math.min(x - wx0, wx1 - x) / 14, 0, 1);
    const place = (el: SVGGElement | null, tick: SVGPathElement | null, x: number, strength: number, half: number) => {
      if (!el) return;
      // podpis tylko przy wyraźnym paśmie (przy resztkach powietrza nie ma czego podpisywać)
      const o = pasma ? clamp((strength - 0.16 * SCISK) / (0.2 * SCISK), 0, 1) * edge(x) : 0;
      el.setAttribute("opacity", o.toFixed(2));
      tick?.setAttribute("opacity", o.toFixed(2));
      if (o > 0) {
        // pod kloszem podpis nie wjeżdża na strzałkę kierunku nad powietrzem zewnętrznym
        const max = Math.max(xg + half + 8, (klosz ? xw2 + 8 : sx1 - 4) - half);
        el.setAttribute("transform", `translate(${clamp(x, xg + half + 8, max).toFixed(1)} 0)`);
        tick?.setAttribute("transform", `translate(${x.toFixed(1)} 0)`);
      }
    };
    place(labZ.current, tickZ.current, zX, zMax, fsS * 3.6);
    place(labR.current, tickR.current, rX, -rMin, fsS * 3.6);

    /* ile dociera do ucha */
    const level = still ? (drga ? p : 0) : clamp(s.lp / pelna, 0, 1.2);
    const word = slowoGlosnosci(level);
    if (word !== shown.current.word && wordEl.current) {
      const node = wordEl.current.firstChild;
      if (node) node.nodeValue = word;
      wordEl.current.setAttribute("fill", level > 0.025 ? F.text : F.muted);
      shown.current.word = word;
    }
    const lit = level > 0.025 ? Math.max(1, Math.round(clamp(level, 0, 1) * 5)) : 0;
    if (lit !== shown.current.bars && barsEl.current) {
      barsEl.current.querySelectorAll("rect").forEach((b, i) => b.setAttribute("fill", i < lit ? F.accent : "rgba(255,255,255,0.14)"));
      shown.current.bars = lit;
    }
    if (dzwiek) ton.ustaw(klosz ? 880 : 440, still || s.cichnie < T_DROGI + 0.4 ? level : 0);

    /* obraz całości: łuki = zagęszczenia w drodze, młoteczek */
    if (klosz) {
      for (let k = 0; k < NL; k++) {
        const c = still ? (drga && k < 4 ? { u: (k + 0.35) / (T_DROGI * F_WID), s: 1 } : null) : s.crests[k] ? { u: (s.t - s.crests[k]!.t) / T_DROGI, s: s.crests[k]!.s } : null;
        const a = arcIn.current[k];
        const b = arcOut.current[k];
        if (!c || c.u > 1.25) {
          a?.setAttribute("stroke-opacity", "0");
          b?.setAttribute("stroke-opacity", "0");
          continue;
        }
        const r = GR + c.u * (R_USZKA - GR);
        a?.setAttribute("r", r.toFixed(1));
        a?.setAttribute("stroke-opacity", (c.s * 0.62 * Math.sqrt(p)).toFixed(2));
        b?.setAttribute("r", r.toFixed(1));
        b?.setAttribute("stroke-opacity", r > R_SZKLA ? (c.s * 0.7 * p * clamp(1.15 - c.u, 0.25, 1)).toFixed(2) : "0");
      }
      hamEl.current?.setAttribute("transform", `rotate(${(still ? 0 : 4.5 * s.ham * Math.abs(Math.sin(Math.PI * 5 * s.t))).toFixed(2)} ${-32} ${80})`);
    }
  };

  const tick = (dt: number) => {
    const s = sim;
    s.idle += dt;
    if (drga && s.idle > BEZCZYNNOSC) {
      if (dzwoni) scene.setValue("dzwoni", false);
      if (ruch === "drga") scene.setValue("ruch", "stoi");
    }
    s.acc = Math.min(s.acc + dt * (zwolnij ? 0.4 : 1), 0.2);
    while (s.acc >= KROK) {
      s.acc -= KROK;
      krok();
    }
    draw();
    const cel = drga ? 0 : (manual.current ?? stepTarget);
    const live = drga || drag.current !== null || Math.abs(cel - s.off) > 0.02 || s.amp > 0.004 * A || s.quiet < T_DROGI + 2.2;
    if (!live && dzwiek) ton.cisza();
    return live;
  };

  const visible = useTakt(svgRef, !still, `${drga}|${ruch}|${p}|${zwolnij}|${pasma}|${scene.step}|${kick}|${Ltot}|${dzwiek}`, tick);
  useLayoutEffect(draw);
  useEffect(() => {
    if (!visible || !dzwiek) ton.cisza();
  }, [visible, dzwiek, ton]);

  /* ───── przeciąganie źródła ───── */
  const grab = (e: RPointerEvent<SVGRectElement>) => {
    if (drga || still) return;
    const pt = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!pt) return;
    e.stopPropagation();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* brak aktywnego wskaźnika o tym numerze – przeciąganie działa i bez przechwycenia */
    }
    drag.current = { id: e.pointerId, dx: pt.x - sim.off };
    manual.current = sim.off;
    setKick((k) => k + 1);
  };
  const move = (e: RPointerEvent<SVGRectElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const pt = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (pt) manual.current = clamp(pt.x - d.dx, -1.7 * A, 1.7 * A);
    sim.idle = 0;
  };
  const drop = (e: RPointerEvent<SVGRectElement>) => {
    if (drag.current?.id === e.pointerId) drag.current = null;
  };

  /* ───── kropki powietrza na obrazie całości (nieruchome – pokazują tylko, ile go jest) ───── */
  const macro = useMemo(() => {
    if (!klosz) return { inside: [] as { x: number; y: number; rank: number }[], outside: "" };
    const dot = (x: number, y: number) => `M${x.toFixed(1)},${y.toFixed(1)}m-2,0a2,2 0 1,0 4,0a2,2 0 1,0 -4,0`;
    const inside: { x: number; y: number; rank: number }[] = [];
    let outside = "";
    const bx0 = W - 10 - (btnH * 1.48 + 6 * fsS * 0.56) - 6;
    for (const k of rozsyp(8, W - 8, 8, JB - 4, 15, 7)) {
      const x = k.x - ox;
      const inJar = Math.abs(x) < JR - 5 && k.y < JB - 4 && (k.y > JT + JR ? true : Math.hypot(x, k.y - (JT + JR)) < JR - 5);
      if (inJar) {
        // nie na dzwonku
        if (Math.hypot(x - GX, k.y - GY) < GR + 5 || (x > -44 && x < 38 && k.y > 60 && k.y < 96)) continue;
        inside.push({ x: k.x, y: k.y, rank: k.rank });
        continue;
      }
      if (Math.abs(x) < JR + 5 && k.y > JT - 8) continue; // szkło
      if (x < -118 && k.y > 126) continue; // pompa
      if (k.x > bx0 && k.y < btnH + 14) continue; // przycisk dźwięku
      if (x > EARX - 4 && k.y > 80) continue; // ucho i odczyt
      outside += dot(k.x, k.y);
    }
    return { inside, outside };
  }, [klosz, W, ox, btnH, fsS]);
  const insidePath = useMemo(
    () =>
      macro.inside
        .filter((d) => d.rank < p)
        .map((d) => `M${d.x.toFixed(1)},${d.y.toFixed(1)}m-2,0a2,2 0 1,0 4,0a2,2 0 1,0 -4,0`)
        .join(""),
    [macro, p],
  );

  const hiPts = pts.map((q, i) => ({ q, i })).filter(({ q }) => q.hi);
  const visibleRank = (q: Pt) => q.reg === 1 || q.rank < p;
  const cyMid = (py0 + py1) / 2;
  const bw = (xe - xg) / NB;
  const txt = { fontFamily: FONT, fontSize: fsS } as const;
  const lvlX = klosz ? ox + EARX + 22 : sx1 - 60;
  const lvlY = klosz ? 172 : 0;
  const canDrag = !drga && !still;

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        klosz
          ? `Dzwonek pod kloszem, powietrza ${Math.round(p * 100)}%. ${drga ? "Dzwonek dzwoni." : "Dzwonek wyłączony."}`
          : `Cząsteczki powietrza między membraną głośnika a uchem. ${drga ? "Membrana drga." : ""}`
      }
      onPointerMove={() => {
        sim.idle = 0;
      }}
    >
      <style>{`.dk-pt{transition:opacity .45s}@media (prefers-reduced-motion: reduce){.dk-pt{transition:none}}`}</style>
      <defs>
        <clipPath id={`${uid}-pasek`}>
          <rect x={sx0} y={sy0} width={sx1 - sx0} height={sy1 - sy0} rx={12} />
        </clipPath>
        {klosz && (
          <>
            <clipPath id={`${uid}-w`}>
              <path d={`M${ox - JR + 3},${JB} V${JT + JR} A${JR - 3},${JR - 3} 0 0 1 ${ox + JR - 3},${JT + JR} V${JB} Z`} />
            </clipPath>
            <clipPath id={`${uid}-z`}>
              <path d={`M${ox + GX},${GY} L${ox + EARX + 4},${GY - 62} V${GY + 62} Z`} />
            </clipPath>
          </>
        )}
      </defs>

      {klosz && (
        <>
          {/* ───── obraz całości ───── */}
          <path d={macro.outside} fill={F.metal} opacity={0.34} />
          <path d={insidePath} fill={F.metal} opacity={0.5} />
          {/* ramka zbliżenia i linie do paska */}
          <g stroke={F.muted} strokeWidth={1.2} fill="none" opacity={0.5}>
            <path d={`M${ox + GX + GR + 2},${GY + 10} L${sx0 + 10},${sy0} M${ox + EARX + 2},${GY + 10} L${sx1 - 10},${sy0}`} strokeDasharray="2 6" opacity={0.7} />
          </g>

          <g clipPath={`url(#${uid}-w)`}>
            {Array.from({ length: NL }, (_, k) => (
              <circle key={k} ref={(el) => void (arcIn.current[k] = el)} cx={ox + GX} cy={GY} r={GR} fill="none" stroke={F.accent} strokeWidth={2} strokeOpacity={0} />
            ))}
          </g>
          <g clipPath={`url(#${uid}-z)`}>
            {Array.from({ length: NL }, (_, k) => (
              <circle key={k} ref={(el) => void (arcOut.current[k] = el)} cx={ox + GX} cy={GY} r={GR} fill="none" stroke={F.accent} strokeWidth={2} strokeOpacity={0} />
            ))}
          </g>

          <SvgPart id="pompa" anchor={[ox - 153, 112]}>
            <line x1={ox - 124} y1={205} x2={ox - 100} y2={205} stroke={F.metal} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
            <rect x={ox - 182} y={134} width={58} height={80} rx={9} fill="rgba(255,255,255,0.06)" stroke={F.line} strokeWidth={1.5} />
            <circle cx={ox - 153} cy={159} r={17} fill="rgba(0,0,0,0.3)" stroke={F.muted} strokeWidth={1.6} />
            {[0, 0.5, 1].map((q) => {
              const a = ((-210 + 240 * q) * Math.PI) / 180;
              return <line key={q} x1={ox - 153 + 13 * Math.cos(a)} y1={159 + 13 * Math.sin(a)} x2={ox - 153 + 17 * Math.cos(a)} y2={159 + 17 * Math.sin(a)} stroke={F.muted} strokeWidth={1.6} />;
            })}
            <line
              x1={ox - 153}
              y1={159}
              x2={ox - 153 + 13 * Math.cos(((-210 + 240 * p) * Math.PI) / 180)}
              y2={159 + 13 * Math.sin(((-210 + 240 * p) * Math.PI) / 180)}
              stroke={F.accent}
              strokeWidth={2.4}
              strokeLinecap="round"
              style={{ transition: still ? undefined : "all .3s" }}
            />
            <circle cx={ox - 153} cy={159} r={2.6} fill={F.accent} />
            <text x={ox - 153} y={203} textAnchor="middle" fontSize={Math.min(fsS, 19)} fontWeight={700} fill={F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {Math.round(p * 100)}%
            </text>
          </SvgPart>

          <SvgPart id="nitki" anchor={[ox - 30, 42]}>
            <path d={`M${ox},${JT + 2} V${JT + 9} M${ox},${JT + 9} L${ox - 28},66 M${ox},${JT + 9} L${ox + 28},66`} stroke={F.text} strokeWidth={1.3} fill="none" opacity={0.75} />
            <path d={`M${ox},${JT + 9} L${ox - 28},66 M${ox},${JT + 9} L${ox + 28},66`} stroke="transparent" strokeWidth={14} fill="none" />
          </SvgPart>

          <SvgPart id="dzwonek" anchor={[ox - 34, GY + 40]}>
            <rect x={ox - 40} y={66} width={76} height={13} rx={4} fill="#4b4e7a" stroke={F.line} strokeWidth={1} />
            <rect x={ox - 14} y={79} width={20} height={12} rx={3} fill={F.copper} opacity={0.55} />
            <line x1={ox + GX} y1={79} x2={ox + GX} y2={GY} stroke="#4b4e7a" strokeWidth={4} />
            <circle cx={ox + GX} cy={GY} r={GR} fill={F.copper} stroke="#8a5334" strokeWidth={2} />
            <circle cx={ox + GX} cy={GY} r={GR - 7} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={1.4} />
            <circle cx={ox + GX} cy={GY} r={4.5} fill="#3a2a22" />
            <g transform={`translate(${ox} 0)`}>
              <g ref={hamEl}>
                <line x1={-32} y1={80} x2={-26} y2={GY} stroke={F.metal} strokeWidth={3} strokeLinecap="round" />
                <circle cx={-26.5} cy={GY} r={5.5} fill={F.metal} />
              </g>
            </g>
          </SvgPart>

          <SvgPart id="klosz" anchor={[ox + 58, 40]}>
            <path
              d={`M${ox - JR},${JB} V${JT + JR} A${JR},${JR} 0 0 1 ${ox + JR},${JT + JR} V${JB}`}
              fill="rgba(190,220,255,0.045)"
              stroke="rgba(214,232,255,0.6)"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <circle cx={ox} cy={JT - 5} r={5} fill="rgba(214,232,255,0.5)" />
            <rect x={ox - 104} y={JB} width={208} height={10} rx={3} fill="#3b3e60" stroke={F.line} strokeWidth={1} />
          </SvgPart>

          <rect x={ox + GX + GR + 2} y={GY - 10} width={EARX - GX - GR} height={20} rx={10} fill="none" stroke={F.muted} strokeWidth={1.2} strokeDasharray="5 4" opacity={0.75} />

          <SvgPart id="ucho" anchor={[ox + EARX + 70, GY - 6]}>
            <Ucho x={ox + EARX + 2} y={GY} />
          </SvgPart>
        </>
      )}

      {/* ───── pasek: zbliżenie na cząsteczki ───── */}
      <rect x={sx0} y={sy0} width={sx1 - sx0} height={sy1 - sy0} rx={12} fill="rgba(255,255,255,0.035)" stroke={F.line} strokeWidth={1.2} />
      <g clipPath={`url(#${uid}-pasek)`}>
        <SvgPart id="zageszczenie" anchor={[xg + (xw1 - xg) * 0.5, sy0 + g.row * 0.5]}>
          {Array.from({ length: NB }, (_, j) => (
            <rect key={j} ref={(el) => void (bandEls.current[j] = el)} x={xg + j * bw} y={py0 - 2} width={bw + 0.5} height={py1 - py0 + 4} fill={F.accent} fillOpacity={0} />
          ))}
          <g ref={labZ} opacity={0}>
            <text x={0} y={sy0 + g.row - 7} textAnchor="middle" {...txt} fontWeight={600} fill={F.accent}>
              zagęszczenie
            </text>
          </g>
          <path ref={tickZ} d={`M-5,${py0 - 6} L5,${py0 - 6} L0,${py0 + 1} Z`} fill={F.accent} opacity={0} />
          <path ref={tickR} d={`M-5,${py1 + 6} L5,${py1 + 6} L0,${py1 - 1} Z`} fill={F.muted} opacity={0} />
          <g ref={labR} opacity={0}>
            <text x={0} y={sy1 - 8} textAnchor="middle" {...txt} fill={F.muted}>
              rozrzedzenie
            </text>
          </g>
        </SvgPart>

        <SvgPart id="powietrze" anchor={[xg + (klosz ? (xw1 - xg) * 0.5 : Ltot * 0.38), cyMid + (py1 - py0) * 0.3]}>
          <rect x={xg} y={py0} width={(klosz ? xw1 : xe) - xg} height={py1 - py0} fill="transparent" />
          {pts.map((q, i) =>
            q.reg === 0 && !q.hi ? (
              <circle key={i} ref={(el) => void (els.current[i] = el)} className="dk-pt" cx={q.x} cy={q.y} r={g.r} fill={F.metal} style={{ opacity: visibleRank(q) ? 0.82 : 0 }} />
            ) : null,
          )}
        </SvgPart>
        {klosz && (
          <SvgPart id="otoczenie" anchor={[xw2 + (xe - xw2) * 0.5, cyMid + (py1 - py0) * 0.3]}>
            <rect x={xw2} y={py0} width={xe - xw2} height={py1 - py0} fill="transparent" />
            {pts.map((q, i) =>
              q.reg === 1 && !q.hi ? <circle key={i} ref={(el) => void (els.current[i] = el)} cx={q.x} cy={q.y} r={g.r} fill={F.metal} opacity={0.82} /> : null,
            )}
          </SvgPart>
        )}

        <SvgPart id="czasteczka" anchor={hiPts[0] ? [hiPts[0].q.x, hiPts[0].q.y - 30] : undefined}>
          {hiPts.map(({ q, i }) => (
            <g key={i} className="dk-pt" style={{ opacity: visibleRank(q) ? 1 : 0 }}>
              <line x1={q.x} y1={q.y} x2={q.x} y2={py1 - 8} stroke={F.cold} strokeWidth={1.4} strokeDasharray="3 4" opacity={0.7} />
              <path d={`M${q.x - 5},${py1} L${q.x},${py1 - 8} L${q.x + 5},${py1} Z`} fill={F.cold} />
              <circle ref={(el) => void (els.current[i] = el)} cx={q.x} cy={q.y} r={g.r * 1.9} fill={F.cold} stroke={F.ink} strokeWidth={1.6} />
            </g>
          ))}
        </SvgPart>

        {/* źródło: czasza dzwonka albo membrana głośnika */}
        <SvgPart id={klosz ? "dzwonek" : "zrodlo"} anchor={klosz ? undefined : [sx0 + 26, py0 + 22]}>
          {!klosz && (
            <g>
              <rect x={sx0 + 5} y={cyMid - 20} width={13} height={40} rx={3} fill="#4b4e7a" stroke={F.line} strokeWidth={1} />
              <path d={`M${sx0 + 18},${cyMid - 11} L${xg - 9},${py0 + 4} V${py1 - 4} L${sx0 + 18},${cyMid + 11} Z`} stroke={F.metal} strokeWidth={2} strokeLinejoin="round" strokeOpacity={0.55} fill="rgba(185,192,230,0.08)" />
            </g>
          )}
          <g ref={slabEl}>
            {klosz ? (
              <rect x={xg - 30} y={py0 - 2} width={30} height={py1 - py0 + 4} fill={F.copper} stroke="#8a5334" strokeWidth={1.5} />
            ) : (
              <rect x={xg - 9} y={py0 + 1} width={9} height={py1 - py0 - 2} rx={3} fill={F.copper} stroke="#8a5334" strokeWidth={1.5} />
            )}
          </g>
        </SvgPart>

        {klosz && (
          <SvgPart id="klosz">
            <g ref={wallEl}>
              <rect x={xw1} y={py0 - 2} width={12} height={py1 - py0 + 4} fill="rgba(190,220,255,0.16)" stroke="rgba(214,232,255,0.7)" strokeWidth={1.5} />
            </g>
          </SvgPart>
        )}

        <SvgPart id="ucho" anchor={klosz ? undefined : [xe + 8, py0 + 22]}>
          <path d={`M${xe + 4},${cyMid - 16} H${sx1} M${xe + 4},${cyMid + 16} H${sx1}`} stroke={F.muted} strokeWidth={1.2} opacity={0.5} />
          <g ref={drumEl}>
            <rect x={xe} y={cyMid - 26} width={4.5} height={52} rx={2} fill={F.text} />
          </g>
          <Ucho x={xe + 10} y={cyMid} s={0.56} color={F.muted} />
        </SvgPart>
      </g>

      {/* uchwyt do przeciągania źródła (poza elementem, żeby przeciągnięcie nie wybierało go w „Odkrywaj”) */}
      {canDrag && (
        <g>
          <path
            d={`M${xg - 16},${py0 - g.row * 0.45} h18 m-4,-4 l4,4 l-4,4 M${xg - 16},${py0 - g.row * 0.45} m4,-4 l-4,4 l4,4`}
            stroke={F.accent}
            strokeWidth={1.8}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.9}
          />
          <rect
            x={xg - 26}
            y={py0}
            width={40}
            height={py1 - py0}
            fill="transparent"
            style={{ cursor: "ew-resize", touchAction: "none" }}
            onPointerDown={grab}
            onPointerMove={move}
            onPointerUp={drop}
            onPointerCancel={drop}
            onLostPointerCapture={drop}
            onClick={(e) => e.stopPropagation()}
          />
        </g>
      )}

      {/* strzałka: kierunek biegu fali */}
      {(() => {
        const ay = klosz ? sy0 + g.row * 0.5 : sy1 + (H - sy1) * 0.5;
        const ax0 = klosz ? xw2 + 14 : xg + 6;
        const ax1 = klosz ? xe - 8 : xg + 96;
        return (
          <SvgPart id="kierunek" anchor={klosz ? [ax0 + 8, ay] : [ax1 + 28, ay - 6]}>
            <line x1={ax0} y1={ay} x2={ax1 - 4} y2={ay} stroke={F.accent} strokeWidth={2.6} strokeLinecap="round" />
            <path d={`M${ax1 - 11},${ay - 6} L${ax1},${ay} L${ax1 - 11},${ay + 6}`} fill="none" stroke={F.accent} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
            <line x1={ax0} y1={ay} x2={ax1} y2={ay} stroke="transparent" strokeWidth={18} />
          </SvgPart>
        );
      })()}

      {/* podpisy pod paskiem */}
      {klosz &&
        (() => {
          // na wąskim ekranie napisy boczne odsuwają się od „szkła”, żeby się nie stykały
          const half = 11 * fsS * 0.33;
          const gap = 5 * fsS * 0.33 + 9;
          const cl = (xg + xw1) / 2;
          const cr = (xw2 + xe) / 2;
          const ciasno = cl + half > xw1 + 6 - gap;
          return (
            <g {...txt} fill={F.muted} textAnchor="middle">
              <text x={ciasno ? xw1 + 6 - gap : cl} y={H - 8} textAnchor={ciasno ? "end" : "middle"}>
                pod kloszem
              </text>
              <text x={xw1 + 6} y={H - 8}>
                szkło
              </text>
              <text x={ciasno ? xw1 + 6 + gap : cr} y={H - 8} textAnchor={ciasno ? "start" : "middle"}>
                na zewnątrz
              </text>
            </g>
          );
        })()}

      {/* ile słychać */}
      <g transform={klosz ? undefined : `translate(0 ${sy1 + (H - sy1) * 0.5})`}>
        {klosz ? (
          <>
            <g ref={barsEl}>
              <Poziom x={lvlX} y={lvlY} level={0} hMax={20} />
            </g>
            <text ref={wordEl} x={lvlX} y={lvlY + fsS + 2} textAnchor="middle" {...txt} fontWeight={600} fill={F.muted}>
              cisza
            </text>
          </>
        ) : (
          <>
            <g ref={barsEl}>
              <Poziom x={sx1 - 34} y={8} level={0} hMax={16} w={7} gap={3} />
            </g>
            <text ref={wordEl} x={sx1 - 66} y={0} dominantBaseline="central" textAnchor="end" {...txt} fontWeight={600} fill={F.muted}>
              cisza
            </text>
          </>
        )}
      </g>

      <PrzyciskDzwieku
        x={W - 10}
        y={8}
        h={btnH}
        fs={fsS}
        on={dzwiek}
        dostepny={ton.dostepny}
        onToggle={() => {
          if (dzwiek) {
            ton.cisza();
            setDzwiek(false);
          } else if (ton.start()) setDzwiek(true);
        }}
      />
    </SvgStage>
  );
}
