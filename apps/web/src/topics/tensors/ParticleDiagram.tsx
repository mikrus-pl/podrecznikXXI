import { useEffect, useRef, type ReactNode } from "react";
import { paintCloud, paintFlow, type Strand } from "./particles";
import "./particles.css";

type DiagramProps = {
  width: number;
  height: number;
  className: string;
  strands: readonly Strand[];
  children: ReactNode;
  label?: string;
  large?: boolean;
  signal?: number;
  focus?: Strand["color"];
};

/** Wspólny układ współrzędnych dla danych, tekstu i cząstek. Napisy zawsze pozostają wektorowe. */
export function ParticleDiagram({ width, height, className, strands, children, label, large = false, signal, focus }: DiagramProps) {
  const cloud = useRef<HTMLCanvasElement>(null);
  const flow = useRef<HTMLCanvasElement>(null);
  const replay = useRef<(() => void) | null>(null);
  const highlighted = useRef(focus);

  useEffect(() => {
    const base = cloud.current!;
    const pulse = flow.current!;
    const ctx = base.getContext("2d")!;
    const overlay = pulse.getContext("2d")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let playingArea = false;
    let frame = 0;
    const duration = 1800;
    let routes: ReturnType<typeof paintCloud> | undefined;
    let started = 0;
    let last = 0;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      overlay.clearRect(0, 0, width, height);
    }

    function tick(now: number) {
      const elapsed = now - started;
      if (elapsed >= duration || !routes) return stop();
      if (now - last >= 1000 / 40) {
        overlay.clearRect(0, 0, width, height);
        paintFlow(overlay, strands, routes, large, Math.max(0, elapsed / duration), highlighted.current);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }

    function play() {
      if (!playingArea || !routes?.length || document.hidden || motion.matches) return;
      stop();
      started = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function measure() {
      if (!visible || !base.clientWidth) return;
      const scale = base.clientWidth * Math.min(devicePixelRatio, 2) / width;
      const w = Math.round(width * scale), h = Math.round(height * scale);
      if (routes && base.width === w && base.height === h) return;
      for (const canvas of [base, pulse]) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(w / width, 0, 0, h / height, 0, 0);
      overlay.setTransform(w / width, 0, 0, h / height, 0, 0);
      routes = paintCloud(ctx, strands, large, scale);
    }

    if (!strands.length) {
      ctx.clearRect(0, 0, width, height);
      return;
    }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry!.isIntersecting;
      playingArea = visible && entry!.intersectionRatio >= .3;
      if (visible) measure();
      if (playingArea) play();
      else stop();
    }, { threshold: [0, .3] });
    const resize = new ResizeObserver(measure);
    intersection.observe(base);
    resize.observe(base);
    motion.addEventListener("change", stop);
    document.addEventListener("visibilitychange", stop);
    replay.current = play;
    return () => {
      replay.current = null;
      intersection.disconnect();
      resize.disconnect();
      motion.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", stop);
      stop();
    };
  }, [width, height, strands, large]);

  useEffect(() => {
    highlighted.current = focus;
    replay.current?.();
  }, [signal, focus]);

  return (
    <div className={`particle-diagram ${className}`} onPointerEnter={() => replay.current?.()}>
      <canvas ref={cloud} aria-hidden="true" />
      <canvas ref={flow} aria-hidden="true" />
      <svg viewBox={`0 0 ${width} ${height}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={!label}>
        {children}
      </svg>
    </div>
  );
}
