import { useState } from "react";
import { Canvas, dot, haze, random, tau, type Pen } from "./motion";

export const orbNames = [
  "Working",
  "Searching",
  "Solving",
  "Listening",
  "Connecting",
  "Composing",
  "Breathing",
  "Weaving",
  "Shaping",
] as const;
const notes = [
  "Swobodne punkty zbierają się w gęstsze skupiska.",
  "Pas światła przeczesuje kulę z góry na dół.",
  "Punkty obracają się w regularnych rzędach.",
  "Kolejne równoleżniki rozszerzają się i gasną.",
  "Najbliższe punkty na chwilę łączą się w sieć.",
  "Gęsta siatka zapada się i wyłania po drugiej stronie.",
  "Miękki kontur rozszerza się i wraca do środka.",
  "Dwa pasma przechodzą na przemian nad sobą i pod sobą.",
  "Pierścień nabiera kątów, by po chwili wrócić do koła.",
];

const gold = "#ffc782",
  mint = "#72f6df",
  lilac = "#c0adff";
const randomPoint = random(9912);
const stars = Array.from({ length: 108 }, () => ({
  a: randomPoint() * tau,
  z: randomPoint() * 2 - 1,
  r: Math.cbrt(randomPoint()),
  phase: randomPoint() * tau,
}));

