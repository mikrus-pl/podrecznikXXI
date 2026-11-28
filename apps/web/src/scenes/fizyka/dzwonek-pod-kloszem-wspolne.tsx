/**
 * Wspólne części scen o dźwięku (`dzwonek-pod-kloszem`, `wysokosc-i-glosnosc`) – plik pomocniczy, BEZ three.js.
 *
 * - `Historia`  – pamięć ruchu źródła: cząsteczka w odległości x od źródła powtarza jego ruch sprzed x/v sekund,
 *                 więc fala ma czoło, a po zmianie ustawień stare i nowe fale biegną obok siebie,
 * - `useTakt`   – pętla animacji (requestAnimationFrame) tylko wtedy, gdy scena jest na ekranie i ma co pokazywać;
 *                 scena w spoczynku nie liczy nic,
 * - `useTon`    – cichy ton Web Audio. Kontekst dźwięku powstaje WYŁĄCZNIE w obsłudze kliknięcia przycisku sceny;
 *                 brak `AudioContext` (stara przeglądarka, zrzuty) nie daje błędów – przycisk pokazuje „brak dźwięku”,
 * - `PrzyciskDzwieku`, `Ucho`, `Poziom` – wspólne rysunki (te same rzeczy wyglądają tak samo w obu scenach),
 * - `rozsyp`    – powtarzalne rozmieszczenie cząsteczek powietrza.
 *
 * Kod kolorów obu scen (jak w `fala-na-linie`): limonka = wędrujące zaburzenie (fala, energia), jasny błękit =
 * śledzona cząsteczka, miedź = źródło drgań, błękit = woda, szaroliliowe kropki = cząsteczki powietrza.
 */
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent, type RefObject } from "react";
import { seeded } from "../kit";
import { F, FONT, clamp } from "./svg-wspolne";

/** Krok czasu symulacji [s] – próbki historii są zapisywane co tyle. */
export const KROK = 1 / 240;

/** Pamięć sygnału próbkowanego co `KROK` (bufor kołowy, ok. 8,5 s). */
export class Historia {
  private readonly buf: Float32Array;
  private head = 0;
  constructor(private readonly n = 2048) {
    this.buf = new Float32Array(n);
  }
  push(v: number) {
    this.head += 1;
    this.buf[this.head % this.n] = v;
  }
  /** wartość sprzed `delay` sekund (interpolacja liniowa); przed początkiem zapisu i poza pamięcią – zero */
  at(delay: number): number {
    const d = delay <= 0 ? 0 : delay / KROK;
    const pos = this.head - d;
    if (pos <= 0 || d >= this.n - 2) return 0;
    const i0 = Math.floor(pos);
    const fr = pos - i0;
    const a = this.buf[i0 % this.n]!;
    if (fr === 0) return a;
    return a + (this.buf[(i0 + 1) % this.n]! - a) * fr;
  }
  clear() {
    this.buf.fill(0);
    this.head = 0;
  }
}

/**
 * Pętla animacji. Działa, gdy `enabled` i scena jest na ekranie; `tick(dt)` zwraca `false`, gdy wszystko
 * się uspokoiło – wtedy pętla staje aż do zmiany `wake` (dowolna zmiana ustawień sceny).
 * Zwraca informację, czy scena jest widoczna (do wyciszania dźwięku poza ekranem).
 */
export function useTakt(ref: RefObject<Element | null>, enabled: boolean, wake: string, tick: (dt: number) => boolean): boolean {
  const fn = useRef(tick);
  fn.current = tick;
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e?.isIntersecting ?? true), { rootMargin: "80px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  useEffect(() => {
    if (!enabled || !visible) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      raf = fn.current(dt) ? requestAnimationFrame(loop) : 0;
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [enabled, visible, wake]);
  return visible;
}

/* ───────────────────────── dźwięk ───────────────────────── */

/** Największe wzmocnienie tonu ciągłego i krótkiej nuty – celowo cicho. */
const GLOSNOSC_MAX = 0.09;
const NUTA_MAX = 0.14;

