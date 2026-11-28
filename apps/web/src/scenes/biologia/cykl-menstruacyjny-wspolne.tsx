/**
 * Pomocnik scen zespołu H12 (cykl-menstruacyjny, ciaza-i-lozysko, skutecznosc-metod): szerokość viewBox
 * dobierana do prawdziwej szerokości płótna w pikselach, tak żeby napisy miały podobną wielkość
 * na telefonie (płótno ok. 330 px, prawie kwadratowe) i na komputerze (płótno obok panelu kroków ok. 530 px).
 * Samo `aspect` tego nie rozróżnia – oba płótna są prawie kwadratowe.
 */
import { useEffect, useRef, useState } from "react";
import { clamp } from "./svg-wspolne";

/** ile pikseli ekranu przypada na jednostkę viewBox (napis 22 j. ≈ 16 px na komputerze, ≥ 13 px na telefonie) */
const PX_PER_UNIT = 0.75;

export function useStageFrame<T extends Element>(opts: { minW?: number; maxW?: number } = {}) {
  const { minW = 560, maxW = 960 } = opts;
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 530, h: 480 });
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => {
      const r = e?.contentRect;
      if (!r || r.height < 10 || r.width < 10) return;
      const w = Math.round(r.width / 10) * 10;
      const h = Math.round(r.height / 10) * 10;
      setSize((o) => (o.w === w && o.h === h ? o : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const aspect = size.w / size.h;
  const W = Math.round(clamp(size.w / PX_PER_UNIT, minW, maxW) / 20) * 20;
  /** układ szeroki (dwie kolumny) – tylko gdy płótno jest wyraźnie poziome i duże */
  const wide = aspect >= 1.25 && W >= 900;
  return { ref, aspect, W, wide };
}