// Rzut punktu ze sfery obracanej niezależnie wokół dwóch osi. Znak głębokości decyduje o jasności.
function drawOrb(p: Pen, state: number, t: number, size: number, mono: boolean) {
  const full = size > 100;
  const scale = size * 0.37;
  p.translate(size / 2, size / 2);
  const tilt = 0.37 + 0.14 * Math.sin(0.82 * t);
  const ca = Math.cos(tilt),
    sa = Math.sin(tilt);
  const primary = mono ? "#edf4ff" : mint;
  const secondary = mono ? "#f8f2ed" : gold;
  const weight = full ? 1.7 : size > 55 ? 1.13 : 0.98;
  const emit = (x: number, y: number, z: number, light: number, color: string, radius = 1) => {
    p.fillStyle = color;
    p.globalAlpha = Math.min(1, (0.66 + z * 0.31) * light);
    dot(p, x * scale, y * scale, weight * radius * (0.86 + 0.25 * z));
  };
  if (full) {
    p.globalCompositeOperation = "lighter";
    haze(p, 0, 0, size * 0.48, primary + "13");
  }
  if (state === 0 || state === 4) {
    const n = full ? stars.length : 44;
    const points = stars.slice(0, n).map(({ a, z, r, phase }) => {
      const b = a + t * (state ? 0.64 : 0.55 + r * 0.5) + 0.32 * Math.sin(phase + t);
      const shell = state ? 1 : r * (0.92 + 0.19 * Math.sin(t * 2 + phase));
      const d = Math.sqrt(1 - z * z) * shell;
      const x = d * Math.cos(b),
        y = z * shell,
        depth = d * Math.sin(b);
      return { x, y: y * ca - depth * sa, z: y * sa + depth * ca, phase };
    });
    if (state === 4) {
      p.strokeStyle = primary;
      p.lineWidth = full ? 0.95 : 0.55;
      const reach = full ? 0.44 : 0.66;
      points.forEach((v, i) => {
        for (let j = 0; j < i; j++) {
          const q = points[j]!;
          const d = Math.hypot(v.x - q.x, v.y - q.y, v.z - q.z);
          if (d >= reach) continue;
          p.globalAlpha = (1 - d / reach) * (0.45 + 0.28 * v.z);
          p.beginPath();
          p.moveTo(v.x * scale, v.y * scale);
          p.lineTo(q.x * scale, q.y * scale);
          p.stroke();
        }
      });
    }
    for (const q of points)
      emit(q.x, q.y, q.z, 0.94 + 0.47 * Math.sin(q.phase + t * 2.7), q.phase > 5 ? secondary : primary, 1.15);
  } else if (state < 6) {
    const rows = state === 5 ? (full ? 34 : 19) : full ? 17 : 10;
    for (let i = 0; i < rows; i++) {
      const lat = ((i + 0.5) / rows - 0.5) * Math.PI;
      const count = Math.round(Math.cos(lat) * rows * 1.95);
      for (let j = 0; j < count; j++) {
        const a = t * (state === 1 ? 0.3 : 0.68) + (tau * (j + (i % 2) * 0.5)) / count;
        const b = Math.sin(lat);
        const ring = Math.cos(lat) * (state === 3 ? 1 + 0.115 * Math.sin(t * 4 - 6 * b) : 1);
        const x = ring * Math.cos(a),
          z = ring * Math.sin(a);
        let y = ca * b - sa * z,
          depth = sa * b + ca * z;
        let light = 0.94,
          color = primary;
        if (state === 1) {
          const beam = Math.exp(-25 * (y - 0.88 * Math.sin(t * 1.85)) ** 2);
          light = 0.4 + beam * 1.45;
          color = beam > 0.4 ? secondary : primary;
        } else if (state === 3) {
          light = 0.78 + 0.49 * Math.sin(t * 4 - 6 * b);
        } else if (state === 5) {
          y = y * 0.77 + 0.5 * Math.sin(2.4 * x + t * 2.1) * (0.68 - depth * 0.55);
          depth *= 0.91;
          light = 0.68 + 0.45 * Math.sin(t * 2.1 + 3 * x + 0.6 * y);
          color = mono ? primary : lilac;
        } else if (state === 2) {
          light = 0.94 + 0.2 * Math.cos(a * 4 + lat * 2);
          color = i % 4 === 0 ? secondary : primary;
        }
        emit(x, y, depth, light, color, state === 5 ? 0.73 : 1);
      }
    }
  } else {
    const count = full ? 132 : 52;
    const layers = state === 7 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * tau + t * 0.29;
      for (let k = 0; k < layers; k++) {
        const twist = 3 * a - t * 1.5 + Math.PI * k;
        const shape = (1 - Math.cos(t * 1.7)) * 0.5;
        let r = 0.87,
          z = Math.sin(t + 3 * a);
        if (state === 6) r += 0.085 * Math.cos(3 * a - t * 1.6) + 0.095 * Math.cos(t * 2);
        if (state === 7) {
          r += 0.145 * Math.sin(twist);
          z = Math.cos(twist);
        }
        if (state === 8) r *= 1 + shape * (1 / Math.pow(Math.cos(a) ** 6 + Math.sin(a) ** 6, 1 / 6) - 1);
        const length = full ? 9 : 4;
        for (let j = 0; j < length; j++) {
          const d = r + 0.105 * (j / length - 0.5);
          emit(d * Math.cos(a), d * Math.sin(a), z, 0.46 + (0.48 * j) / length, k ? secondary : primary, 0.65);
        }
      }
    }
  }
  p.globalAlpha = 1;
}
export function Orb({ state, size = 60, mono = false }: { state: number; size?: number; mono?: boolean }) {
  return <Canvas w={size} className="orb" draw={(p, t) => drawOrb(p, state, t, size, mono)} />;
}

export function OrbLibrary() {
  const [selected, set] = useState(5);
  const [mono, setMono] = useState(false);
  return (
    <div className="orb-library">
      <div className="orb-object gridbg">
        <Orb state={selected} size={252} mono={mono} />
        <div className="orb-readout" aria-live="polite">
          <h3>{orbNames[selected]}</h3>
          <p>{notes[selected]}</p>
        </div>
      </div>
      <div className="orb-settings">
        <div className="row">
          <span className="meta">Thinking Orbs</span>
          <button className="tone" aria-pressed={mono} onClick={() => setMono(!mono)}>
            Monochromatyczne
          </button>
        </div>
        <div className="orb-choices" role="group" aria-label="Ruch punktów">
          {orbNames.map((name, i) => (
            <button key={name} onClick={() => set(i)} aria-pressed={selected === i}>
              <Orb state={i} size={48} mono={mono} />
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