export interface Ton {
  /** czy przeglądarka ma Web Audio */
  readonly dostepny: boolean;
  /** uruchom dźwięk – wołaj TYLKO z obsługi kliknięcia; `false`, gdy się nie udało */
  start(): boolean;
  /** wycisz ton ciągły */
  cisza(): void;
  /** ton ciągły: częstotliwość [Hz] i głośność 0–1 (1 = ciche maksimum) */
  ustaw(f: number, glosnosc: number): void;
  /** krótka nuta: „stuk” szybko gaśnie (uderzone szkło), „dmuch” trwa ok. sekundy (słup powietrza) */
  nuta(f: number, rodzaj: "stuk" | "dmuch", za?: number): void;
  /** przerwij wszystkie zagrane i zaplanowane nuty (przycisk „stop”) */
  zgasNuty(): void;
}

type AC = typeof AudioContext;
const klasaAudio = (): AC | undefined =>
  typeof window === "undefined" ? undefined : (window.AudioContext ?? (window as unknown as { webkitAudioContext?: AC }).webkitAudioContext);

/**
 * Cichy ton. `barwa`: "czysty" – ton podstawowy z odrobiną wyższych składowych (żeby był słyszalny w małych
 * głośnikach), "dzwonek" – metaliczny dźwięk z szybkim drżeniem (uderzenia młoteczka).
 */
