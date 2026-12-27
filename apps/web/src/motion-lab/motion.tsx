import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

export const Motion = createContext({ paused: false, speed: 1 });
export const tau = Math.PI * 2;
export const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
export const ease = (n: number) => clamp(n) ** 2 * (3 - 2 * clamp(n));
export type Pen = CanvasRenderingContext2D;
export type Painter = (pen: Pen, seconds: number, dt: number) => void;

export function useMotionPreference() {
  const [reduced, set] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => set(query.matches);
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);
  return reduced;
}

// Jeden zegar na całą pracownię. Poza kadrem sceny zachowują własną fazę.
type Tick = (delta: number) => void;
const painters = new Set<Tick>();
let frame = 0;
let last = 0;
function advance(now: number) {
  const elapsed = now - last;
  if (elapsed >= 1000 / 60 - 1) {
    last = now;
    for (const tick of painters) tick(Math.min(0.06, elapsed / 1000));
  }
  if (painters.size) frame = requestAnimationFrame(advance);
}
function subscribe(tick: Tick) {
  if (!painters.size) {
    last = performance.now();
    frame = requestAnimationFrame(advance);
  }
  painters.add(tick);
  return () => {
    painters.delete(tick);
    if (!painters.size) cancelAnimationFrame(frame);
  };
}

export function useScene<T extends HTMLElement>(
  ref: RefObject<T | null>,
  draw: (el: T, t: number, dt: number) => void,
  running = true,
) {
  const { paused, speed } = useContext(Motion);
  const t = useRef(0);
  const paint = useRef(draw);
  useLayoutEffect(() => {
    paint.current = draw;
    if (paused || !running) draw(ref.current!, t.current, 0);
  });
  useLayoutEffect(() => {
    const el = ref.current!;
    const tick = (delta: number) => {
      t.current += delta * speed;
      paint.current(el, t.current, delta * speed);
    };
    let visible = false;
    let off: (() => void) | undefined;
    function update() {
      off?.();
      off = undefined;
      if (!visible || document.hidden) return;
      tick(0);
      if (!paused && running) off = subscribe(tick);
    }
    const observer = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1]!.isIntersecting;
      update();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      off?.();
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [ref, paused, speed, running]);
}

export function Canvas({
  w,
  h = w,
  draw,
  className = "",
  running = true,
}: {
  w: number;
  h?: number;
  draw: Painter;
  className?: string;
  running?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const dpr = Math.min(2, window.devicePixelRatio);
  useScene(
    ref,
    (el, t, dt) => {
      const p = el.getContext("2d")!;
      p.setTransform(el.width / w, 0, 0, el.height / h, 0, 0);
      p.clearRect(0, 0, w, h);
      p.save();
      draw(p, t, dt);
      p.restore();
    },
    running,
  );
  return (
    <canvas
      aria-hidden="true"
      ref={ref}
      className={className}
      width={Math.round(w * dpr)}
      height={Math.round(h * dpr)}
    />
  );
}

export function dot(p: Pen, x: number, y: number, r: number) {
  p.beginPath();
  p.arc(x, y, r, 0, tau);
  p.fill();
}
export function haze(p: Pen, x: number, y: number, r: number, color: string) {
  const fill = p.createRadialGradient(x, y, 0, x, y, r);
  fill.addColorStop(0, color);
  fill.addColorStop(1, color.slice(0, 7) + "00");
  p.fillStyle = fill;
  p.fillRect(x - r, y - r, 2 * r, 2 * r);
}
export function random(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function Pick({
  options,
  selected,
  change,
  label,
}: {
  options: readonly string[];
  selected: number;
  change: (index: number) => void;
  label: string;
}) {
  return (
    <div className="pick" role="group" aria-label={label}>
      {options.map((option, i) => (
        <button key={option} aria-pressed={i === selected} onClick={() => change(i)}>
          {option}
        </button>
      ))}
    </div>
  );
}

const paths = {
  play: "M6 4v16l13-8Z",
  pause: "M8 5v14M16 5v14",
  replay: "M3 4v6h6M3.3 10a9 9 0 1 1 2 8",
  next: "M4 12h16m-7-7 7 7-7 7",
  back: "M20 12H4m7-7-7 7 7 7",
  plus: "M12 5v14M5 12h14",
  search: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM15 15l5 5",
  launch: "M6 18 18 6M6 6h12v12",
  close: "M5 5l14 14m0-14L5 19",
  check: "m4 12 5 5 11-11",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.25M3 12h.25M3 18h.25",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  spark: "M12 2Q12 12 22 12 12 12 12 22 12 12 2 12 12 12 12 2Z",
  home: "M3 11l9-8 9 8M5 10v10h14V10",
  more: "M5 12h.2M12 12h.2M19 12h.2",
};
export function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={name === "pause" ? 3 : 1.8}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
