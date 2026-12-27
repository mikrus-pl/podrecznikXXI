import { useState, useRef, useContext, type PointerEvent } from "react";
import { Canvas, Motion, Pick, clamp, dot, ease, haze, tau, type Pen, useScene } from "./motion";

type Position = { x: number; y: number };
function position(e: PointerEvent): Position {
  const box = e.currentTarget.getBoundingClientRect();
  return { x: clamp((e.clientX - box.x) / box.width), y: clamp((e.clientY - box.y) / box.height) };
}

export function Magnet() {
  const target = useRef<Position | null>(null);
  const pos = useRef({ x: 0.5, y: 0.65 });
  const board = useRef<HTMLDivElement>(null);
  const tags = useRef<(HTMLSpanElement | null)[]>([]);
  const springs = useRef([0, 1, 2].map(() => ({ x: 0, y: 0, vx: 0, vy: 0 })));
  const { paused } = useContext(Motion);
  const [picked, pick] = useState(3);
  function destination(t: number) {
    return (
      target.current ??
      (picked < 3
        ? { x: (picked + 0.5) / 3, y: 0.635 }
        : { x: 0.5 + 0.32 * Math.sin(t * 0.92), y: 0.65 + 0.085 * Math.cos(t * 1.52) })
    );
  }
  useScene(board, (el, t, dt) => {
    const dest = destination(t);
    const m = pos.current;
    m.x += (dest.x - m.x) * (1 - Math.exp(-14 * dt));
    m.y += (dest.y - m.y) * (1 - Math.exp(-14 * dt));
    if (paused) {
      m.x = dest.x;
      m.y = dest.y;
    }
    springs.current.forEach((s, i) => {
      const x = (m.x - (i + 0.5) / 3) * 396,
        y = (m.y - 0.27) * 232;
      const force = 0.53 * Math.exp(-(x * x + y * y) / 9500);
      const step = Math.min(0.034, dt);
      s.vx += (182 * (x * force - s.x) - 17 * s.vx) * step;
      s.vy += (182 * (y * force - s.y) - 17 * s.vy) * step;
      s.x += s.vx * step;
      s.y += s.vy * step;
      if (paused) {
        s.x = x * force;
        s.y = y * force;
      }
      tags.current[i]!.style.transform = `translate(${(s.x / 110.88) * 100}%,${s.y}px) rotate(${s.x * 0.31}deg)`;
    });
  });
  return (
    <div className="column">
      <div
        ref={board}
        className="magnet"
        onPointerMove={(e) => {
          target.current = position(e);
        }}
        onPointerDown={(e) => {
          target.current = position(e);
        }}
        onPointerLeave={() => {
          target.current = null;
        }}
      >
        <Canvas
          w={396}
          h={232}
          draw={(p, t) => {
            const point = paused ? destination(t) : pos.current;
            const x = 396 * point.x,
              y = 232 * point.y;
            p.translate(x, y);
            for (let i = 0; i < 5; i++) {
              const r = 29 + i * 12;
              for (const d of [-1, 1]) {
                for (let j = 0; j < 68; j++) {
                  const a = ((j + t * 10) % 68) / 68;
                  p.fillStyle = `rgba(${a > 0.5 ? "255,185,111" : "111,235,237"},${0.82 - i * 0.133})`;
                  const q = Math.sin(Math.PI * a);
                  dot(p, (2 * a - 1) * (16 + q * r * 1.56), q * q * r * d, 0.84);
                }
              }
            }
            haze(p, 0, 0, 55, "#8ff5ef31");
            p.beginPath();
            p.roundRect(-26, -10, 52, 20, 10);
            p.fillStyle = "#ecf8fa";
            p.fill();
            p.save();
            p.clip();
            p.fillStyle = "#e79763";
            p.fillRect(0, -10, 26, 20);
            p.restore();
            p.fillStyle = "#111923";
            p.font = "bold 11px monospace";
            p.textAlign = "center";
            p.fillText("N", -12, 4);
            p.fillText("S", 12, 4);
          }}
        />
        {["Fale", "Optyka", "Dźwięk"].map((n, i) => (
          <span
            key={n}
            ref={(el) => {
              tags.current[i] = el;
            }}
          >
            {n}
          </span>
        ))}
      </div>
      <Pick
        label="Położenie magnesu"
        options={["Lewa", "Środek", "Prawa", "Swobodnie"]}
        selected={picked}
        change={(i) => {
          pick(i);
        }}
      />
    </div>
  );
}