export function useTon(barwa: "czysty" | "dzwonek" = "czysty"): Ton {
  const st = useRef<{ ctx: AudioContext; master: GainNode; osc: OscillatorNode[]; mult: number[] } | null>(null);
  // nuty, które jeszcze grają albo czekają na swoją chwilę – żeby „stop” mógł je przerwać
  const nuty = useRef<{ env: GainNode; osc: OscillatorNode[]; koniec: number }[]>([]);
  const dostepny = useMemo(() => !!klasaAudio(), []);

  useEffect(() => {
    const hide = () => {
      const s = st.current;
      if (s && document.hidden) s.master.gain.setTargetAtTime(0, s.ctx.currentTime, 0.02);
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      const s = st.current;
      st.current = null;
      if (s) {
        try {
          s.osc.forEach((o) => o.stop());
          void s.ctx.close().catch(() => {});
        } catch {
          /* kontekst już zamknięty */
        }
      }
    };
  }, []);

  return useMemo<Ton>(
    () => ({
      dostepny,
      start() {
        try {
          const Klasa = klasaAudio();
          if (!Klasa) return false;
          if (!st.current) {
            const ctx = new Klasa();
            const master = ctx.createGain();
            master.gain.value = 0;
            master.connect(ctx.destination);
            const skladowe: [number, number][] =
              barwa === "dzwonek"
                ? [
                    [1, 0.7],
                    [2.76, 0.2],
                    [5.4, 0.07],
                  ]
                : [
                    [1, 0.82],
                    [2, 0.12],
                    [3, 0.06],
                  ];
            let wejscie: AudioNode = master;
            if (barwa === "dzwonek") {
              // drżenie: młoteczek uderza kilkanaście razy na sekundę
              const drzenie = ctx.createGain();
              drzenie.gain.value = 0.68;
              const lfo = ctx.createOscillator();
              lfo.frequency.value = 13;
              const glebia = ctx.createGain();
              glebia.gain.value = 0.32;
              lfo.connect(glebia).connect(drzenie.gain);
              lfo.start();
              drzenie.connect(master);
              wejscie = drzenie;
            }
            const osc = skladowe.map(([, g]) => {
              const o = ctx.createOscillator();
              o.type = "sine";
              const gain = ctx.createGain();
              gain.gain.value = g;
              o.connect(gain).connect(wejscie);
              o.start();
              return o;
            });
            st.current = { ctx, master, osc, mult: skladowe.map(([m]) => m) };
          }
          void st.current.ctx.resume().catch(() => {});
          return true;
        } catch {
          return false;
        }
      },
      zgasNuty() {
        const s = st.current;
        if (!s) return;
        const t = s.ctx.currentTime;
        for (const n of nuty.current) {
          try {
            n.env.gain.cancelScheduledValues(t);
            n.env.gain.setTargetAtTime(0, t, 0.02);
            n.osc.forEach((o) => o.stop(t + 0.12));
          } catch {
            /* nuta mogła już się skończyć */
          }
        }
        nuty.current = [];
      },
      cisza() {
        const s = st.current;
        if (s) s.master.gain.setTargetAtTime(0, s.ctx.currentTime, 0.03);
      },
      ustaw(f, glosnosc) {
        const s = st.current;
        if (!s) return;
        const t = s.ctx.currentTime;
        s.osc.forEach((o, i) => o.frequency.setTargetAtTime(f * s.mult[i]!, t, 0.02));
        s.master.gain.setTargetAtTime(clamp(glosnosc, 0, 1) * GLOSNOSC_MAX, t, 0.06);
      },
      nuta(f, rodzaj, za = 0) {
        const s = st.current;
        if (!s) return;
        try {
          const t0 = s.ctx.currentTime + za;
          const env = s.ctx.createGain();
          env.gain.value = 0;
          env.connect(s.ctx.destination);
          const czesci: [number, number][] =
            rodzaj === "stuk"
              ? [
                  [1, 0.8],
                  [2.7, 0.16],
                ]
              : [
                  [1, 0.85],
                  [3, 0.1],
                ];
          const koniec = rodzaj === "stuk" ? 0.9 : 1.25;
          const osc: OscillatorNode[] = [];
          nuty.current = nuty.current.filter((n) => n.koniec > s.ctx.currentTime);
          nuty.current.push({ env, osc, koniec: t0 + koniec + 0.1 });
          for (const [m, g] of czesci) {
            const o = s.ctx.createOscillator();
            o.type = "sine";
            o.frequency.value = f * m;
            const gain = s.ctx.createGain();
            gain.gain.value = g;
            o.connect(gain).connect(env);
            o.start(t0);
            o.stop(t0 + koniec + 0.1);
            osc.push(o);
          }
          env.gain.setValueAtTime(0, t0);
          if (rodzaj === "stuk") {
            env.gain.linearRampToValueAtTime(NUTA_MAX, t0 + 0.006);
            env.gain.exponentialRampToValueAtTime(0.0005, t0 + koniec);
          } else {
            env.gain.linearRampToValueAtTime(NUTA_MAX * 0.8, t0 + 0.09);
            env.gain.setValueAtTime(NUTA_MAX * 0.8, t0 + 0.95);
            env.gain.linearRampToValueAtTime(0, t0 + koniec);
          }
        } catch {
          /* dźwięk jest dodatkiem – scena działa bez niego */
        }
      },
    }),
    [barwa, dostepny],
  );
}

/**
 * Przełącznik dźwięku w scenie (domyślnie wyłączony). Stan pokazuje ikona (fale / przekreślenie) i kolor.
 * `h` – wysokość w jednostkach viewBox (scena podaje tyle, żeby na ekranie było co najmniej 40 px).
 */
