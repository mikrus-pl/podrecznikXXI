import { useEffect, useRef, useState } from "react";
import type { HeroEngine } from "./engine";
import type { HeroShape } from "./forms";
import "./ParticleFigure.css";

/**
 * Rysunek z cząstek w lekcji – ten sam silnik i styl co scena otwarcia strony głównej, ale bez planety i postaci:
 * sam kształt na przezroczystym tle. Kolejne kształty (`figures`) wybiera `current`; przejście to przemiana
 * tych samych cząstek. Rysunek można złapać i obrócić.
 *
 * Skąd kształty: scena podaje własne w `shapes` (zdefiniowane w jej pliku – wtedy ładują się tylko z tą lekcją),
 * a nazwy, których tam nie ma, są brane z `forms.ts` (kształty sceny otwarcia i ich warianty).
 *
 * Do użycia w scenach lekcji (`scenes/<przedmiot>/<nazwa>-z-czastek.scene.tsx`): scena czyta krok przewodnika
 * przez `useSceneValue` i przekazuje nazwę kształtu. To ilustracja do oglądania, nie formularz – nadaje się tam,
 * gdzie lekcja coś pokazuje (budowa, kształt, przemiana), a nie tam, gdzie uczeń ma coś ustawiać i mierzyć.
 */
export function ParticleFigure({
  figures,
  current,
  shapes,
  still = false,
  label,
  morphSeconds,
  frame,
  hint = true,
}: {
  figures: string[];
  current: string;
  shapes?: Record<string, HeroShape>;
  still?: boolean;
  label: string;
  /** czas przemiany między kształtami (s) – krótszy tam, gdzie kształt zmienia się pod palcem */
  morphSeconds?: number;
  /** kadr dla płaskich, szerokich kształtów: połowa szerokości i wysokości, które mają się zmieścić */
  frame?: { halfW: number; halfH: number };
  /** podpowiedź „przeciągnij, żeby obrócić” */
  hint?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<HeroEngine | null>(null);
  const [failed, setFailed] = useState(false);
  const index = Math.max(0, figures.indexOf(current));
  const indexRef = useRef(index);
  indexRef.current = index;
  const key = figures.join("|");
  // kształty sceny są stałe (obiekt modułu) – trzymamy je w referencji, żeby nie budować silnika od nowa
  const shapesRef = useRef(shapes);
  shapesRef.current = shapes;
  const frameRef = useRef(frame);
  frameRef.current = frame;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    let engine: HeroEngine | null = null;
    let gone = false;
    let ro: ResizeObserver | undefined;
    let io: IntersectionObserver | undefined;
    void import("./engine")
      .then(({ HeroEngine }) => {
        if (gone) return;
        engine = new HeroEngine(canvas, {
          figures: key.split("|"),
          shapes: shapesRef.current,
          morphSeconds,
          frame: frameRef.current,
          reducedMotion: still || window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          mode: "figure",
          onForm: () => {},
          onFail: () => setFailed(true),
          dragTarget: wrap,
        });
        engineRef.current = engine;
        if (import.meta.env.DEV) (window as unknown as { __figure?: HeroEngine }).__figure = engine;
        const e = engine;
        const measure = () => {
          const r = wrap.getBoundingClientRect();
          e.resize(r.width, r.height, { x: 0, y: 0, w: r.width, h: r.height });
        };
        measure();
        ro = new ResizeObserver(measure);
        ro.observe(wrap);
        // cząstki składają się w rysunek, gdy ten pojawia się na ekranie; poza ekranem pętla stoi
        io = new IntersectionObserver((entries) => e.setVisible(Boolean(entries[0]?.isIntersecting)), { threshold: 0.05 });
        io.observe(wrap);
        if (indexRef.current !== 0) e.goTo(indexRef.current);
      })
      .catch(() => !gone && setFailed(true));
    return () => {
      gone = true;
      ro?.disconnect();
      io?.disconnect();
      engine?.destroy();
      engineRef.current = null;
    };
  }, [key, still, morphSeconds]);

  useEffect(() => {
    engineRef.current?.goTo(index);
  }, [index]);

  return (
    <div ref={wrapRef} className="pfig" role="img" aria-label={label}>
      <canvas ref={canvasRef} aria-hidden="true" />
      {failed ? (
        <p className="pfig-fail">Ta przeglądarka nie wyświetla grafiki 3D. Opis rysunku znajdziesz w krokach obok.</p>
      ) : (
        hint && (
          <span className="pfig-hint mono" aria-hidden="true">
            przeciągnij, żeby obrócić
          </span>
        )
      )}
    </div>
  );
}
