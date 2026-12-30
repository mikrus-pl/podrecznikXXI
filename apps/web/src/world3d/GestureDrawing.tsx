import { useEffect, useId, useRef, useState } from "react";
import { type DrawnHand, type DrawnModel, type Gesture, knuckles, palm, poses } from "./gestures";

type Point = readonly [number, number];
const list = (points: readonly Point[]) => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
/** Palec jako gładki łuk przez środkowy staw. */
const bend = ([a, b, c]: readonly Point[]) =>
  `M${a!.join(" ")}Q${(2 * b![0] - (a![0] + c![0]) / 2).toFixed(1)} ${(2 * b![1] - (a![1] + c![1]) / 2).toFixed(1)} ${c!.map(n => n.toFixed(1)).join(" ")}`;

/** Dłoń: każdy palec ma własny obrys, więc widać je także wtedy, gdy się stykają. Podwinięte leżą na wnętrzu dłoni. */
function Hand({ from, to, mix, x, y, size = 1, left, hold = 0 }: DrawnHand) {
  const mask = useId();
  const a = poses[from];
  const b = poses[to];
  const fingers = knuckles.map((base, i): Point[] => {
    const at = (k: 0 | 1 | 2 | 3) => a[i]![k] + (b[i]![k] - a[i]![k]) * mix;
    return [base, [at(0), at(1)], [at(2), at(3)]];
  });
  const curled = (f: Point[]) => f[2]![1] - f[1]![1] > 4;
  // Od małego palca do kciuka: bliższe zasłaniają dalsze.
  const order = [4, 3, 2, 1, 0].map(i => fingers[i]!);
  const folded = curled(fingers[2]!);
  const back = order.filter(f => !curled(f) && !(folded && f === fingers[0]));
  const front = order.filter(f => !back.includes(f));
  const finger = (f: Point[], i: number) => (
    <g key={i}>
      <path className="hand-edge" d={bend(f)} />
      <path className="hand-skin" d={bend(f)} />
    </g>
  );
  const tip = fingers[1]![2]!;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${left ? -size : size} ${size}) translate(-50 -56)`}>
      {/* Przedramię rozpływa się, zamiast urywać. */}
      <linearGradient id={`${mask}g`} x1="0" y1="0" x2="0" y2="1"><stop offset=".78" stopColor="#fff" /><stop offset=".97" stopColor="#000" /></linearGradient>
      <mask id={mask} maskUnits="userSpaceOnUse" x="-20" y="-10" width="140" height="146"><rect x="-20" y="-10" width="140" height="146" fill={`url(#${mask}g)`} /></mask>
      <g mask={`url(#${mask})`}>
        <polygon className="hand-edge" points={list(palm)} />
        {back.map(finger)}
        <polygon className="hand-skin" points={list(palm)} />
        {front.map(finger)}
      </g>
      {hold > 0.01 && (
        <circle className="hand-hold" cx={tip[0]} cy={tip[1]} r="16" pathLength="1" strokeDasharray={`${hold} 1`} transform={`rotate(-90 ${tip[0]} ${tip[1]})`} />
      )}
    </g>
  );
}

const corners = [-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x, y, z] as const)));
const faces: { normal: readonly [number, number, number]; ring: number[] }[] = [0, 1, 2].flatMap(axis => [-1, 1].map(side => {
  const [u, v] = [(axis + 1) % 3, (axis + 2) % 3];
  const ring = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) =>
    corners.findIndex(c => c[axis] === side && c[u!] === p && c[v!] === q));
  const normal = [0, 0, 0];
  normal[axis] = side;
  return { normal: normal as unknown as readonly [number, number, number], ring };
}));

/** Model na rysunku: sześcian, a w nim mniejszy. Wejście w głąb otwiera duży i powiększa mały. */
function Cube({ x, y, size, yaw, pitch, roll, inside }: DrawnModel) {
  const turn = ([px, py, pz]: readonly [number, number, number]) => {
    const ax = px * Math.cos(yaw) + pz * Math.sin(yaw), az = -px * Math.sin(yaw) + pz * Math.cos(yaw);
    const by = py * Math.cos(pitch) - az * Math.sin(pitch), bz = py * Math.sin(pitch) + az * Math.cos(pitch);
    return [ax * Math.cos(roll) - by * Math.sin(roll), ax * Math.sin(roll) + by * Math.cos(roll), bz] as const;
  };
  const box = (half: number, name: string, opacity: number) => opacity > 0.02 && (
    <g className={name} opacity={opacity}>
      {faces.map((f, i) => ({ i, f, n: turn(f.normal) })).sort((p, q) => p.n[2] - q.n[2]).map(({ i, f, n }) => (
        <polygon key={i} fillOpacity={n[2] > 0 ? 0.12 + 0.22 * Math.max(0, n[2] * 0.5 - n[1] * 0.6) : 0} strokeOpacity={n[2] > 0 ? 1 : 0.28}
          points={list(f.ring.map(k => { const c = turn(corners[k]!); const s = 1 / (1 - c[2] * 0.12); return [x + c[0] * half * s, y + c[1] * half * s]; }))} />
      ))}
    </g>
  );
  const half = size * 0.72;
  return (
    <>
      {box(half * (1 + 1.1 * inside), "cube-outer", 1 - inside)}
      {box(half * (0.42 + 0.5 * inside), "cube-inner", 0.5 + 0.5 * inside)}
    </>
  );
}

/** Rysunek gestu. `play` puszcza ruch; bez niego i przy ograniczonym ruchu zostaje najbardziej czytelna chwila. */
export function GestureDrawing({ gesture, play = false }: { gesture: Gesture; play?: boolean }) {
  const root = useRef<SVGSVGElement>(null);
  const [t, setT] = useState(gesture.still);

  useEffect(() => {
    setT(gesture.still);
    if (!play || !root.current || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      setT((((now - start) / 1000 / gesture.seconds) % 1 + 1) % 1);
      frame = requestAnimationFrame(tick);
    };
    // Rysunek poza ekranem nie pracuje.
    const eye = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      start = 0;
      if (entry?.isIntersecting) frame = requestAnimationFrame(tick);
    });
    eye.observe(root.current);
    return () => {
      eye.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [gesture, play]);

  const { hands, model } = gesture.draw(t);
  return (
    <svg ref={root} className="gesture-drawing" viewBox="0 0 320 220" aria-hidden="true">
      <Cube {...model} />
      {hands.map((hand, i) => <Hand key={i} {...hand} />)}
    </svg>
  );
}