export function PrzyciskDzwieku({
  x,
  y,
  h,
  fs,
  on,
  dostepny,
  onToggle,
}: {
  /** prawy górny róg */
  x: number;
  y: number;
  h: number;
  fs: number;
  on: boolean;
  dostepny: boolean;
  onToggle: () => void;
}) {
  const label = dostepny ? "dźwięk" : "brak dźwięku";
  const w = h * 1.12 + label.length * fs * 0.56 + h * 0.36;
  const x0 = x - w;
  const col = !dostepny ? F.dim : on ? F.accent : F.muted;
  const s = h / 40;
  const ix = x0 + h * 0.46;
  const iy = y + h / 2;
  const click = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
    if (dostepny) onToggle();
  };
  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={on}
      aria-label={!dostepny ? "Dźwięk niedostępny w tej przeglądarce" : on ? "Wyłącz dźwięk" : "Włącz dźwięk"}
      style={{ cursor: dostepny ? "pointer" : "default" }}
      onClick={click}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          click(e);
        }
      }}
    >
      <rect x={x0} y={y} width={w} height={h} rx={h / 2} fill={col} fillOpacity={on ? 0.2 : 0.1} stroke={col} strokeWidth={1.6} />
      <g transform={`translate(${ix} ${iy}) scale(${s})`} stroke={col} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M-9,-4 H-4 L3,-10 V10 L-4,4 H-9 Z" fill={col} fillOpacity={0.35} />
        {on ? (
          <>
            <path d="M7,-5 Q10,0 7,5" />
            <path d="M11,-9 Q16,0 11,9" />
          </>
        ) : (
          <path d="M8,-5 L16,5 M16,-5 L8,5" />
        )}
      </g>
      <text x={x0 + h * 1.12} y={iy} dominantBaseline="central" fontSize={fs} fontWeight={600} fill={col} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

/** Małżowina ucha (kanał słuchowy z lewej strony); (x, y) – wejście do kanału, `s` – skala. */
export function Ucho({ x, y, s = 1, color = F.text }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M9,5 C2,-10 6,-27 22,-27 C37,-27 42,-10 36,3 C32,11 31,17 27,24 C23,31 12,30 11,21"
        strokeWidth={2.6}
        fill="rgba(255,255,255,0.05)"
      />
      <path d="M15,-4 C12,-13 17,-19 23,-18 C30,-17 31,-8 27,-1 C24,4 23,9 20,13" strokeWidth={2} opacity={0.75} />
    </g>
  );
}

/** Pięć słupków „ile słychać”: zapalone do poziomu 0–1. Zwraca elementy do wstawienia w <g>. */
export function Poziom({ x, y, level, w = 9, gap = 4, hMax = 22 }: { x: number; y: number; level: number; w?: number; gap?: number; hMax?: number }) {
  const n = 5;
  const total = n * w + (n - 1) * gap;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const h = hMax * (0.3 + (0.7 * (i + 1)) / n);
        const on = level > (i + 0.35) / n;
        return (
          <rect
            key={i}
            data-slupek={i}
            x={x - total / 2 + i * (w + gap)}
            y={y - h}
            width={w}
            height={h}
            rx={2}
            fill={on ? F.accent : "rgba(255,255,255,0.14)"}
          />
        );
      })}
    </g>
  );
}

/** Słowo opisujące, ile słychać przy poziomie 0–1. */
export function slowoGlosnosci(level: number): string {
  // progi leżą między krokami suwaka powietrza (co 5%), żeby napis nie migotał na granicy
  if (level > 0.675) return "głośno";
  if (level > 0.375) return "ciszej";
  if (level > 0.125) return "cicho";
  if (level > 0.025) return "bardzo cicho";
  return "cisza";
}

export interface Kropka {
  x: number;
  y: number;
  /** kolejność znikania przy wypompowywaniu (0–1): kropkę widać, gdy `rank` < ilość powietrza */
  rank: number;
}

/** Powtarzalne, w miarę równomierne rozsypanie kropek w prostokącie (siatka z losowym przesunięciem). */
export function rozsyp(x0: number, x1: number, y0: number, y1: number, cell: number, seed: number): Kropka[] {
  const rnd = seeded(seed);
  const out: Kropka[] = [];
  const nx = Math.max(1, Math.round((x1 - x0) / cell));
  const ny = Math.max(1, Math.round((y1 - y0) / cell));
  const dx = (x1 - x0) / nx;
  const dy = (y1 - y0) / ny;
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const x = x0 + (i + 0.5 + (rnd() - 0.5) * 0.72) * dx;
      const y = y0 + (j + 0.5 + (rnd() - 0.5) * 0.72) * dy;
      out.push({ x, y, rank: rnd() });
    }
  }
  return out;
}

/** Wartość logiczna z YAML-u (`true`, "true", 1). */
export const logiczna = (v: unknown) => v === true || v === "true" || v === 1;
