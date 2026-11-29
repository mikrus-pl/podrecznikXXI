/**
 * Autonomiczny układ nerwowy: „gaz” i „hamulec” (2D, SVG) – trzy widoki tej samej sceny.
 *
 * „uklad”: schematyczna sylwetka z mózgiem, rdzeniem kręgowym i dwiema drogami do narządów:
 *   część współczulna (gaz, bursztynowa) – łańcuch zwojów wzdłuż rdzenia i gałęzie do narządów,
 *   część przywspółczulna (hamulec, niebieska) – nerw błędny z pnia mózgu i gałęzie do oka i ślinianek.
 *   Po prawej powiększone narządy z tabeli lekcji (źrenice, ślina, oskrzela i oddech, serce, trawienie, pot
 *   na dłoniach) i ich stan. Gaz: źrenice szersze, mniej śliny, oskrzela szersze i szybszy oddech, serce szybciej,
 *   trawienie spowolnione, wilgotne dłonie, nadnercza wyrzucają adrenalinę. Hamulec: odwrotnie (pot – wyłącznie
 *   część współczulna, więc przy hamulcu po prostu znika). Po zmianie trybu impulsy jeden raz biegną właściwą drogą.
 * „oddech”: klatka piersiowa w zbliżeniu i oś czasu oddechu 4–6 (wdech 4 s, wydech 6 s, dwa oddechy w czasie
 *   rzeczywistym – można oddychać razem ze sceną). Przy wydechu nerw błędny niesie do serca sygnał „zwolnij”,
 *   więc kolejne uderzenia serca przychodzą rzadziej (znaczniki na osi). Odstępy uderzeń są umowne.
 * „substancje”: mała sylwetka (gdzie działa substancja) i lupa (jak działa) – tylko to, co mówi lekcja:
 *   kofeina – zajmuje receptory adenozyny i blokuje sygnał zmęczenia, choć adenozyny przybywa;
 *   nikotyna – zwęża naczynie, przyspiesza serce, mięśnie dostają mniej tlenu;
 *   aerozol – dym lub aerozol unieruchamia rzęski oskrzeli, śluz z pyłem zalega;
 *   alkohol – sygnał oko → mózg → ręka biegnie wolniej (dłuższy czas reakcji), wątroba rozkłada etanol.
 *
 * Elementy (id → YAML `parts`):
 *   uklad: "mozg", "wspolczulna", "przywspolczulna", "nadnercza", "zrenice", "slinianki", "oskrzela", "serce",
 *          "trawienie", "pot";
 *   oddech: "pluca", "przywspolczulna", "serce", "rytm";
 *   substancje: "receptory", "adenozyna", "kofeina" | "naczynie", "serce", "tlen" | "rzeski", "sluz", "aerozol" |
 *          "impuls", "mozdzek", "watroba".
 *   Wybranie elementu z innego widoku (albo innej substancji) samo przełącza rysunek.
 * Stan (`controls` / `state` / `params`):
 *   widok ("uklad")       – "uklad" | "oddech" | "substancje",
 *   tryb ("gaz")          – "gaz" | "hamulec" | "obie" (obie drogi bez przewagi – mapa na początek),
 *   oddychaj (false)      – oddech 4–6 trwa (przycisk w scenie: start / pauza / dalej / jeszcze raz),
 *   substancja ("kofeina")– "kofeina" | "nikotyna" | "aerozol" | "alkohol",
 *   dziala (false)        – substancja działa (porównanie: bez substancji / z substancją),
 *   adenozyna (4)         – ile cząsteczek adenozyny zebrało się w mózgu (0–8; rano mało, wieczorem dużo),
 *   odtwarzaj (false)     – ruch w lupie (rzęski, przepływ krwi, wędrówka impulsu); bez niego rysunek stoi,
 *   uklad ("auto")        – "waski" | "szeroki" wymusza szerokość rysunku.
 * Rysunek jest schematem: proporcje narządów, odstępy uderzeń serca i czasy przewodzenia są umowne.
 */
import { useEffect, useId, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp, useStageAspect } from "./svg-wspolne";

/* ───────────────────────── kolory i miary ───────────────────────── */

const C_GAZ = B.sun; // część współczulna, adrenalina
const C_HAM = B.cyan; // część przywspółczulna, nerw błędny
const C_ADENO = B.violet;
const C_KOF = "#c99a6b"; // kofeina – kolor kawy
const C_SMOKE = "#a3a1b3";
const C_BLOOD = "#d27a88";
const C_O2 = B.mint;
const C_GERM = B.pink;
const C_NEURON = "#9fb4ec";
const C_MUCUS = "#cdbb7e";
const EDGE = "rgba(255,255,255,0.2)";
const FILL = "rgba(255,255,255,0.06)";
const HALO = "#141226";

const H = 640;
/** napisy: przy szerokości 600 jednostek na telefonie (ok. 340 px) 24 j. ≈ 13,6 px, 23 j. ≈ 13 px */
const F = 24;
const FS = 23;

/* ───────────────────────── krzywe (nerwy, drogi sygnału) ───────────────────────── */

/** [x0, y0, c1x, c1y, c2x, c2y, x1, y1, …] – ciąg krzywych Béziera trzeciego stopnia */
type Curve = number[];
const dOf = (c: Curve) => {
  let d = `M${c[0]} ${c[1]}`;
  for (let i = 2; i + 5 < c.length; i += 6) d += ` C${c[i]} ${c[i + 1]} ${c[i + 2]} ${c[i + 3]} ${c[i + 4]} ${c[i + 5]}`;
  return d;
};
function ptOn(c: Curve, f: number): [number, number] {
  const n = (c.length - 2) / 6;
  const u = clamp(f, 0, 1) * n;
  const k = Math.min(n - 1, Math.floor(u));
  const t = u - k;
  const i = 6 * k;
  const m = 1 - t;
  const a = m * m * m;
  const b = 3 * m * m * t;
  const cc = 3 * m * t * t;
  const d = t * t * t;
  return [a * c[i]! + b * c[i + 2]! + cc * c[i + 4]! + d * c[i + 6]!, a * c[i + 1]! + b * c[i + 3]! + cc * c[i + 5]! + d * c[i + 7]!];
}

/* ───────────────────────── sylwetka (współrzędne ciała: oś x = 0, głowa u góry) ───────────────────────── */

const TORSO =
  "M-20 146 C-58 148 -98 152 -106 180 C-114 210 -102 330 -94 420 C-90 470 -86 520 -84 556 L84 556 C86 520 90 470 94 420 C102 330 114 210 106 180 C98 152 58 148 20 146 Z";
const ARM = (s: number) => `M${s * 104} 186 C${s * 118} 230 ${s * 124} 320 ${s * 126} 444`;
const BRAIN = "M-38 50 C-42 26 -22 12 0 12 C22 12 42 26 38 50 C36 64 22 72 0 72 C-22 72 -36 64 -38 50 Z";
const SULCI = "M-26 34 C-18 28 -10 38 -2 30 M6 26 C14 34 22 26 30 36 M-28 52 C-18 46 -8 58 4 50 M10 56 C18 50 24 58 32 52";
const BRONCHI = "M0 150 V196 M0 196 C-6 208 -20 214 -32 226 L-46 254 M-32 226 L-28 264 M0 196 C6 208 20 214 32 226 L46 254 M32 226 L28 264";
const HEART = "M0 20 C-22 6 -26 -10 -14 -18 C-6 -23 0 -18 0 -12 C0 -18 6 -23 14 -18 C26 -10 22 6 0 20 Z";
const LIVER = "M-88 336 C-62 326 -12 328 8 336 C0 354 -30 370 -62 370 C-82 368 -92 354 -88 336 Z";
const STOMACH = "M22 334 C40 328 66 336 64 358 C62 384 36 392 20 382 C10 376 14 366 22 364 C34 362 38 352 32 346 C28 342 22 340 22 334 Z";
const GUT = "M-42 452 H42 a10 10 0 0 1 0 20 H-42 a10 10 0 0 0 0 20 H42 a10 10 0 0 1 0 20 H-42";
const DROP = "M0 -9 C3 -4 6 0 6 3 A6 6 0 0 1 -6 3 C-6 0 -3 -4 0 -9 Z";

/** część współczulna: łańcuch zwojów wzdłuż rdzenia (x = −11) i gałęzie do narządów */
const S_BRANCH: Record<string, Curve> = {
  zrenice: [-11, 154, -24, 142, -30, 112, -20, 94],
  slinianki: [-11, 160, -22, 152, -30, 132, -31, 117],
  oskrzela: [-11, 214, -18, 218, -26, 224, -34, 232],
  serce: [-11, 256, -2, 262, 6, 270, 10, 278],
  trawienie: [-11, 332, 2, 334, 16, 342, 26, 350],
  jelito: [-11, 424, -14, 436, -18, 446, -22, 458],
  nadnerczeL: [-11, 392, -22, 392, -32, 390, -42, 388],
  nadnerczeP: [-11, 398, 8, 402, 28, 396, 42, 388],
  pot: [-11, 176, -46, 176, -90, 182, -104, 204, -114, 240, -122, 320, -126, 452],
};
/** część przywspółczulna: nerw błędny z pnia mózgu (x ≈ 12) i nerwy czaszkowe do oka i ślinianki */
const VAGUS: Curve = [6, 112, 12, 140, 14, 172, 12, 204, 12, 260, 12, 340, 12, 428];
const H_BRANCH: Record<string, Curve> = {
  zrenice: [2, 96, 8, 92, 14, 90, 19, 90],
  slinianki: [3, 106, 12, 110, 22, 112, 30, 111],
  oskrzela: [12, 214, 20, 218, 28, 224, 34, 232],
  serce: [12, 250, 16, 258, 18, 266, 18, 274],
  trawienie: [12, 330, 18, 336, 24, 342, 30, 348],
  jelito: [12, 424, 14, 436, 18, 446, 22, 458],
};