function energy(t: number) {
  const u = t % 4.8;
  const envelope = ease(u * 4) * ease((3.91 - u) * 2);
  return envelope * (0.42 + 0.2 * Math.sin(t * 7) + 0.21 * Math.sin(t * 13.4) + 0.17 * Math.sin(t * 22.2));
}

function halo(p: Pen, t: number, level: number, lean: number, spin = false) {
  p.globalCompositeOperation = "lighter";
  const fill = p.createConicGradient((spin ? t * 1.7 : 0.34 * Math.sin(t)) - 0.32, 0, 0);
  ["#ff649c", "#aa6afa", "#52baff", "#8c61ff", "#ffae74", "#ff649c"].forEach((c, i) => fill.addColorStop(i / 5, c));
  for (let k = 0; k < 3; k++) {
    p.beginPath();
    for (let i = 0; i <= 120; i++) {
      const a = (i / 120) * tau;
      const shape = Math.sin(3 * a + k * 1.3 + t * 2) + 0.55 * Math.cos(2 * a - t * 1.84 + k);
      const r = 52 + (2 + level * 7) * shape + 5 * level;
      const x = Math.cos(a) * r * (1 + 0.12 * Math.abs(lean)) + lean * (1 + Math.cos(a) ** 2) * 13;
      const y = Math.sin(a) * r + lean * Math.cos(a) * 4;
      if (!i) p.moveTo(x, y);
      else p.lineTo(x, y);
    }
    p.closePath();
    p.strokeStyle = fill;
    for (const [w, alpha] of [
      [22, 0.032],
      [11, 0.078],
      [5, 0.19],
      [2, 0.75],
    ] as const) {
      p.lineWidth = w;
      p.globalAlpha = alpha;
      p.stroke();
    }
  }
  p.globalCompositeOperation = "source-over";
  p.globalAlpha = 1;
}
const ringModes = ["Cisza", "Słuchanie", "Mowa", "Obliczenia"];
export function Ring() {
  const [mode, set] = useState(2);
  return (
    <div className="column">
      <Canvas
        w={376}
        h={209}
        draw={(p, t) => {
          p.translate(188, 104);
          halo(p, t, mode === 2 ? energy(t) : mode === 1 ? 0.36 : mode === 3 ? 0.12 : 0, 0, mode === 3);
        }}
      />
      <Pick label="Stan pierścienia" options={ringModes} selected={mode} change={set} />
    </div>
  );
}

export function VoicePosition() {
  const [angle, turn] = useState(-45);
  const [far, setFar] = useState(false);
  const lean = useRef(0);
  const distance = useRef(0);
  const { paused } = useContext(Motion);
  return (
    <div className="column">
      <div
        className="listen"
        onPointerDown={(e) => {
          const v = position(e);
          turn(Math.round((v.x - 0.5) * 150));
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) turn(Math.round((position(e).x - 0.5) * 150));
        }}
      >
        <Canvas
          w={396}
          h={200}
          draw={(p, t, dt) => {
            const a = (lean.current += ((angle * tau) / 360 - lean.current) * (paused ? 1 : 1 - Math.exp(-7 * dt)));
            const range = (distance.current += (+far - distance.current) * (paused ? 1 : 1 - Math.exp(-6 * dt)));
            p.translate(198, 166);
            for (let i = -15; i <= 15; i++) {
              p.save();
              p.rotate((i * tau) / 72);
              p.fillStyle = i % 3 ? "#505969" : "#b9c9d6";
              p.fillRect(-0.65, -148, 1.3, i % 3 ? 4 : 9);
              p.restore();
            }
            const radius = 99 + range * 34;
            p.save();
            p.rotate(a);
            p.fillStyle = "#c7edff";
            p.setLineDash([1, 4]);
            p.strokeStyle = "#acdeff94";
            p.beginPath();
            p.moveTo(0, 0);
            p.lineTo(0, -radius);
            p.stroke();
            dot(p, 0, -radius, 3.8);
            haze(p, 0, -radius, 15, "#8dcfff95");
            p.restore();
            p.save();
            p.translate(16 * Math.sin(a), -36);
            p.scale(0.62, 0.62);
            halo(p, t, energy(t), Math.sin(a), false);
            p.restore();
            p.fillStyle = "#e3eaf1";
            p.beginPath();
            p.roundRect(-10 - range * 19, 12, 20 + range * 38, 4, 2);
            p.fill();
            p.font = "13px monospace";
            p.fillText("L", -164, 0);
            p.fillText("P", 157, 0);
          }}
        />
      </div>
      <div className="row controls">
        <input
          type="range"
          min={-75}
          max={75}
          aria-label="Kierunek źródła"
          aria-valuetext={angle + "°"}
          value={angle}
          onChange={(e) => turn(e.target.valueAsNumber)}
        />
        <output>{angle}°</output>
        <button className="soft" onClick={() => setFar(!far)}>
          {far ? "Daleko" : "Blisko"}
        </button>
      </div>
    </div>
  );
}

