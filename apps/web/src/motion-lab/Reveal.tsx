import { useContext, useRef, useState } from "react";
import { Canvas, Icon, Motion, Pick, clamp, ease, random, tau, type Pen } from "./motion";

// Trzy rzeczywiście obliczane obrazy zbioru Julii dla różnych parametrów c.
const params = [
  [-0.8, 0.156],
  [-0.12, 0.748],
  [0.285, 0.01],
] as const;
const images = new Map<number, HTMLCanvasElement>();
function julia(index: number) {
  const cached = images.get(index);
  if (cached) return cached;
  const [a, b] = params[index]!;
  const surface = document.createElement("canvas");
  const size = 480;
  surface.width = surface.height = size;
  const p = surface.getContext("2d")!;
  const pixels = p.createImageData(size, size);
  const ramp = [
    [6, 12, 25],
    [16, 38, 78],
    [27, 119, 155],
    [105, 224, 219],
    [255, 245, 200],
    [249, 163, 86],
    [127, 74, 134],
    [26, 38, 84],
  ];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      let u = (x / size - 0.5) * 3.27,
        v = (y / size - 0.5) * 3.27,
        k = 0;
      while (u * u + v * v < 64 && k < 112) {
        const real = u * u - v * v + a;
        v = 2 * u * v + b;
        u = real;
        k++;
      }
      const offset = (y * size + x) * 4;
      const steps = k + 1 - Math.log2(Math.log(Math.hypot(u, v)));
      const n = k === 112 ? 0 : (Math.max(0, steps) * 0.42) % ramp.length;
      const from = ramp[Math.floor(n)]!,
        to = ramp[(Math.floor(n) + 1) % ramp.length]!;
      for (let d = 0; d < 3; d++) pixels.data[offset + d] = from[d]! + (to[d]! - from[d]!) * (n % 1);
      pixels.data[offset + 3] = 255;
    }
  p.putImageData(pixels, 0, 0);
  images.set(index, surface);
  return surface;
}
const grid = 20;
const rnd = random(235);
const cells = Array.from({ length: grid * grid }, (_, i) => {
  const x = i % grid,
    y = Math.floor(i / grid);
  return { x, y, seed: rnd(), wave: Math.sin(x * 0.45 + y * 0.6) + Math.cos(x * 0.53 - y * 0.11) };
});

function mosaic(p: Pen, source: HTMLCanvasElement, t: number, amount: number, mode: number, side: number) {
  const box = side / grid;
  p.drawImage(source, 0, 0, side, side);
  if (amount === 1) return;
  p.imageSmoothingEnabled = false;
  for (const { x, y, seed, wave } of cells) {
    const order =
      mode === 0
        ? 0.34 + wave * 0.115 + seed * 0.31
        : mode === 1
          ? ((x + y * grid) % 37) / 37
          : (x + y) / (2 * grid);
    const blend = ease((amount - 0.67 * order) / 0.33);
    if (blend >= 1) continue;
    const left = x * box,
      top = y * box;
    const shade = 0.5 + 0.5 * Math.sin(5.2 * t + wave * 1.25 + seed * 3);
    const shift = Math.round(2 * Math.sin(seed * 5 + 2 * t) * (1 - amount));
    p.globalAlpha = 1 - blend;
    p.drawImage(
      source,
      clamp(x * 24 + 12 + shift * 12, 0, 479),
      clamp(y * 24 + 12, 0, 479),
      1,
      1,
      left,
      top,
      box + 0.25,
      box + 0.25,
    );
    p.fillStyle = "#090d16";
    p.globalAlpha = (1 - blend) * (1 - ease(amount * 1.89)) * (0.96 - 0.19 * shade);
    p.fillRect(left, top, box + 0.15, box + 0.15);
    p.globalAlpha = (1 - blend) * (0.12 * shade);
    p.fillStyle = "#cce4ff";
    p.fillRect(left, top, box - 0.5, box - 0.5);
  }
  p.globalAlpha = 1;
}
export function Reveal({ mini = false }: { mini?: boolean }) {
  const { paused } = useContext(Motion);
  const [mode, setMode] = useState(0);
  const [image, setImage] = useState(0);
  const [complete, setComplete] = useState(false);
  const age = useRef(0);
  const side = mini ? 80 : 280;
  function restart(index: number, style: number) {
    age.current = 0;
    setComplete(false);
    setMode(style);
    setImage(index);
  }
  return (
    <div className={`reveal ${mini ? "tiny" : ""}`}>
      <Canvas
        w={side}
        running={mini || !complete}
        draw={(p, t, dt) => {
          age.current += dt;
          let fraction = clamp((age.current - 0.48) / 2.05);
          if (mini) fraction = clamp((1.1 - Math.cos(t * 1.05)) * 0.66);
          if (paused && !age.current) fraction = 1;
          if (fraction === 1 && !mini && !complete) setComplete(true);
          mosaic(p, julia(image), t, fraction, mode, side);
        }}
      />
      {!mini && (
        <>
          <button className="reveal-action" onClick={() => restart((image + 1) % params.length, mode)}>
            <Icon name="replay" size={15} /> Nowy fraktal
          </button>
          <Pick
            label="Sposób odsłonięcia"
            options={["Organiczny", "Siatka", "Fala"]}
            selected={mode}
            change={(i) => restart(image, i)}
          />
          <span className="sr-only" role="status">
            {complete ? "Zbiór Julii dla c = " + params[image]!.join(", ") : "Odsłanianie zbioru Julii"}
          </span>
        </>
      )}
    </div>
  );
}

