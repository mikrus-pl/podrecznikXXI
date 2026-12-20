import { useEffect, useRef } from "react";

const turn = Math.PI * 2;
const rings = 144;
const sides = 24;
const radius = 0.54;

type Vertex = { x: number; y: number; z: number };
type Face = { corners: [number, number, number, number]; depth: number };

/** Trójlistnik. Przekrój rury leży w płaszczyźnie prostopadłej do stycznej. */
function makeKnot() {
  const vertices: Vertex[] = [];
  const faces: Face[] = [];
  for (let i = 0; i < rings; i++) {
    const t = turn * i / rings;
    const x = Math.sin(t) + 2 * Math.sin(2 * t);
    const y = Math.cos(t) - 2 * Math.cos(2 * t);
    const z = Math.sin(3 * t);
    const dx = Math.cos(t) + 4 * Math.cos(2 * t);
    const dy = -Math.sin(t) + 4 * Math.sin(2 * t);
    const dz = 3 * Math.cos(3 * t);
    const axis = Math.hypot(dx, dy);
    const length = Math.hypot(axis, dz);

    for (let j = 0; j < sides; j++) {
      const u = radius * Math.cos(turn * j / sides);
      const v = radius * Math.sin(turn * j / sides);
      vertices.push({
        x: x - u * dy / axis - v * dx * dz / (axis * length),
        y: y + u * dx / axis - v * dy * dz / (axis * length),
        z: z + v * axis / length,
      });
      const row = i * sides;
      const next = ((i + 1) % rings) * sides;
      const k = (j + 1) % sides;
      faces.push({ corners: [row + j, next + j, next + k, row + k], depth: 0 });
    }
  }
  return { vertices, faces };
}

/** Rzut ortogonalny bez WebGL. Bufory i siatka żyją wyłącznie na stronie katalogu. */
function renderer(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Brak kontekstu 2D dla modelu węzła.");
  const { vertices, faces } = makeKnot();
  const projected = vertices.map(() => ({ x: 0, y: 0, z: 0 }));
  const mesh = Array.from({ length: 64 }, (_, i) =>
    `rgb(${167 + i * 1.9} ${49 + i * 1.95} ${9 + i * 1.07})`);
  const highlights = Array.from({ length: sides }, (_, i) => 10 * Math.sin(i * turn / sides));
  return (yaw: number, pitch: number) => {
    const scale = canvas.width / 7.28;
    const sy = Math.sin(yaw), cy = Math.cos(yaw);
    const sx = Math.sin(pitch), cx = Math.cos(pitch);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-0.25);
    for (let i = 0; i < vertices.length; i++) {
      const { x, y, z } = vertices[i]!;
      const depth = z * cy - x * sy;
      const point = projected[i]!;
      point.x = (x * cy + z * sy) * scale;
      point.y = (y * cx - depth * sx) * scale;
      point.z = y * sx + depth * cx;
    }
    for (const face of faces) {
      const [a, b, c, d] = face.corners;
      face.depth = (projected[a]!.z + projected[b]!.z + projected[c]!.z + projected[d]!.z) / 4;
    }
    faces.sort((a, b) => a.depth - b.depth);
    ctx.lineWidth = canvas.width / 363;
    ctx.lineJoin = "round";
    ctx.fillStyle = "#090f19";
    for (const { corners, depth } of faces) {
      const a = projected[corners[0]]!, b = projected[corners[1]]!;
      const c = projected[corners[2]]!, d = projected[corners[3]]!;
      const area = (b.x - a.x) * (d.y - a.y) - (d.x - a.x) * (b.y - a.y);
      if (area > 0) continue;
      const light = 32 + depth * 12 + highlights[corners[0] % sides]!;
      ctx.strokeStyle = mesh[Math.min(63, Math.max(0, Math.round(light)))]!;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(c.x, c.y);
      ctx.lineTo(d.x, d.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  };
}

export function Knot() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const rotate = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const surface = canvas.current!;
    const button = rotate.current!;
    const paint = renderer(surface);
    let yaw = 0, pitch = -0.07;
    let frame = 0;
    let drag: { id: number; x: number; y: number } | null = null;

    function draw() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => paint(yaw, pitch));
    }
    const size = new ResizeObserver(() => {
      const pixels = Math.round(surface.clientWidth * Math.min(devicePixelRatio, 2));
      if (pixels > 0 && surface.width !== pixels) {
        surface.width = surface.height = pixels;
        draw();
      }
    });
    size.observe(surface);
    function start(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      cancelAnimationFrame(frame);
      surface.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    }
    function move(e: PointerEvent) {
      if (e.pointerId !== drag?.id) return;
      yaw += (e.clientX - drag.x) * Math.PI / surface.clientWidth;
      pitch -= (e.clientY - drag.y) * Math.PI / surface.clientWidth;
      drag.x = e.clientX;
      drag.y = e.clientY;
      draw();
    }
    function stop() { drag = null; }
    function spin() {
      cancelAnimationFrame(frame);
      const from = yaw;
      const startTime = performance.now();
      const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 850;
      function animate(now: number) {
        const t = duration ? Math.min(1, (now - startTime) / duration) : 1;
        yaw = from + (1 - Math.cos(t * Math.PI)) * Math.PI / 4;
        paint(yaw, pitch);
        if (t < 1) frame = requestAnimationFrame(animate);
      }
      frame = requestAnimationFrame(animate);
    }
    surface.addEventListener("pointerdown", start);
    surface.addEventListener("pointermove", move);
    surface.addEventListener("lostpointercapture", stop);
    button.addEventListener("click", spin);
    return () => {
      size.disconnect();
      cancelAnimationFrame(frame);
      surface.removeEventListener("pointerdown", start);
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("lostpointercapture", stop);
      button.removeEventListener("click", spin);
    };
  }, []);
  return (
    <div className="topic-knot">
      <svg className="topic-orbit" viewBox="0 0 620 360" fill="none" stroke="currentColor" aria-hidden="true">
        <ellipse cx="310" cy="190" rx="296" ry="75" transform="rotate(-16 310 190)" strokeDasharray="3 5"/>
        <path d="M544 306h65m-32-33v66" opacity=".56"/>
        <path d="M520 370q41-92 105-110" strokeDasharray="2 4" opacity=".52"/>
      </svg>
      <canvas ref={canvas} width="1" height="1" role="img" aria-label="Trójlistnik, węzeł przestrzenny. Przeciągnij, aby go obrócić."/>
      <button ref={rotate} type="button" title="Obróć węzeł" aria-label="Obróć węzeł o ćwierć obrotu">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2.5 11A9.6 9.6 0 0 1 20 6.5l1.4 2.3M21.4 3.5v5.3H16M21.5 13A9.6 9.6 0 0 1 4 17.5l-1.4-2.3m0 5.3v-5.3H8"/>
        </svg>
      </button>
    </div>
  );
}
