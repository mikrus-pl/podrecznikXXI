import { useEffect, useRef } from "react";

/** Spokojne pole gwiazd z lekką paralaksą za kursorem. Lekkie: jeden canvas, do ~140 białych punktów. */
export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;

    type Star = { x: number; y: number; z: number; r: number; tw: number };
    let stars: Star[] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(140, (w * h) / 11000));
      stars = Array.from({ length: count }, () => {
        const z = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          z,
          r: 0.3 + z * 1.1,
          tw: Math.random() * Math.PI * 2,
        };
      });
    };

    const draw = (t: number) => {
      tx += (mx - tx) * 0.04;
      ty += (my - ty) * 0.04;
      const scrollY = window.scrollY;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const px = (s.x + tx * s.z * 24 + w) % w;
        const py = (s.y + ty * s.z * 24 - scrollY * s.z * 0.15 + h * 10) % h;
        const twinkle = reduced ? 1 : 0.75 + 0.25 * Math.sin(t * 0.0008 + s.tw);
        ctx.globalAlpha = (0.12 + s.z * 0.45) * twinkle;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX / w - 0.5;
      my = e.clientY / h - 0.5;
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    const onScroll = () => reduced && requestAnimationFrame(draw);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="cosmos" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