export function Voice() {
  const box = useRef<HTMLDivElement>(null);
  const { paused } = useContext(Motion);
  const phrase = ["Dlaczego", "dziewięć", "jest", "bliżej", "jedynki?"];
  const [loud, volume] = useState(65);
  useScene(box, (el, t) => {
    const phase = t % 4.8;
    el.style.setProperty("--volume", String(0.14 + (energy(t) * loud) / 90));
    const words = el.querySelectorAll("span");
    words.forEach((word, i) => {
      const fade = paused && !t ? 1 : ease((phase - 0.51 * i) / 0.31) * ease((4.8 - phase) * 2);
      word.style.opacity = String(0.36 + 0.64 * fade);
      word.style.filter = `blur(${1.8 - 1.8 * fade}px)`;
    });
  });
  return (
    <div className="column">
      <div ref={box} className="voice-panel">
        <p>
          {phrase.map((word) => (
            <span key={word}>{word} </span>
          ))}
        </p>
      </div>
      <label className="row controls">
        Poziom sygnału
        <input type="range" min="0" max="100" value={loud} onChange={(e) => volume(e.target.valueAsNumber)} />
        {loud}%
      </label>
    </div>
  );
}

const moods = ["Spokój", "Wahanie", "Powtórzenia"];
export function Mood() {
  const [selected, select] = useState(3);
  const board = useRef<HTMLDivElement>(null);
  const { paused } = useContext(Motion);
  const [state, set] = useState(0);
  useScene(board, (_, t) => {
    const stage = selected === 3 ? Math.floor(t / 3.3) % 3 : selected;
    if (state !== stage) set(stage);
  });
  return (
    <div className="column">
      <div className="mood" ref={board} data-step={state}>
        <div className="trial">
          <b>Oblicz odległość</b>
          <span>Wybierz dwa punkty na osi.</span>
        </div>
        <Canvas
          w={396}
          h={196}
          draw={(p, t) => {
            const u = (t % 3.3) / 3.3;
            const x =
              state === 2
                ? 209 + 4 * Math.sin(t * 32)
                : state === 1
                  ? 184 + 43 * Math.cos(t * 4.2)
                  : 65 + 177 * ease(u);
            const y =
              state === 2
                ? 83 + 7 * Math.cos(t * 16)
                : state === 1
                  ? 81 + 18 * Math.sin(t * 4.2)
                  : 143 - 64 * ease(u);
            p.translate(x, y);
            const c = ["#60ecdc", "#ffc276", "#ff9077"][state]!;
            p.lineWidth = 1;
            p.strokeStyle = c;
            for (let i = 0; i < 4; i++) {
              p.beginPath();
              p.moveTo(7, -12);
              p.lineTo(12, -12);
              p.lineTo(12, -7);
              p.stroke();
              p.rotate(Math.PI / 2);
            }
            p.beginPath();
            p.moveTo(9, -15);
            p.lineTo(29, -35);
            p.lineTo(38, -35);
            p.stroke();
            p.fillStyle = c;
            p.fillRect(36, -46, 108, 22);
            p.fillStyle = "#0c1620";
            p.font = "bold 12px monospace";
            p.fillText(moods[state]!.toUpperCase(), 42, -31);
            p.fillStyle = "#fff";
            p.beginPath();
            p.moveTo(-2, -4);
            p.lineTo(8, 3);
            p.lineTo(3, 4);
            p.lineTo(1, 9);
            p.closePath();
            p.fill();
            if (state === 2 && !paused) {
              p.strokeStyle = c;
              p.globalAlpha = 1 - ((t * 3) % 1);
              p.beginPath();
              p.arc(0, 0, 22 * ((t * 3) % 1), 0, tau);
              p.stroke();
            }
          }}
        />
      </div>
      <Pick options={[...moods, "Auto"]} label="Symulowane zachowanie" selected={selected} change={select} />
    </div>
  );
}