// Fragment obrazu w soczewce fali powiększa się, a tuż za nią kurczy.
// Kopia w tej samej rozdzielczości pozwala próbkować także środek okręgu.
function refract(p: Pen, source: HTMLCanvasElement, radial: boolean, lead: number) {
  const copy = source.getContext("2d")!;
  copy.clearRect(0, 0, source.width, source.height);
  copy.drawImage(p.canvas, 0, 0);
  for (let offset = -28; offset < 28; offset += 2) {
    const band = lead + offset;
    const shift = 9 * Math.sin(offset * 0.14) * Math.exp(-((offset / 15) ** 2));
    if (radial && band < 1) continue;
    p.save();
    p.beginPath();
    if (radial) {
      p.arc(198, 92, band + 2.25, 0, tau);
      p.arc(198, 92, band, 0, tau, true);
      p.clip("evenodd");
      const factor = 1 + shift / Math.max(32, band);
      p.translate(198, 92);
      p.scale(factor, factor);
      p.translate(-198, -92);
    } else {
      p.rect(0, band, 396, 2.25);
      p.clip();
      p.translate(0, shift);
    }
    p.clearRect(0, 0, 396, 184);
    p.drawImage(source, 0, 0, 396, 184);
    p.restore();
  }
}

export function Wave() {
  const { paused } = useContext(Motion);
  const age = useRef(0);
  const copy = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<"before" | "wave" | "after">("before");
  const [radial, setRadial] = useState(0);
  const flip = () => {
    age.current = 0;
    setPhase(phase === "after" ? "before" : paused ? "after" : "wave");
  };
  return (
    <div className="wave">
      <Canvas
        w={396}
        h={184}
        running={phase === "wave"}
        draw={(p, t, dt) => {
          age.current += dt;
          const progress = phase === "before" ? 0 : phase === "after" ? 1 : ease(age.current / 1.65);
          const front = 238 - progress * 300;
          const radius = progress * 296;
          const text = (after: boolean) => {
            p.fillStyle = after ? "#71f2dc" : "#fff7e6";
            p.textAlign = "center";
            p.font = "500 44px 'Newsreader Variable',serif";
            p.fillText(after ? "3" : "(2 + 2 + 2) ÷ 2", 198, 99);
            p.font = "15px 'Inter Variable',sans-serif";
            p.fillStyle = "#c4ccde";
            p.fillText(after ? "Wycena jednego wspólnego bitu" : "Połowa obwodu trójkąta", 198, 138);
          };
          p.save();
          text(false);
          p.restore();
          p.save();
          p.beginPath();
          if (radial) p.arc(198, 92, radius, 0, tau);
          else p.rect(0, front, 396, 300);
          p.clip();
          p.clearRect(0, 0, 396, 184);
          text(true);
          p.restore();
          if (phase !== "wave") return;
          if (!copy.current) {
            copy.current = document.createElement("canvas");
            copy.current.width = p.canvas.width;
            copy.current.height = p.canvas.height;
          }
          refract(p, copy.current, Boolean(radial), radial ? radius : front);
          p.globalCompositeOperation = "lighter";
          const ring = radial
            ? p.createRadialGradient(198, 92, Math.max(0, radius - 40), 198, 92, radius + 35)
            : p.createLinearGradient(0, front - 38, 0, front + 26);
          [
            "#8b80ff00",
            "#6266ff2e",
            "#a378ff57",
            "#ff878e88",
            "#fff7ddde",
            "#5af7e680",
            "#4dd8e738",
            "#5af7e617",
            "#5af7e600",
          ].forEach((c, i) => ring.addColorStop(i / 8, c));
          p.fillStyle = ring;
          p.globalAlpha = Math.sin(progress * Math.PI);
          p.fillRect(0, 0, 396, 184);
          const rand = random(31);
          for (let i = 0; i < 136; i++) {
            const a = tau * rand(),
              q = (rand() - 0.5) * 49;
            p.fillStyle = i % 2 ? "#9afdf7" : "#ffeeff";
            p.fillRect(
              radial ? 198 + (radius + q) * Math.cos(a) : rand() * 396,
              radial ? 92 + (radius + q) * Math.sin(a) : front + q,
              1.3,
              1.3,
            );
          }
          if (progress >= 1) setPhase("after");
        }}
      />
      <div className="row">
        <Pick
          label="Kierunek przejścia"
          options={["Od dołu", "Ze środka"]}
          selected={radial}
          change={(i) => {
            setRadial(i);
            setPhase("before");
          }}
        />
        <button className="soft" onClick={flip}>
          {phase === "before" ? "Oblicz" : phase === "after" ? "Od początku" : "Powtórz"}{" "}
          <Icon name="next" size={16} />
        </button>
      </div>
      <output className="sr-only">{phase === "after" ? "3" : "(2 + 2 + 2) ÷ 2"}</output>
    </div>
  );
}
