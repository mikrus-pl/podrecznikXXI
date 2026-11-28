/**
 * Pomocniki scen cieplnych zespołu H8 (SVG, bez three.js): `krzywa-grzania`, `temperatura-i-energia-wewnetrzna`,
 * `obieg-lodowki`.
 *
 * - `useAnimTime(active)` – czas animacji (sekundy) płynący tylko wtedy, gdy `active`; w spoczynku scena stoi.
 * - `useBurst(key, s, enabled)` – „krótki ruch po zmianie”: przez `s` sekund po zmianie `key` zwraca true
 *   (scena ożywa po wejściu w krok albo przesunięciu suwaka, a potem zatrzymuje się sama).
 * - `useAutoplayValue` – odtwarzanie: scena sama zwiększa wartość suwaka, aż dojdzie do końca.
 * - `reflect` – ruch tam i z powrotem w przedziale (odbicia od ścianek) liczony wprost z czasu – deterministyczny.
 * - `ArrowLine` – płaska strzałka SVG o zadanej grubości (strumień energii).
 */
import { useEffect, useRef, useState } from "react";
import { useScene } from "../kit";
import { fmt } from "./svg-wspolne";

/** Liczba po polsku z prawdziwym znakiem minus (−), nie dywizem. */
export const fm = (n: number, digits = 1) => fmt(n, digits).replace("-", "−");

export function useAnimTime(active: boolean): number {
  const [t, setT] = useState(0);
  const tRef = useRef(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      tRef.current += dt;
      setT(tRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  return t;
}

export function useBurst(key: string, seconds: number, enabled: boolean): boolean {
  const [on, setOn] = useState(enabled);
  useEffect(() => {
    if (!enabled) {
      setOn(false);
      return;
    }
    setOn(true);
    const id = window.setTimeout(() => setOn(false), seconds * 1000);
    return () => window.clearTimeout(id);
  }, [key, enabled, seconds]);
  return on;
}

/**
 * Gdy `playKey` jest włączony, co `ms` milisekund zwiększa `key` o `inc` aż do `max`, potem sam wyłącza
 * odtwarzanie. Włączenie odtwarzania na samym końcu zaczyna od `min`.
 */
export function useAutoplayValue(playKey: string, key: string, value: number, opts: { min: number; max: number; inc: number; ms: number }) {
  const scene = useScene();
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const playing = !!scene.state[playKey];
  const fresh = useRef(true);
  const { min, max, inc, ms } = opts;
  useEffect(() => {
    if (!playing) {
      fresh.current = true;
      return;
    }
    const atEnd = value >= max - 1e-9;
    const id = window.setTimeout(
      () => {
        if (atEnd) {
          if (fresh.current) setValue.current(key, min);
          else setValue.current(playKey, false);
        } else {
          setValue.current(key, Math.min(max, Math.round((value + inc) * 1000) / 1000));
        }
        fresh.current = false;
      },
      atEnd ? 60 : ms,
    );
    return () => window.clearTimeout(id);
  }, [playing, value, key, playKey, min, max, inc, ms]);
  return playing;
}

/** Położenie punktu odbijającego się w przedziale [a, b] (startuje z x0, prędkość v). */
export function reflect(x0: number, v: number, t: number, a: number, b: number): number {
  const L = b - a;
  if (L <= 0) return a;
  let u = (x0 - a + v * t) % (2 * L);
  if (u < 0) u += 2 * L;
  return a + (u <= L ? u : 2 * L - u);
}

/** Barwa między dwoma kolorami hex (t = 0…1). */
export function mixHex(c1: string, c2: string, t: number): string {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1);
  const b = p(c2);
  const k = Math.min(1, Math.max(0, t));
  return `rgb(${a.map((v, i) => Math.round(v + (b[i]! - v) * k)).join(",")})`;
}

/** Płaska strzałka od (x1,y1) do (x2,y2); `w` – grubość trzonu. */
export function ArrowLine({ x1, y1, x2, y2, w, color, opacity = 1 }: { x1: number; y1: number; x2: number; y2: number; w: number; color: string; opacity?: number }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L;
  const uy = dy / L;
  const head = Math.min(L * 0.6, Math.max(12, w * 1.6));
  const hw = Math.max(w * 1.05, 8);
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const nx = -uy;
  const ny = ux;
  const d = [
    `M${x1 + (nx * w) / 2},${y1 + (ny * w) / 2}`,
    `L${bx + (nx * w) / 2},${by + (ny * w) / 2}`,
    `L${bx + nx * hw},${by + ny * hw}`,
    `L${x2},${y2}`,
    `L${bx - nx * hw},${by - ny * hw}`,
    `L${bx - (nx * w) / 2},${by - (ny * w) / 2}`,
    `L${x1 - (nx * w) / 2},${y1 - (ny * w) / 2}`,
    "Z",
  ].join(" ");
  return <path d={d} fill={color} fillOpacity={opacity} pointerEvents="none" />;
}