interface Look {
  /** 1 = przewaga gazu, 0 = przewaga hamulca */
  b: number;
  /** jasność dróg: współczulnej i przywspółczulnej (0…1) */
  litS: number;
  litH: number;
  /** wypełnienie płuc przy oddechu (0…1) i „puls” serca (0…1) */
  vol: number;
  beat: number;
  /** postęp jednorazowej wędrówki impulsów (0…1) albo −1; która droga */
  imp: number;
  impSys: "S" | "H" | null;
  /** impulsy płynące nerwem błędnym do serca podczas wydechu (faza 0…1) albo −1 */
  vagusFlow: number;
  /** podświetlone narządy (widok substancji) */
  hl?: ReadonlySet<string>;
  /** rysować drogi nerwowe */
  nerves: boolean;
  /** które narządy są klikalne (SvgPart) i gdzie stoją ich znaczniki; null – rysunek bez części */
  parts: ReadonlySet<string> | null;
  anchors?: Record<string, [number, number]>;
}

function Organ({ id, look, children }: { id: string; look: Look; children: ReactNode }) {
  const on = !!look.parts?.has(id);
  const anchor = look.anchors?.[id];
  return on ? (
    <SvgPart id={id} anchor={anchor}>
      {children}
    </SvgPart>
  ) : (
    <g pointerEvents="none">{children}</g>
  );
}

/** Sylwetka z narządami w układzie współrzędnych ciała (szer. ok. 280, wys. 560). */
function Body({ look }: { look: Look }) {
  const { b, litS, litH, vol, beat, imp, impSys, vagusFlow, hl, nerves } = look;
  // płuca: w widoku „uklad” to część „oskrzela” (oskrzela i oddech), w widoku „oddech” – „pluca”
  const lungId = look.parts?.has("pluca") ? "pluca" : "oskrzela";
  const hi = (id: string) => !!hl?.has(id);
  const ring = (id: string) => (hi(id) ? { stroke: B.accent, strokeWidth: 3.5 } : { stroke: EDGE, strokeWidth: 1.5 });
  const pupil = 1.4 + 2.4 * b;
  const wb = 3.5 + 3.5 * b;
  const lungS = 1 + 0.1 * vol;
  const sweat = b;
  const adrenal = b;

  const strokeS = (o: number) => ({ stroke: C_GAZ, strokeOpacity: o, strokeWidth: 2.6, fill: "none", strokeLinecap: "round" as const });
  const strokeH = (o: number) => ({ stroke: C_HAM, strokeOpacity: o, strokeWidth: 2.6, fill: "none", strokeLinecap: "round" as const });

  // jednorazowe impulsy po zmianie trybu: trzy kropki na każdej gałęzi, jedna za drugą
  const dots: ReactNode[] = [];
  if (nerves && imp >= 0 && imp < 1 && impSys) {
    const branches = impSys === "S" ? Object.values(S_BRANCH) : [VAGUS, ...Object.values(H_BRANCH)];
    const col = impSys === "S" ? C_GAZ : C_HAM;
    branches.forEach((c, bi) =>
      [0, 0.18, 0.36].forEach((lag, k) => {
        const f = (imp - lag) / 0.62;
        if (f <= 0 || f >= 1) return;
        const [x, y] = ptOn(c, f);
        dots.push(<circle key={`${bi}-${k}`} cx={x} cy={y} r={4.2} fill={col} />);
      }),
    );
  }

  return (
    <g>
      {/* tło sylwetki */}
      <g pointerEvents="none">
        <path d={ARM(-1)} stroke="rgba(255,255,255,0.06)" strokeWidth={28} strokeLinecap="round" fill="none" />
        <path d={ARM(1)} stroke="rgba(255,255,255,0.06)" strokeWidth={28} strokeLinecap="round" fill="none" />
        <path d={TORSO} fill="rgba(255,255,255,0.045)" stroke="rgba(255,255,255,0.13)" strokeWidth={1.5} />
        <rect x={-15} y={110} width={30} height={40} fill="rgba(255,255,255,0.045)" />
        <ellipse cx={0} cy={64} rx={48} ry={56} fill="#1c1a30" stroke="rgba(255,255,255,0.13)" strokeWidth={1.5} />
        {/* rdzeń kręgowy */}
        <line x1={0} y1={112} x2={0} y2={440} stroke="rgba(255,255,255,0.16)" strokeWidth={7} strokeLinecap="round" />
      </g>

      {/* mózg i pień mózgu */}
      <Organ id="mozg" look={look}>
        <path d={BRAIN} fill={hi("mozg") ? "rgba(200,242,87,0.12)" : "rgba(255,255,255,0.08)"} {...ring("mozg")} />
        <path d={SULCI} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} />
        <line x1={0} y1={66} x2={0} y2={112} stroke="rgba(255,255,255,0.24)" strokeWidth={7} strokeLinecap="round" />
      </Organ>

      {/* płuca i oskrzela */}
      <Organ id={lungId} look={look}>
        {[-1, 1].map((sx) => (
          <ellipse
            key={sx}
            cx={sx * 52}
            cy={246}
            rx={34}
            ry={62}
            transform={`translate(${sx * 52} 246) scale(${lungS.toFixed(3)}) translate(${-sx * 52} -246)`}
            fill={hi("pluca") ? "rgba(200,242,87,0.1)" : FILL}
            {...ring("pluca")}
          />
        ))}
        <path d={BRONCHI} stroke="#d9d7ea" strokeOpacity={0.75} strokeWidth={wb} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Organ>

      {/* przepona */}
      <path d={`M-98 ${326 + 8 * vol} Q0 ${304 + 8 * vol} 98 ${326 + 8 * vol}`} stroke="rgba(255,255,255,0.14)" strokeWidth={2} fill="none" pointerEvents="none" />

      {/* serce */}
      <Organ id="serce" look={look}>
        <g transform={`translate(18 286) rotate(-12) scale(${(1 + 0.14 * beat).toFixed(3)})`}>
          <path d={HEART} fill={C_BLOOD} fillOpacity={0.45} stroke={hi("serce") ? B.accent : C_BLOOD} strokeWidth={hi("serce") ? 3.5 : 2} />
        </g>
      </Organ>

      {/* wątroba (bez części – tylko podświetlenie w widoku substancji) */}
      <path d={LIVER} fill="rgba(170,120,110,0.28)" {...ring("watroba")} pointerEvents="none" />

      {/* żołądek i jelita */}
      <Organ id="trawienie" look={look}>
        <path d={STOMACH} fill={FILL} stroke={EDGE} strokeWidth={1.5} />
        <path d={GUT} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        <path d={GUT} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        {/* ruchy robaczkowe – tylko przy hamulcu */}
        <g stroke="#d9d7ea" strokeOpacity={0.7 * (1 - b)} strokeWidth={2} fill="none" strokeLinecap="round">
          <path d="M30 360 q6 -5 12 0 t12 0" />
          <path d="M-30 482 q6 -5 12 0 t12 0" />
          <path d="M10 502 q6 -5 12 0 t12 0" />
        </g>
      </Organ>

      {/* nerki i nadnercza */}
      <Organ id="nadnercza" look={look}>
        {[-1, 1].map((sx) => (
          <g key={sx}>
            <ellipse cx={sx * 46} cy={404} rx={11} ry={18} fill={FILL} stroke={EDGE} strokeWidth={1.5} />
            <path d={`M${sx * 46 - 12} 390 Q${sx * 46} 374 ${sx * 46 + 12} 390 Z`} fill={C_GAZ} fillOpacity={0.18 + 0.6 * adrenal} stroke={C_GAZ} strokeWidth={1.5} />
          </g>
        ))}
        {/* adrenalina do krwi */}
        {adrenal > 0.5 &&
          [
            [-58, 372],
            [-40, 362],
            [-26, 376],
            [36, 364],
            [56, 370],
            [28, 378],
          ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.4} fill={C_GAZ} opacity={clamp((adrenal - 0.5) * 2, 0, 1)} />)}
      </Organ>

      {/* oczy i źrenice */}
      <Organ id="zrenice" look={look}>
        {[-19, 19].map((x) => (
          <g key={x}>
            <path d={`M${x - 11} 88 Q${x} 80 ${x + 11} 88 Q${x} 96 ${x - 11} 88 Z`} fill="#e9e7f5" fillOpacity={0.85} />
            <circle cx={x} cy={88} r={4.6} fill="#7e7aa6" />
            <circle cx={x} cy={88} r={pupil} fill="#0b0a16" />
          </g>
        ))}
      </Organ>

      {/* usta i ślinianki */}
      <Organ id="slinianki" look={look}>
        <path d="M-11 106 Q0 112 11 106" stroke={B.muted} strokeWidth={2.2} strokeLinecap="round" fill="none" />
        {[-31, 31].map((x) => (
          <ellipse key={x} cx={x} cy={111} rx={7} ry={5} fill={FILL} stroke={EDGE} strokeWidth={1.5} />
        ))}
      </Organ>

      {/* dłonie i pot */}
      <Organ id="pot" look={look}>
        {[-1, 1].map((sx) => (
          <g key={sx}>
            <ellipse cx={sx * 127} cy={470} rx={15} ry={22} fill="#24223a" stroke={EDGE} strokeWidth={1.5} />
            {sweat > 0.05 &&
              [
                [-4, 462],
                [6, 476],
                [-3, 486],
              ].map(([dx, y], i) => <path key={i} d={DROP} transform={`translate(${sx * 127 + dx!} ${y}) scale(0.62)`} fill="#e9e7f5" opacity={0.85 * sweat} />)}
          </g>
        ))}
      </Organ>

      {/* drogi nerwowe */}
      {nerves && (
        <>
          <Organ id="wspolczulna" look={look}>
            <line x1={-11} y1={150} x2={-11} y2={430} {...strokeS(0.35 + 0.65 * litS)} strokeWidth={3} />
            {Array.from({ length: 15 }, (_, i) => (
              <circle key={i} cx={-11} cy={152 + i * 19.5} r={3.6} fill={C_GAZ} fillOpacity={0.3 + 0.7 * litS} />
            ))}
            {Object.entries(S_BRANCH).map(([k, c]) => (
              <path key={k} d={dOf(c)} {...strokeS(0.25 + 0.75 * litS)} />
            ))}
          </Organ>
          <Organ id="przywspolczulna" look={look}>
            <path d={dOf(VAGUS)} {...strokeH(0.35 + 0.65 * litH)} strokeWidth={3} />
            {Object.entries(H_BRANCH).map(([k, c]) => (
              <path key={k} d={dOf(c)} {...strokeH(0.25 + 0.75 * litH)} />
            ))}
            {vagusFlow >= 0 &&
              [0, 0.33, 0.66].map((lag) => {
                const f = (vagusFlow + lag) % 1;
                // z pnia mózgu nerwem błędnym do odejścia gałęzi sercowej, potem do serca
                const [x, y] = f < 0.7 ? ptOn(VAGUS, (f / 0.7) * 0.36) : ptOn(H_BRANCH.serce!, (f - 0.7) / 0.3);
                return <circle key={lag} cx={x} cy={y} r={4.2} fill={C_HAM} />;
              })}
          </Organ>
          <g pointerEvents="none">{dots}</g>
        </>
      )}
    </g>
  );
}

