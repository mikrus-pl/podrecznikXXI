import { useState } from "react";
import { Canvas, Pick, dot, tau } from "./motion";

// Ruch oczu i ściskanie miękkiego korpusu to dwa niezależne sygnały.
export function Guide() {
  const [pose, set] = useState(0);
  const [gaze, look] = useState(0);
  return (
    <div className="column">
      <div
        className="guides"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          look(((e.clientX - r.left) / r.width) * 2 - 1);
        }}
        onPointerLeave={() => look(0)}
      >
        <Canvas
          w={402}
          h={184}
          draw={(p, t) => {
            const palette = [
              ["#defff9", "#4be3cd", "#086b74"],
              ["#fff1c8", "#ffb65c", "#a0402b"],
              ["#f0e2ff", "#ad9dfd", "#392797"],
            ];
            palette.forEach(([shine, color, dark], i) => {
              p.save();
              const time = t + i * 1.1;
              const spin = pose === 1 ? Math.sin(time * 5) : 0;
              const bounce = pose === 2 ? Math.max(0, Math.sin(time * 4)) * 23 : Math.sin(time * 2.7) * 3;
              const turn = spin * 0.28 + Math.sin(time * 1.85) * 0.065 + gaze * 0.13;
              const squash = pose === 2 ? 0.07 * Math.cos(time * 8) : 0.017 * Math.sin(time * 3);
              p.translate(78 + i * 123, 98 - bounce);
              p.rotate(turn);
              p.scale(1 + squash, 1 - squash);
              const fill = p.createRadialGradient(-12, -22, 0, -13, -10, 62);
              fill.addColorStop(0, shine!);
              fill.addColorStop(0.38, color!);
              fill.addColorStop(0.81, dark!);
              fill.addColorStop(1, color!);
              p.fillStyle = fill;
              p.beginPath();
              for (let j = 0; j <= 180; j++) {
                const a = (tau * j) / 180;
                const r =
                  i === 0
                    ? 37 + 4.3 * Math.cos(4 * a)
                    : i === 1
                      ? 36 - 5.8 * Math.sin(5 * a)
                      : 33 / Math.pow(Math.cos(a) ** 4 + Math.sin(a) ** 4, 0.25);
                p.lineTo(r * Math.cos(a), r * Math.sin(a));
              }
              p.closePath();
              p.fill();
              p.translate(10 * gaze + spin * 9 + 2 * Math.cos(time * 1.21), 0);
              const blink = Math.abs(Math.sin(time * 0.99));
              for (const d of [-1, 1]) {
                p.save();
                p.translate(d * 10, 1);
                p.scale(1, blink < 0.083 ? 0.12 : 1.55);
                p.fillStyle = "#101329";
                dot(p, 0, 0, 4.7);
                p.fillStyle = "#fff9";
                dot(p, -1.4, -1.4, 1.1);
                p.restore();
              }
              p.restore();
            });
          }}
        />
      </div>
      <Pick label="Stan przewodnika" options={["Czeka", "Pracuje", "Gotowe"]} selected={pose} change={set} />
    </div>
  );
}
