/**
 * Pomocnicze rzeczy dla scen SVG biologii (liceum): spokojna paleta, układ zależny od proporcji płótna
 * i „odtwarzanie” – scena sama przesuwa suwak (pokolenie, dzień) krok po kroku.
 */
import { useEffect, useRef, useState } from "react";
import { useScene } from "../kit";

/** Paleta zgodna z portalem: jeden akcent (lime), reszta stonowana. */
export const B = {
  text: "#f2f1f8",
  muted: "#aeacc4",
  dim: "#7c7a95",
  line: "rgba(255,255,255,0.14)",
  panel: "rgba(255,255,255,0.045)",
  accent: "#c8f257",
  sun: "#ecc35a",
  cyan: "#6fcde6",
  violet: "#9d8cf5",
  pink: "#ec7aa2",
  mint: "#5fd3a3",
} as const;

export const FONT = "Inter Variable, Inter, system-ui, sans-serif";

/**
 * Proporcje płótna SVG (szerokość / wysokość). Na telefonie płótno jest prawie kwadratowe, na komputerze
 * szerokie – scena wybiera wtedy inny układ, żeby napisy nie robiły się mikroskopijne.
 */
export function useStageAspect<T extends Element>() {
  const ref = useRef<T>(null);
  const [aspect, setAspect] = useState(1.6);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => {
      const r = e?.contentRect;
      if (!r || r.height < 10) return;
      const a = Math.round((r.width / r.height) * 20) / 20;
      setAspect((old) => (old === a ? old : a));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, aspect };
}

/**
 * Odtwarzanie: gdy przełącznik `playKey` jest włączony, scena co `ms` milisekund zwiększa wartość `key`
 * o `inc`, aż dojdzie do `max` – wtedy sama wyłącza odtwarzanie. Włączenie na końcu zaczyna od `min`.
 */
export function useAutoplay(playKey: string, key: string, value: number, opts: { min: number; max: number; inc: number; ms: number }) {
  const scene = useScene();
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const playing = !!scene.state[playKey];
  const { min, max, inc, ms } = opts;
  // „świeże” odtwarzanie: przycisk dopiero włączony – na końcu skali zaczynamy od początku zamiast stawać
  const fresh = useRef(true);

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

/** Losowanie z rozkładu normalnego (Box–Muller) na bazie podanego generatora. */
export function gauss(rnd: () => number) {
  const u = Math.max(1e-9, rnd());
  const v = rnd();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Mieszanie dwóch kolorów #rrggbb. */
export function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(lerp(v, pb[i]!, clamp(t, 0, 1))));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}