/* ───────────────────────── pomocniki ───────────────────────── */

/** Czas (s) od zmiany `key`: rośnie od 0 do `maxT` i staje. Przy pierwszym wyświetleniu i bez ruchu – od razu `maxT`. */
function useOneShot(active: boolean, maxT: number, key: string) {
  const [st, setSt] = useState({ key, t: maxT });
  const last = useRef(key);
  useEffect(() => {
    if (key === last.current) return;
    last.current = key;
    if (!active) {
      setSt({ key, t: maxT });
      return;
    }
    let raf = 0;
    let t0 = -1;
    let prev = 0;
    const tick = (now: number) => {
      if (t0 < 0) t0 = now;
      const e = Math.max(0, (now - t0) / 1000);
      if (e >= maxT) {
        setSt({ key, t: maxT });
        return;
      }
      if (now - prev > 30) {
        prev = now;
        setSt({ key, t: e });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, maxT, key]);
  if (!active) return maxT;
  return st.key === key ? st.t : 0;
}

/** Zegar pętli (s) – płynie tylko, gdy `active`; po wyłączeniu staje w miejscu. */
function useLoopTime(active: boolean) {
  const [t, setT] = useState(0);
  const base = useRef(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let t0 = -1;
    let prev = 0;
    const start = base.current;
    const tick = (now: number) => {
      if (t0 < 0) t0 = now;
      const e = start + Math.max(0, (now - t0) / 1000);
      base.current = e;
      if (now - prev > 30) {
        prev = now;
        setT(e);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  return t;
}

/** Czy rysunek jest na ekranie – pętle ruchu mają sens tylko wtedy, gdy ktoś patrzy. */
function useVisible(ref: RefObject<Element | null>) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e?.isIntersecting ?? false), { rootMargin: "80px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

function Btn({ x, y, w, h, label, color, on, onClick }: { x: number; y: number; w: number; h: number; label: string; color: string; on?: boolean; onClick(): void }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={on}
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
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={color} fillOpacity={on ? 0.24 : 0.07} stroke={color} strokeOpacity={on ? 1 : 0.6} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + F * 0.36} textAnchor="middle" fontSize={F} fontWeight={700} fill={on ? B.text : color} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

const T = ({ x, y, children, size = F, color = B.text, bold, anchor = "start", halo }: { x: number; y: number; children: ReactNode; size?: number; color?: string; bold?: boolean; anchor?: "start" | "middle" | "end"; halo?: boolean }) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fill={color}
    fontWeight={bold ? 700 : 400}
    textAnchor={anchor}
    fontFamily={FONT}
    pointerEvents="none"
    {...(halo ? { paintOrder: "stroke", stroke: HALO, strokeWidth: 6, strokeLinejoin: "round" as const } : {})}
  >
    {children}
  </text>
);

/* ───────────────────────── widok 1: gaz i hamulec ───────────────────────── */

const ROWS = [
  { id: "zrenice", name: "źrenice", gaz: "rozszerzone", ham: "zwężone", at: [19, 88] },
  { id: "slinianki", name: "ślinianki", gaz: "mniej śliny", ham: "więcej śliny", at: [31, 111] },
  { id: "oskrzela", name: "oskrzela i oddech", gaz: "szersze · szybciej", ham: "węższe · głębiej", at: [80, 232] },
  { id: "serce", name: "serce", gaz: "bije szybciej", ham: "bije wolniej", at: [40, 286] },
  { id: "trawienie", name: "trawienie", gaz: "spowolnione", ham: "pobudzone", at: [64, 360] },
  { id: "pot", name: "pot na dłoniach", gaz: "wilgotne dłonie", ham: "dłonie suche", at: [140, 470] },
] as const;

function RowGlyph({ id, b, x, y }: { id: string; b: number; x: number; y: number }) {
  const g = (children: ReactNode) => <g transform={`translate(${x} ${y})`}>{children}</g>;
  switch (id) {
    case "zrenice":
      return g(
        <>
          <path d="M-28 0 Q0 -20 28 0 Q0 20 -28 0 Z" fill="#e9e7f5" fillOpacity={0.85} />
          <circle r={12} fill="#7e7aa6" />
          <circle r={4 + 6 * b} fill="#0b0a16" />
          <circle cx={3} cy={-4} r={2} fill="#fff" opacity={0.8} />
        </>,
      );
    case "slinianki":
      return g(
        <>
          {[-14, 0, 14].map((dx, i) => (
            <path key={i} d={DROP} transform={`translate(${dx} ${i === 1 ? -4 : 6}) scale(1.35)`} fill="#e9e7f5" opacity={clamp((1 - b) * 3 - i + 0.15, 0.12, 0.9)} />
          ))}
        </>,
      );
    case "oskrzela":
      return g(
        <path
          d="M0 -22 V-4 M0 -4 C-4 4 -12 8 -18 14 L-24 24 M-18 14 L-14 26 M0 -4 C4 4 12 8 18 14 L24 24 M18 14 L14 26"
          stroke="#d9d7ea"
          strokeOpacity={0.85}
          strokeWidth={3 + 4.5 * b}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />,
      );
    case "serce": {
      // pasek EKG: im szybciej bije serce, tym więcej uderzeń mieści się w tym samym czasie
      const n = b > 0.66 ? 4 : b < 0.34 ? 2 : 3;
      let d = "M-30 6";
      for (let i = 0; i < n; i++) {
        const cx = -30 + ((i + 0.5) * 60) / n;
        d += ` L${(cx - 5).toFixed(1)} 6 L${(cx - 2).toFixed(1)} -14 L${(cx + 2).toFixed(1)} 18 L${(cx + 5).toFixed(1)} 6`;
      }
      d += " L30 6";
      return g(<path d={d} stroke={C_BLOOD} strokeWidth={2.6} fill="none" strokeLinejoin="round" strokeLinecap="round" />);
    }
    case "trawienie":
      return g(
        <>
          <path d="M-18 -16 C0 -22 26 -12 24 8 C22 26 -2 28 -14 20 C-22 14 -16 6 -8 6 C2 6 4 -4 -2 -8 C-8 -12 -18 -10 -18 -16 Z" fill={FILL} stroke={EDGE} strokeWidth={1.5} />
          <path d="M-4 -2 q5 -4 10 0 t10 0" stroke="#d9d7ea" strokeOpacity={0.85 * (1 - b) + 0.05} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          <path d="M-8 14 q5 -4 10 0 t10 0" stroke="#d9d7ea" strokeOpacity={0.85 * (1 - b) + 0.05} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </>,
      );
    default:
      return g(
        <>
          <path d="M-14 22 C-18 10 -18 -4 -14 -14 L-10 -24 M-14 -14 C-10 -8 -6 -4 -4 -2 M-4 -2 L-2 -26 M-4 -2 L6 -26 M-2 0 L14 -20 M2 6 L20 -8 M2 6 C10 14 8 22 -14 22" stroke={B.muted} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {[
            [-8, 6],
            [4, 12],
            [-10, -6],
          ].map(([dx, dy], i) => (
            <path key={i} d={DROP} transform={`translate(${dx} ${dy}) scale(0.8)`} fill="#e9e7f5" opacity={0.9 * b} />
          ))}
        </>,
      );
  }
}

function Uklad({ W, tryb, look, setTryb, onBreath }: { W: number; tryb: string; look: Look; setTryb(v: string): void; onBreath(): void }) {
  const s = 0.86;
  const ox = Math.max(0, Math.round((W - 720) / 2));
  const bx = ox + 16 + 140 * s;
  const by = 6;
  const P = (x: number, y: number): [number, number] => [bx + s * x, by + s * y];
  const colX = ox + 16 + 280 * s + 18;
  const rowY = (i: number) => 104 + i * 70;
  const b = look.b;
  const sys = b > 0.66 ? "gaz" : b < 0.34 ? "ham" : null;
  const head = tryb === "gaz" ? "minuta przed występem" : tryb === "hamulec" ? "spacer w parku" : "dwie drogi do narządów";
  const headColor = tryb === "gaz" ? C_GAZ : tryb === "hamulec" ? C_HAM : B.muted;
  const bw = (W - 32 - 24) / 3;
  const by0 = 566;

  return (
    <>
      <g transform={`translate(${bx} ${by}) scale(${s})`}>
        <Body look={look} />
      </g>
      {/* adrenalina – napis poza skalowaną grupą, żeby nie malał */}
      {b > 0.5 && (
        <T x={P(0, 436)[0]} y={P(0, 436)[1]} anchor="middle" size={FS} color={C_GAZ} bold halo>
          adrenalina
        </T>
      )}

      {/* nagłówek: sytuacja */}
      <T x={colX} y={50} color={headColor} bold>
        {head}
      </T>

      {/* narządy w powiększeniu */}
      {ROWS.map((r, i) => {
        const yc = rowY(i);
        const [ax, ay] = P(r.at[0], r.at[1]);
        const state = sys === "gaz" ? r.gaz : sys === "ham" ? r.ham : "";
        return (
          <g key={r.id}>
            <path d={`M${ax.toFixed(1)} ${ay.toFixed(1)} L${colX - 8} ${yc}`} stroke={B.line} strokeWidth={1.5} fill="none" pointerEvents="none" />
            <circle cx={ax} cy={ay} r={3} fill={B.muted} pointerEvents="none" />
            <SvgPart id={r.id} anchor={[colX + 8, yc - 22]}>
              <rect x={colX - 6} y={yc - 32} width={W - colX - 10 - ox} height={64} rx={14} fill="transparent" />
              <RowGlyph id={r.id} b={b} x={colX + 32} y={yc} />
              <T x={colX + 76} y={yc - 6} bold>
                {r.name}
              </T>
              <T x={colX + 76} y={yc + 22} size={FS} color={sys === "gaz" ? C_GAZ : sys === "ham" ? C_HAM : B.dim}>
                {state || "…"}
              </T>
            </SvgPart>
          </g>
        );
      })}

      {/* legenda dróg */}
      <g pointerEvents="none">
        <line x1={ox + 16} x2={ox + 44} y1={506} y2={506} stroke={C_GAZ} strokeWidth={4} strokeLinecap="round" />
        <T x={ox + 54} y={514} size={FS} color={B.muted}>
          gaz – część współczulna
        </T>
        <line x1={ox + 16} x2={ox + 44} y1={536} y2={536} stroke={C_HAM} strokeWidth={4} strokeLinecap="round" />
        <T x={ox + 54} y={544} size={FS} color={B.muted}>
          hamulec – część przywspółczulna
        </T>
      </g>

      {/* pedały i oddech */}
      <Btn x={16} y={by0} w={bw} h={62} label="Gaz" color={C_GAZ} on={tryb === "gaz"} onClick={() => setTryb("gaz")} />
      <Btn x={16 + bw + 12} y={by0} w={bw} h={62} label="Hamulec" color={C_HAM} on={tryb === "hamulec"} onClick={() => setTryb("hamulec")} />
      <Btn x={16 + 2 * (bw + 12)} y={by0} w={bw} h={62} label="Oddech 4–6" color={B.accent} onClick={onBreath} />
    </>
  );
}

/* ───────────────────────── widok 2: oddech 4–6 ───────────────────────── */

const INH = 4;
const EXH = 6;
const CYCLE = INH + EXH;
const N_CYCLES = 2;
const BREATH_T = CYCLE * N_CYCLES;
/** odstęp między uderzeniami serca (s, umowny): przy wdechu krótszy, przy wydechu – po sygnale nerwu błędnego – dłuższy */
function beatGap(t: number) {
  const ph = t % CYCLE;
  const ex = smooth(clamp((ph - INH) / 0.8, 0, 1)) * (1 - smooth(clamp((ph - (CYCLE - 0.5)) / 0.5, 0, 1)));
  return lerp(0.72, 1.0, ex);
}
const BEATS = (() => {
  const out: number[] = [];
  for (let t = 0.3; t < BREATH_T; t += beatGap(t)) out.push(t);
  return out;
})();
/** wypełnienie płuc 0…1 */
function lungVol(t: number) {
  const ph = t % CYCLE;
  return ph < INH ? smooth(ph / INH) : 1 - smooth((ph - INH) / EXH);
}

function Oddech({ W, t, playing, canPlay, onPlay, onBack, uid }: { W: number; t: number; playing: boolean; canPlay: boolean; onPlay(): void; onBack(): void; uid: string }) {
  const done = t >= BREATH_T - 1e-6;
  const started = t > 0;
  const tc = done ? BREATH_T - 1e-3 : t;
  const ph = tc % CYCLE;
  const inhale = ph < INH;
  const cycleNo = Math.min(N_CYCLES, Math.floor(tc / CYCLE) + 1);
  const exhaleOn = started && !done && !inhale ? 1 : 0;
  const lastBeat = BEATS.filter((x) => x <= t).pop();
  const beat = started && !done && lastBeat !== undefined ? Math.exp(-(t - lastBeat) / 0.12) : 0;
  const look: Look = {
    b: 0.5,
    litS: 0.1,
    litH: started && !done ? 0.25 + 0.75 * exhaleOn : 0.6,
    vol: started && !done ? lungVol(t) : 0,
    beat,
    imp: -1,
    impSys: null,
    vagusFlow: exhaleOn && playing ? (t * 0.9) % 1 : -1,
    nerves: true,
    parts: ODDECH_PARTS,
    anchors: { pluca: [-92, 214], przywspolczulna: [44, 160], serce: [62, 300] },
  };
  const s = 1.12;
  const bx = Math.min(W * 0.3, 210);
  const by = 2;
  const rx = bx + 132;
  const remain = inhale ? Math.ceil(INH - ph - 1e-6) : Math.ceil(CYCLE - ph - 1e-6);

  // oś czasu jednego oddechu
  const tx0 = 24;
  const tx1 = W - 24;
  const TX = (x: number) => tx0 + (x / CYCLE) * (tx1 - tx0);
  const cyc0 = (cycleNo - 1) * CYCLE;
  const beatsNow = BEATS.filter((x) => x >= cyc0 && x < cyc0 + CYCLE);
  const ty = 452;
  const playLabel = !canPlay ? "" : playing ? "Pauza" : done ? "Jeszcze raz" : started ? "Dalej" : "Oddychaj ze mną";

  return (
    <>
      <defs>
        <clipPath id={`${uid}-klatka`}>
          <rect x={0} y={0} width={rx - 6} height={368} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-klatka)`}>
        <g transform={`translate(${bx} ${by}) scale(${s})`}>
          <Body look={look} />
        </g>
      </g>

      {/* faza oddechu i odliczanie */}
      <g pointerEvents="none">
        {!canPlay ? (
          <>
            <T x={rx} y={70} bold size={30}>
              wdech 4 s
            </T>
            <T x={rx} y={112} bold size={30} color={C_HAM}>
              wydech 6 s
            </T>
            <T x={rx} y={160} size={FS} color={B.muted}>
              powtarzaj 1–2 minuty
            </T>
          </>
        ) : !started ? (
          <>
            <T x={rx} y={70} bold size={30}>
              oddech 4–6
            </T>
            <T x={rx} y={112} size={FS} color={B.muted}>
              wdech nosem 4 s,
            </T>
            <T x={rx} y={142} size={FS} color={B.muted}>
              powolny wydech 6 s
            </T>
          </>
        ) : done ? (
          <>
            <T x={rx} y={70} bold size={30} color={C_HAM}>
              gotowe
            </T>
            <T x={rx} y={112} size={FS} color={B.muted}>
              tak oddychaj
            </T>
            <T x={rx} y={142} size={FS} color={B.muted}>
              przez 1–2 minuty
            </T>
          </>
        ) : (
          <>
            <T x={rx} y={66} bold size={32} color={inhale ? B.text : C_HAM}>
              {inhale ? "wdech" : "wydech"}
            </T>
            <T x={rx} y={160} bold size={88} color={inhale ? B.text : C_HAM}>
              {remain}
            </T>
            <T x={rx} y={196} size={FS} color={B.muted}>
              {inhale ? "nosem, spokojnie" : "powoli, długo"}
            </T>
            <T x={rx} y={226} size={FS} color={B.dim}>
              {`oddech ${cycleNo} z ${N_CYCLES}`}
            </T>
          </>
        )}
        {exhaleOn > 0 && (
          <>
            <T x={rx} y={290} size={FS} color={C_HAM} bold>
              nerw błędny
            </T>
            <T x={rx} y={318} size={FS} color={C_HAM}>
              do serca: „zwolnij”
            </T>
          </>
        )}
      </g>

      {/* oś czasu: jeden oddech i uderzenia serca */}
      <SvgPart id="rytm" anchor={[tx1 - 10, ty - 50]}>
        <rect x={tx0 - 8} y={ty - 62} width={tx1 - tx0 + 16} height={170} rx={16} fill="transparent" />
        <T x={tx0} y={ty - 22} size={FS} bold>
          wdech 4 s
        </T>
        <T x={TX(INH) + 8} y={ty - 22} size={FS} bold color={C_HAM}>
          wydech 6 s
        </T>
        <rect x={tx0} y={ty - 8} width={TX(INH) - tx0 - 2} height={16} rx={8} fill={B.text} fillOpacity={0.22} />
        <rect x={TX(INH) + 2} y={ty - 8} width={tx1 - TX(INH) - 2} height={16} rx={8} fill={C_HAM} fillOpacity={0.3} />
        {started && !done && <rect x={TX(ph) - 2} y={ty - 16} width={4} height={32} rx={2} fill={B.accent} />}
        {beatsNow.map((x, i) => {
          const past = started && (done || x <= t);
          return (
            <g key={i} transform={`translate(${TX(x - cyc0).toFixed(1)} ${ty + 36}) scale(0.5)`}>
              <path d={HEART} fill={C_BLOOD} fillOpacity={past ? 0.9 : 0.15} stroke={C_BLOOD} strokeWidth={3} />
            </g>
          );
        })}
        <T x={tx0} y={ty + 84} size={FS} color={B.muted}>
          uderzenia serca – przy wydechu rzadziej
        </T>
      </SvgPart>

      {canPlay && <Btn x={16} y={572} w={(W - 44) * 0.56} h={56} label={playLabel} color={B.accent} on={playing} onClick={onPlay} />}
      <Btn x={canPlay ? 28 + (W - 44) * 0.56 : 16} y={572} w={canPlay ? (W - 44) * 0.44 : W - 32} h={56} label="Całe ciało" color={B.muted} onClick={onBack} />
    </>
  );
}

/* ───────────────────────── widok 3: substancje pod lupą ───────────────────────── */

/** napisy lewej kolumny – zawsze w dwóch krótkich wierszach, żeby zmieściły się na telefonie */
const SUBST: Record<string, { where: [string, string]; organs: string[]; title: string; on: [string, string]; off: [string, string] }> = {
  kofeina: { where: ["mózg", ""], organs: ["mozg"], title: "receptory adenozyny", on: ["kofeina", "działa"], off: ["bez", "kofeiny"] },
  nikotyna: { where: ["serce", "i naczynia"], organs: ["serce"], title: "tętnica i serce", on: ["nikotyna", "działa"], off: ["bez", "nikotyny"] },
  aerozol: { where: ["oskrzela", ""], organs: ["pluca"], title: "nabłonek oskrzeli", on: ["dym lub", "aerozol"], off: ["czyste", "powietrze"] },
  alkohol: { where: ["mózg", "i wątroba"], organs: ["mozg", "watroba"], title: "sygnał oko → mózg → ręka", on: ["alkohol", "działa"], off: ["bez", "alkoholu"] },
};
const ORGAN_PT: Record<string, [number, number]> = { mozg: [0, 42], serce: [18, 286], pluca: [52, 246], watroba: [-40, 350] };

/** Cząsteczka o podwójnym pierścieniu (jak zasady purynowe). Adenozyna ma przyczepiony cukier, kofeina – trzy grupy metylowe. */
function Molecule({ kind }: { kind: "a" | "k" }) {
  const col = kind === "a" ? C_ADENO : C_KOF;
  return (
    <g>
      {kind === "a" ? (
        <>
          <line x1={10.2} y1={-8.1} x2={13} y2={-15} stroke={col} strokeWidth={2.2} />
          <path d="M14 -27 L19.7 -22.9 L17.5 -16.1 L10.5 -16.1 L8.3 -22.9 Z" fill={col} fillOpacity={0.25} stroke={col} strokeWidth={2} strokeLinejoin="round" />
        </>
      ) : (
        <g stroke={col} strokeWidth={2.2} fill={col}>
          <line x1={-8} y1={-10} x2={-8} y2={-16} />
          <circle cx={-8} cy={-18} r={3.4} />
          <line x1={-16.7} y1={5} x2={-22} y2={9} />
          <circle cx={-24} cy={10.5} r={3.4} />
          <line x1={10.2} y1={-8.1} x2={13} y2={-14} />
          <circle cx={14} cy={-16.5} r={3.4} />
        </g>
      )}
      <path d="M0.66 -5 L-8 -10 L-16.66 -5 L-16.66 5 L-8 10 L0.66 5 Z" fill={col} fillOpacity={0.35} stroke={col} strokeWidth={2.2} strokeLinejoin="round" />
      <path d="M0.66 -5 L10.17 -8.08 L16.04 0 L10.17 8.08 L0.66 5" fill={col} fillOpacity={0.35} stroke={col} strokeWidth={2.2} strokeLinejoin="round" />
    </g>
  );
}

function Kofeina({ pw, ph, dziala, adenozyna, anim }: { pw: number; ph: number; dziala: boolean; adenozyna: number; anim: boolean }) {
  const N = 5;
  const ym = 380;
  const rx = (r: number) => 44 + (r * (pw - 88)) / (N - 1);
  const order = [2, 0, 4, 1, 3];
  const A = adenozyna;
  const K = dziala ? N : 0;
  const boundA = dziala ? 0 : Math.min(A, N);
  const free = useMemo(() => {
    const rnd = seeded(23);
    return Array.from({ length: 10 }, (_, i) => ({ u: ((i % 5) + 0.5) / 5 + (rnd() - 0.5) * 0.08, v: Math.floor(i / 5) * 0.5 + 0.15 + rnd() * 0.25 }));
  }, []);
  const tr = anim ? "transform 0.9s cubic-bezier(.4,0,.2,1), opacity 0.6s" : "none";
  const seat = ym - 24;
  const freeXY = (i: number): [number, number] => [26 + free[i]!.u * (pw - 52), 132 + free[i]!.v * 150];
  const adenoPos = (i: number): [number, number] => (i < boundA ? [rx(order[i]!), seat] : freeXY(i));
  const caffPos = (j: number): [number, number] => (j < K ? [rx(j), seat] : [rx(j), -60]);
  const segW = (pw - 40 - (N - 1) * 8) / N;
  const fatigue = A / 8;

  return (
    <>
      {/* legenda */}
      <g pointerEvents="none">
        <g transform="translate(40 92) scale(1.1)">
          <Molecule kind="a" />
        </g>
        <T x={68} y={100} size={FS} color={C_ADENO} bold>
          adenozyna
        </T>
        <g transform={`translate(${Math.max(236, pw * 0.5)} 92) scale(1.1)`}>
          <Molecule kind="k" />
        </g>
        <T x={Math.max(236, pw * 0.5) + 30} y={100} size={FS} color={C_KOF} bold>
          kofeina
        </T>
      </g>

      {/* błona neuronu z receptorami */}
      <SvgPart id="receptory" anchor={[pw - 30, ym + 46]}>
        <path d={`M8 ${ym} H${pw - 8} V${ym + 70} H8 Z`} fill="rgba(195,181,230,0.08)" />
        <line x1={8} x2={pw - 8} y1={ym} y2={ym} stroke="#c3b5e6" strokeOpacity={0.5} strokeWidth={3} />
        {Array.from({ length: N }, (_, r) => {
          const byA = !dziala && order.indexOf(r) >= 0 && order.indexOf(r) < boundA;
          const byK = dziala;
          const col = byA ? C_ADENO : byK ? C_KOF : "#c3b5e6";
          return (
            <g key={r} transform={`translate(${rx(r)} ${ym})`}>
              <path d="M-26 -34 V-6 Q-26 6 -14 6 H14 Q26 6 26 -6 V-34" stroke={col} strokeWidth={5} fill="none" strokeLinecap="round" />
              {byA && <path d="M0 14 V40 M-7 32 L0 40 L7 32" stroke={C_ADENO} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
            </g>
          );
        })}
        <T x={pw - 16} y={ym + 62} size={FS} color={B.muted} anchor="end">
          neuron
        </T>
      </SvgPart>

      {/* cząsteczki */}
      <SvgPart id="adenozyna" anchor={[24, 150]}>
        {Array.from({ length: 8 }, (_, i) => {
          const [x, y] = adenoPos(i);
          const on = i < A;
          return (
            <g key={i} style={{ transform: `translate(${x}px, ${on ? y : -60}px) scale(1.3)`, transition: tr, opacity: on ? 1 : 0 }}>
              <Molecule kind="a" />
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="kofeina" anchor={[pw - 24, 150]}>
        {Array.from({ length: N }, (_, j) => {
          const [x, y] = caffPos(j);
          return (
            <g key={j} style={{ transform: `translate(${x}px, ${y}px) scale(1.3)`, transition: tr, opacity: j < K ? 1 : 0 }}>
              <Molecule kind="k" />
            </g>
          );
        })}
      </SvgPart>

      {/* dwa paski: ile adenozyny (zmęczenie ciała) i ile sygnału dociera do neuronu */}
      <g pointerEvents="none">
        <T x={20} y={ph - 144} size={FS} color={B.muted}>
          zmęczenie ciała (adenozyna)
        </T>
        <rect x={20} y={ph - 130} width={pw - 40} height={16} rx={8} fill="rgba(255,255,255,0.08)" />
        <rect x={20} y={ph - 130} width={Math.max(0, (pw - 40) * fatigue)} height={16} rx={8} fill={C_ADENO} fillOpacity={0.55} />
        <T x={20} y={ph - 76} size={FS} color={B.muted}>
          sygnał „odpocznij” w mózgu
        </T>
        {Array.from({ length: N }, (_, i) => (
          <rect key={i} x={20 + i * (segW + 8)} y={ph - 62} width={segW} height={18} rx={6} fill={i < boundA ? C_ADENO : "rgba(255,255,255,0.08)"} />
        ))}
        <T x={20} y={ph - 14} size={FS} bold color={boundA === 0 && A > 0 ? C_KOF : boundA >= N ? C_ADENO : B.text}>
          {boundA === 0 ? (A > 0 ? "mózg nie czuje zmęczenia" : "brak zmęczenia") : boundA >= N ? (A > N ? "silne zmęczenie" : "zmęczenie") : "lekkie zmęczenie"}
        </T>
      </g>
    </>
  );
}

function Nikotyna({ pw, ph, dziala, flow, uid }: { pw: number; ph: number; dziala: boolean; flow: boolean; uid: string }) {
  // ściana tętnicy z mięśniami: przy nikotynie mięśnie się kurczą, światło naczynia się zwęża
  const y0 = 230;
  const y1 = 380;
  const wall = dziala ? 48 : 22;
  const l0 = y0 + wall;
  const l1 = y1 - wall;
  const rows = dziala ? 2 : 3;
  const n = Math.floor((pw - 20) / 38);
  const cells: [number, number][] = [];
  for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) cells.push([10 + i * 38 + (r % 2) * 19, l0 + ((r + 0.5) * (l1 - l0)) / rows]);
  const beats = dziala ? 6 : 4;
  const ex0 = 74;
  const ex1 = pw - 16;
  let ecg = `M${ex0} 120`;
  for (let i = 0; i < beats; i++) {
    const cx = ex0 + ((i + 0.5) * (ex1 - ex0)) / beats;
    ecg += ` L${(cx - 7).toFixed(1)} 120 L${(cx - 3).toFixed(1)} 92 L${(cx + 3).toFixed(1)} 140 L${(cx + 7).toFixed(1)} 120`;
  }
  ecg += ` L${ex1} 120`;
  const o2 = dziala ? 4 : 9;
  const mY = 420;
  const mx = 20;
  const mw = pw - 40;

  return (
    <>
      <style>{`
        @keyframes ${uid}-flow { from { transform: translateX(0px); } to { transform: translateX(38px); } }
        .${uid}-flow { animation: ${uid}-flow ${dziala ? 0.5 : 0.8}s linear infinite; }
      `}</style>
      {/* serce i EKG */}
      <SvgPart id="serce" anchor={[40, 66]}>
        <g transform="translate(38 118) scale(1.15)">
          <path d={HEART} fill={C_BLOOD} fillOpacity={0.45} stroke={C_BLOOD} strokeWidth={2} />
        </g>
        <path d={ecg} stroke={C_BLOOD} strokeWidth={2.6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <T x={ex0} y={180} size={FS} color={dziala ? B.text : B.muted} bold={dziala}>
          {dziala ? "tętno szybsze" : "tętno spokojne"}
        </T>
      </SvgPart>

      {/* tętnica */}
      <SvgPart id="naczynie" anchor={[pw - 30, y0 - 4]}>
        <defs>
          <clipPath id={`${uid}-lumen`}>
            <rect x={0} y={l0} width={pw} height={Math.max(0, l1 - l0)} />
          </clipPath>
        </defs>
        <rect x={0} y={y0} width={pw} height={y1 - y0} fill="rgba(210,122,136,0.1)" />
        <rect x={0} y={y0} width={pw} height={wall} fill="#5a4560" stroke={EDGE} strokeWidth={1} />
        <rect x={0} y={y1 - wall} width={pw} height={wall} fill="#5a4560" stroke={EDGE} strokeWidth={1} />
        {/* włókna mięśni gładkich w ścianie */}
        <g stroke="rgba(255,255,255,0.18)" strokeWidth={1.5}>
          {Array.from({ length: Math.floor(pw / 26) }, (_, i) => (
            <g key={i}>
              <line x1={8 + i * 26} x2={22 + i * 26} y1={y0 + wall / 2 - 3} y2={y0 + wall / 2 + 3} />
              <line x1={8 + i * 26} x2={22 + i * 26} y1={y1 - wall / 2 + 3} y2={y1 - wall / 2 - 3} />
            </g>
          ))}
        </g>
        <g clipPath={`url(#${uid}-lumen)`}>
          <g className={flow ? `${uid}-flow` : undefined}>
            {cells.map(([x, y], i) => (
              <ellipse key={i} cx={x - 38} cy={y} rx={13} ry={7} fill={C_BLOOD} fillOpacity={0.85} />
            ))}
            {cells.map(([x, y], i) => (
              <ellipse key={`b${i}`} cx={x} cy={y} rx={13} ry={7} fill={C_BLOOD} fillOpacity={0.85} />
            ))}
          </g>
        </g>
        <T x={16} y={y0 - 14} size={FS} color={B.muted}>
          {dziala ? "naczynie zwężone" : "naczynie szerokie"}
        </T>
      </SvgPart>

      {/* mięsień i tlen */}
      <SvgPart id="tlen" anchor={[pw - 30, mY + 10]}>
        <rect x={mx} y={mY} width={mw} height={70} rx={16} fill="rgba(201,133,143,0.18)" stroke={EDGE} strokeWidth={1.5} />
        <g stroke="rgba(255,255,255,0.16)" strokeWidth={1.5}>
          {[mY + 18, mY + 35, mY + 52].map((y) => (
            <line key={y} x1={mx + 12} x2={mx + mw - 12} y1={y} y2={y} />
          ))}
        </g>
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={mx + 26 + (i * (mw - 52)) / 8} cy={mY + 35 + (i % 2 ? -10 : 10)} r={6} fill={C_O2} opacity={i < o2 ? 0.9 : 0} style={{ transition: "opacity 0.6s" }} />
        ))}
        <T x={mx} y={mY + 104} size={FS} color={dziala ? B.text : B.muted} bold={dziala}>
          {dziala ? "mięśnie: mniej tlenu" : "mięśnie: tlenu dość"}
        </T>
      </SvgPart>
      <T x={20} y={ph - 6} size={FS} color={dziala ? B.text : B.muted}>
        {dziala ? "ciśnienie krwi rośnie" : "ciśnienie spoczynkowe"}
      </T>
    </>
  );
}

function Aerozol({ pw, ph, dziala, play, uid }: { pw: number; ph: number; dziala: boolean; play: boolean; uid: string }) {
  const mucusTop = dziala ? 246 : 280;
  const mucusBot = 342;
  const base = 372;
  const cellW = 46;
  const nCells = Math.ceil(pw / cellW);
  const moving = play && !dziala;
  const parts = useMemo(() => {
    const rnd = seeded(31);
    return Array.from({ length: 22 }, (_, i) => ({ u: (i + rnd() * 0.7) / 22, v: 0.2 + rnd() * 0.6, germ: i % 3 === 0, extra: i % 11 >= 6 }));
  }, []);
  const air = useMemo(() => {
    const rnd = seeded(7);
    return Array.from({ length: 12 }, (_, i) => ({ u: 0.05 + rnd() * 0.9, v: rnd(), germ: i % 4 === 0, r: 10 + rnd() * 14 }));
  }, []);
  const band = (shift: number) =>
    parts
      .filter((q) => dziala || !q.extra)
      .map((q, i) => {
        const x = 8 + q.u * (pw - 16) + shift;
        const y = mucusTop + 10 + q.v * (mucusBot - mucusTop - 18);
        return q.germ ? <circle key={`${shift}-${i}`} cx={x} cy={y} r={5} fill={C_GERM} /> : <circle key={`${shift}-${i}`} cx={x} cy={y} r={4} fill={C_SMOKE} />;
      });
  const wave = (() => {
    let d = `M${-pw} ${mucusTop}`;
    for (let x = -pw; x < 2 * pw; x += 48) d += ` q12 -7 24 0 t24 0`;
    return `${d} V${mucusBot + 30} H${-pw} Z`;
  })();

  return (
    <>
      <defs>
        <clipPath id={`${uid}-ep`}>
          <rect x={0} y={60} width={pw} height={ph - 150} />
        </clipPath>
        <style>{`
          @keyframes ${uid}-mflow { from { transform: translateX(0px); } to { transform: translateX(${pw}px); } }
          .${uid}-mflow { animation: ${uid}-mflow 11s linear infinite; }
          @keyframes ${uid}-beat { 0% { transform: skewX(-24deg); } 35% { transform: skewX(26deg); } 100% { transform: skewX(-24deg); } }
          .${uid}-beat { transform-box: fill-box; transform-origin: 50% 100%; animation: ${uid}-beat 0.9s ease-in-out infinite; }
        `}</style>
      </defs>
      <g clipPath={`url(#${uid}-ep)`}>
        {/* dym lub aerozol w świetle oskrzela */}
        <SvgPart id="aerozol" anchor={[pw - 40, 110]}>
          <rect x={0} y={60} width={pw} height={mucusTop - 60} fill="transparent" />
          {air.map((q, i) =>
            dziala ? <circle key={i} cx={q.u * pw} cy={84 + q.v * (mucusTop - 120)} r={q.r} fill={C_SMOKE} opacity={0.3} /> : q.germ ? <circle key={i} cx={q.u * pw} cy={90 + q.v * 120} r={5} fill={C_GERM} /> : <circle key={i} cx={q.u * pw} cy={90 + q.v * 120} r={3.5} fill={C_SMOKE} opacity={0.8} />,
          )}
        </SvgPart>
        {/* śluz z pyłem i drobnoustrojami */}
        <SvgPart id="sluz" anchor={[pw * 0.5, (mucusTop + mucusBot) / 2]}>
          <g className={moving ? `${uid}-mflow` : undefined}>
            <path d={wave} fill={C_MUCUS} fillOpacity={0.2} stroke={C_MUCUS} strokeOpacity={0.6} strokeWidth={1.5} />
            {band(0)}
            {band(-pw)}
          </g>
        </SvgPart>
        {/* komórki nabłonka z rzęskami */}
        <SvgPart id="rzeski" anchor={[pw * 0.78, base + 40]}>
          {Array.from({ length: nCells }, (_, c) => {
            const x0 = c * cellW;
            return (
              <g key={c}>
                <rect x={x0 + 1.5} y={base} width={cellW - 3} height={140} rx={7} fill="rgba(217,215,234,0.08)" stroke="rgba(217,215,234,0.4)" strokeWidth={1.5} />
                <ellipse cx={x0 + cellW / 2} cy={base + 44} rx={9} ry={11} fill="rgba(217,215,234,0.3)" />
                <g
                  className={moving ? `${uid}-beat` : undefined}
                  style={moving ? { animationDelay: `${(-c * 0.11).toFixed(2)}s` } : undefined}
                  stroke={dziala ? C_SMOKE : "#d9d7ea"}
                  strokeWidth={3}
                  strokeLinecap="round"
                  fill="none"
                >
                  {Array.from({ length: 5 }, (_, j) => {
                    const x = x0 + 7 + j * 8;
                    return dziala ? <path key={j} d={`M${x} ${base} q-3 -9 -14 -12`} /> : <path key={j} d={`M${x} ${base} q${moving ? 0 : 5} -14 ${moving ? 0 : 10} -28`} />;
                  })}
                </g>
              </g>
            );
          })}
        </SvgPart>
      </g>
      {/* kierunek odpływu śluzu */}
      <g pointerEvents="none">
        {dziala ? (
          <T x={pw - 16} y={mucusTop - 12} anchor="end" bold color={C_GERM} halo>
            śluz zalega
          </T>
        ) : (
          <>
            <T x={pw - 66} y={mucusTop - 16} anchor="end" bold color={B.accent} halo>
              do gardła
            </T>
            <path d={`M${pw - 56} ${mucusTop - 24} h30 m-10 -9 l10 9 l-10 9`} stroke={B.accent} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </>
        )}
        <T x={20} y={ph - 52} size={FS} color={dziala ? B.text : B.muted} bold={dziala}>
          {dziala ? "rzęski unieruchomione" : "rzęski biją falą"}
        </T>
        <T x={20} y={ph - 16} size={FS} color={dziala ? B.text : B.muted}>
          {dziala ? "kaszel, częstsze infekcje" : "śluz z pyłem odpływa"}
        </T>
      </g>
    </>
  );
}

const T_NORM = 1.0;
const T_ALK = 1.8;
const ALK_PERIOD = 3.4;

function Alkohol({ pw, ph, dziala, t }: { pw: number; ph: number; dziala: boolean; t: number | null }) {
  const brain: [number, number] = [pw * 0.52, 150];
  const eye: [number, number] = [44, 236];
  const hand: [number, number] = [pw - 44, 316];
  const path: Curve = [eye[0] + 18, eye[1] - 6, eye[0] + 70, eye[1] - 50, brain[0] - 90, brain[1] + 4, brain[0] - 6, brain[1] + 4, brain[0] + 80, brain[1] + 4, hand[0], hand[1] - 120, hand[0], hand[1] - 26];
  // bez ruchu: chwila, w której sygnał bez alkoholu właśnie dotarł do ręki
  const tt = t === null ? T_NORM : t % ALK_PERIOD;
  const fNorm = clamp(tt / T_NORM, 0, 1);
  const fAlk = clamp(tt / T_ALK, 0, 1);
  const f = dziala ? fAlk : fNorm;
  const [ix, iy] = ptOn(path, f);
  const [gx, gy] = ptOn(path, fNorm);
  const barW = (pw - 40 - 150) / T_ALK;
  const by = 418;

  return (
    <>
      {/* mózg z móżdżkiem */}
      <SvgPart id="mozdzek" anchor={[brain[0] + 92, brain[1] + 52]}>
        <ellipse cx={brain[0]} cy={brain[1]} rx={84} ry={52} fill="rgba(255,255,255,0.07)" stroke={EDGE} strokeWidth={1.5} />
        <path d={`M${brain[0] - 52} ${brain[1] - 16} c14 -10 26 6 40 -4 m14 -6 c14 8 28 -6 40 6 M${brain[0] - 56} ${brain[1] + 14} c16 -8 30 10 46 0`} stroke="rgba(255,255,255,0.18)" strokeWidth={1.5} fill="none" />
        <ellipse cx={brain[0] + 58} cy={brain[1] + 46} rx={30} ry={18} fill={dziala ? "rgba(236,195,90,0.18)" : "rgba(255,255,255,0.1)"} stroke={dziala ? C_GAZ : EDGE} strokeWidth={1.5} />
        <T x={brain[0] - 84} y={brain[1] - 64} size={FS} color={B.muted}>
          mózg
        </T>
        <T x={brain[0] + 58} y={brain[1] + 96} size={FS} color={dziala ? B.text : B.muted} anchor="middle">
          móżdżek
        </T>
      </SvgPart>

      {/* oko i ręka */}
      <g pointerEvents="none">
        <path d={`M${eye[0] - 22} ${eye[1]} Q${eye[0]} ${eye[1] - 18} ${eye[0] + 22} ${eye[1]} Q${eye[0]} ${eye[1] + 18} ${eye[0] - 22} ${eye[1]} Z`} fill="#e9e7f5" fillOpacity={0.85} />
        <circle cx={eye[0]} cy={eye[1]} r={8} fill="#7e7aa6" />
        <circle cx={eye[0]} cy={eye[1]} r={3.5} fill="#0b0a16" />
        <T x={eye[0]} y={eye[1] + 44} size={FS} color={B.muted} anchor="middle">
          oko
        </T>
        <g transform={`translate(${hand[0]} ${hand[1]})`}>
          <path d="M-14 22 C-18 10 -18 -4 -14 -14 L-10 -24 M-14 -14 C-10 -8 -6 -4 -4 -2 M-4 -2 L-2 -26 M-4 -2 L6 -26 M-2 0 L14 -20 M2 6 L20 -8 M2 6 C10 14 8 22 -14 22" stroke={B.muted} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <T x={hand[0]} y={hand[1] + 58} size={FS} color={B.muted} anchor="middle">
          ręka
        </T>
      </g>

      {/* droga sygnału */}
      <SvgPart id="impuls" anchor={[pw * 0.3, 128]}>
        <path d={dOf(path)} stroke="transparent" strokeWidth={18} fill="none" />
        <path d={dOf(path)} stroke={C_NEURON} strokeOpacity={dziala ? 0.45 : 0.8} strokeWidth={4} strokeDasharray={dziala ? "10 8" : undefined} fill="none" strokeLinecap="round" />
        {dziala && <circle cx={gx} cy={gy} r={10} fill="none" stroke={B.text} strokeWidth={2.4} strokeDasharray="4 3" />}
        <circle cx={ix} cy={iy} r={13} fill={C_GAZ} opacity={0.25} />
        <circle cx={ix} cy={iy} r={7.5} fill={C_GAZ} />
      </SvgPart>

      {/* czas reakcji: długość paska = czas przejścia sygnału (umowny) */}
      <g pointerEvents="none">
        <T x={20} y={by - 26} size={FS} color={B.muted}>
          czas reakcji
        </T>
        <rect x={20} y={by - 10} width={barW * T_NORM} height={16} rx={8} fill={B.text} fillOpacity={0.5} />
        <T x={28 + barW * T_NORM} y={by + 5} size={FS} color={B.muted}>
          bez alkoholu
        </T>
        {dziala && (
          <>
            <rect x={20} y={by + 22} width={barW * T_ALK} height={16} rx={8} fill={C_GAZ} fillOpacity={0.75} />
            <T x={28 + barW * T_ALK} y={by + 37} size={FS} color={B.text} bold>
              po alkoholu
            </T>
          </>
        )}
      </g>

      {/* wątroba */}
      <SvgPart id="watroba" anchor={[pw - 30, ph - 104]}>
        <rect x={8} y={ph - 128} width={pw - 16} height={128} fill="transparent" />
        <g transform={`translate(46 ${ph - 100}) scale(0.62) translate(40 -350)`}>
          <path d={LIVER} fill="rgba(170,120,110,0.4)" stroke={dziala ? C_GAZ : EDGE} strokeWidth={2.4} />
        </g>
        <T x={92} y={ph - 92} size={FS} color={B.text} bold>
          wątroba
        </T>
        {(dziala ? ["rozkłada etanol, a powstały", "aldehyd octowy jest jeszcze", "bardziej toksyczny"] : ["nie musi rozkładać etanolu"]).map((w, i) => (
          <T key={i} x={20} y={ph - 58 + i * 27} size={FS} color={dziala ? B.text : B.muted}>
            {w}
          </T>
        ))}
      </SvgPart>
    </>
  );
}

function Substancje({ W, substancja, dziala, adenozyna, play, anim, uid, loopT }: { W: number; substancja: string; dziala: boolean; adenozyna: number; play: boolean; anim: boolean; uid: string; loopT: number | null }) {
  const info = SUBST[substancja] ?? SUBST.kofeina!;
  const LW = W >= 700 ? 220 : 196;
  // miniatura sylwetki: tyle, żeby pod nią zmieściły się cztery krótkie podpisy
  const sT = Math.min((LW - 16) / 290, 0.6);
  const bx = LW / 2;
  const by = 14;
  const x0 = LW + 8;
  const y0 = 12;
  const pw = W - x0 - 12;
  const ph = H - 24;
  const look: Look = { b: 0.5, litS: 0, litH: 0, vol: 0, beat: 0, imp: -1, impSys: null, vagusFlow: -1, hl: new Set(info.organs), nerves: false, parts: null };
  const op = ORGAN_PT[info.organs[0]!]!;
  const ox = bx + sT * op[0];
  const oy = by + sT * op[1];

  return (
    <>
      {/* gdzie działa */}
      <g pointerEvents="none">
        <g transform={`translate(${bx} ${by}) scale(${sT})`}>
          <Body look={look} />
        </g>
        <circle cx={ox} cy={oy} r={20} fill="none" stroke={B.accent} strokeWidth={2.5} />
        <path d={`M${ox + 14} ${oy - 14} L${x0} ${y0 + 20} M${ox + 14} ${oy + 14} L${x0} ${y0 + ph - 20}`} stroke={B.accent} strokeOpacity={0.35} strokeWidth={1.5} fill="none" />
        <T x={12} y={by + 560 * sT + 34} size={FS} color={B.muted}>
          tu działa:
        </T>
        {info.where.map((w, i) => (
          <T key={i} x={12} y={by + 560 * sT + 64 + i * 28} bold color={B.accent}>
            {w}
          </T>
        ))}
        <T x={12} y={by + 560 * sT + 138} size={FS} color={B.muted}>
          w lupie:
        </T>
        {(dziala ? info.on : info.off).map((w, i) => (
          <T key={i} x={12} y={by + 560 * sT + 168 + i * 28} bold color={dziala ? B.text : B.muted}>
            {w}
          </T>
        ))}
      </g>

      {/* lupa */}
      <rect x={x0} y={y0} width={pw} height={ph} rx={18} fill="rgba(255,255,255,0.035)" stroke={B.line} strokeWidth={1.5} pointerEvents="none" />
      <g transform={`translate(${x0} ${y0})`}>
        <T x={20} y={40} bold>
          {info.title}
        </T>
        {substancja === "nikotyna" ? (
          <Nikotyna pw={pw} ph={ph} dziala={dziala} flow={play} uid={uid} />
        ) : substancja === "aerozol" ? (
          <Aerozol pw={pw} ph={ph} dziala={dziala} play={play} uid={uid} />
        ) : substancja === "alkohol" ? (
          <Alkohol pw={pw} ph={ph} dziala={dziala} t={loopT} />
        ) : (
          <Kofeina pw={pw} ph={ph} dziala={dziala} adenozyna={adenozyna} anim={anim} />
        )}
      </g>
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

const ODDECH_ONLY = new Set(["pluca", "rytm"]);
const ODDECH_PARTS: ReadonlySet<string> = new Set(["pluca", "przywspolczulna", "serce"]);
const UKLAD_PARTS: ReadonlySet<string> = new Set(["mozg", "wspolczulna", "przywspolczulna", "nadnercza", "zrenice", "slinianki", "oskrzela", "serce", "trawienie", "pot"]);
const UKLAD_ONLY = new Set(["mozg", "wspolczulna", "nadnercza", "zrenice", "slinianki", "oskrzela", "trawienie", "pot"]);
const PART_SUBST: Record<string, string> = {
  receptory: "kofeina",
  adenozyna: "kofeina",
  kofeina: "kofeina",
  naczynie: "nikotyna",
  tlen: "nikotyna",
  serce: "nikotyna",
  rzeski: "aerozol",
  sluz: "aerozol",
  aerozol: "aerozol",
  impuls: "alkohol",
  mozdzek: "alkohol",
  watroba: "alkohol",
};

export default function GazIHamulec() {
  const uid = useId().replace(/:/g, "");
  const scene = useScene();
  const widokIn = String(useSceneValue("widok", "uklad"));
  const tryb = String(useSceneValue("tryb", "gaz"));
  const substIn = String(useSceneValue("substancja", "kofeina"));
  const dziala = !!useSceneValue("dziala", false);
  const adenozyna = clamp(Math.round(Number(useSceneValue<number>("adenozyna", 4))), 0, 8);
  const odtwarzaj = !!useSceneValue("odtwarzaj", false);
  const oddychaj = !!useSceneValue("oddychaj", false);
  const force = String(useSceneValue("uklad", "auto"));
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const W = force === "waski" ? 600 : force === "szeroki" ? 1000 : clamp(Math.round((H * aspect) / 20) * 20, 600, 1040);
  const anim = scene.motion > 0;
  const visible = useVisible(ref);

  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;

  // wybrany element (klik albo `focus` kroku) z innego widoku – rysunek przełącza się od razu, kontrolki też
  const sel = scene.active ?? scene.focus;
  const widok = sel && widokIn !== "substancje" ? (ODDECH_ONLY.has(sel) ? "oddech" : UKLAD_ONLY.has(sel) ? "uklad" : widokIn) : widokIn;
  const substancja = sel && widokIn === "substancje" && PART_SUBST[sel] ? PART_SUBST[sel]! : substIn;
  useEffect(() => {
    if (!sel) return;
    if (widokIn === "substancje") {
      const s = PART_SUBST[sel];
      if (s) setValue.current("substancja", s);
    } else if (ODDECH_ONLY.has(sel)) setValue.current("widok", "oddech");
    else if (UKLAD_ONLY.has(sel)) setValue.current("widok", "uklad");
    // celowo tylko przy zmianie wyboru – nie przy zmianie widoku
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel]);

  /* ── widok „uklad”: przejście między gazem i hamulcem ── */
  const target = tryb === "gaz" ? 1 : tryb === "hamulec" ? 0 : 0.5;
  const shown = useRef(target);
  const from = useRef(target);
  const prevTarget = useRef(target);
  if (prevTarget.current !== target) {
    from.current = shown.current;
    prevTarget.current = target;
  }
  const tr = useOneShot(anim, 1.8, tryb);
  const k = smooth(clamp((tr - 0.35) / 1.1, 0, 1));
  const b = lerp(from.current, target, k);
  shown.current = b;
  const uLook: Look = {
    b,
    litS: tryb === "obie" ? 0.6 : 0.2 + 0.8 * b,
    litH: tryb === "obie" ? 0.6 : 0.2 + 0.8 * (1 - b),
    vol: 0,
    beat: 0,
    imp: tr < 1.8 ? tr / 1.8 : -1,
    impSys: tryb === "gaz" ? "S" : tryb === "hamulec" ? "H" : null,
    vagusFlow: -1,
    nerves: true,
    parts: UKLAD_PARTS,
    anchors: { mozg: [-58, 30], nadnercza: [-82, 400], wspolczulna: [-56, 300], przywspolczulna: [44, 170] },
  };

  /* ── widok „oddech”: odtwarzanie 4–6 w czasie rzeczywistym ── */
  const [bt, setBt] = useState(0);
  const btRef = useRef(0);
  btRef.current = bt;
  const breathing = oddychaj && widok === "oddech" && anim;
  useEffect(() => {
    if (!breathing) return;
    let raf = 0;
    let t0 = -1;
    let prev = 0;
    const start = btRef.current >= BREATH_T ? 0 : btRef.current;
    const tick = (now: number) => {
      if (t0 < 0) t0 = now;
      const e = start + Math.max(0, (now - t0) / 1000);
      if (e >= BREATH_T) {
        setBt(BREATH_T);
        setValue.current("oddychaj", false);
        return;
      }
      if (now - prev > 30) {
        prev = now;
        setBt(e);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [breathing]);
  // zmiana kroku przewodnika: oddech od początku, odtwarzanie zatrzymane
  useEffect(() => {
    setBt(0);
    if (scene.state.oddychaj) setValue.current("oddychaj", false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.step]);
  // wyjście z widoku „oddech” zatrzymuje odliczanie (po powrocie przycisk pokaże „Dalej”)
  const oddRef = useRef(oddychaj);
  oddRef.current = oddychaj;
  useEffect(() => {
    if (widok !== "oddech" && oddRef.current) setValue.current("oddychaj", false);
  }, [widok]);
  const onPlay = () => {
    if (oddychaj) {
      setValue.current("oddychaj", false);
      return;
    }
    if (btRef.current >= BREATH_T) setBt(0);
    setValue.current("oddychaj", true);
  };
  const onBreath = () => {
    setBt(0);
    setValue.current("widok", "oddech");
    setValue.current("oddychaj", anim);
  };

  /* ── widok „substancje”: pętla ruchu w lupie ── */
  const loopOn = widok === "substancje" && odtwarzaj && visible && anim;
  const loopT = useLoopTime(loopOn && substancja === "alkohol");

  const describe =
    widok === "oddech"
      ? `Oddech 4–6: wdech 4 sekundy, wydech 6 sekund. Przy wydechu nerw błędny zwalnia serce.${bt > 0 && bt < BREATH_T ? ` Teraz: ${bt % CYCLE < INH ? "wdech" : "wydech"}.` : ""}`
      : widok === "substancje"
        ? `${SUBST[substancja]?.title ?? ""}: ${(dziala ? SUBST[substancja]?.on : SUBST[substancja]?.off)?.join(" ") ?? ""}.`
        : tryb === "gaz"
          ? "Gaz – przewaga części współczulnej: źrenice rozszerzone, mniej śliny, oskrzela szersze i szybszy oddech, serce bije szybciej, trawienie spowolnione, wilgotne dłonie, nadnercza wyrzucają adrenalinę."
          : tryb === "hamulec"
            ? "Hamulec – przewaga części przywspółczulnej: źrenice zwężone, więcej śliny, głębszy oddech, serce bije wolniej, trawienie pobudzone."
            : "Dwie drogi autonomicznego układu nerwowego: część współczulna wzdłuż rdzenia kręgowego i część przywspółczulna z pnia mózgu docierają do tych samych narządów.";

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={describe}>
      {widok === "oddech" ? (
        <Oddech W={W} t={bt} playing={oddychaj} canPlay={anim} onPlay={onPlay} onBack={() => setValue.current("widok", "uklad")} uid={uid} />
      ) : widok === "substancje" ? (
        <Substancje W={W} substancja={substancja} dziala={dziala} adenozyna={adenozyna} play={loopOn} anim={anim} uid={uid} loopT={loopOn && substancja === "alkohol" ? loopT : null} />
      ) : (
        <Uklad W={W} tryb={tryb} look={uLook} setTryb={(v) => setValue.current("tryb", v)} onBreath={onBreath} />
      )}
    </SvgStage>
  );
}
