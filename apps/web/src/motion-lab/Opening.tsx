import { useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, Motion, Icon, ease, haze, random, tau, useScene, type Pen } from "./motion";
import { Orb } from "./Orbs";
import { Beam, Gooey, Metal } from "./Materials";
import { Reveal } from "./Reveal";

const windows = [
  ["orbs", "Thinking Orbs", <Orb state={2} size={61} key="o" />],
  ["beam", "Border Beam", <Beam mini key="b" />],
  ["metal", "Liquid Metal", <Metal mini key="m" />],
  ["gooey", "Gooey", <Gooey mini key="g" />],
  ["image", "Image Generation", <Reveal mini key="i" />],
] as const;

type Anchor = { x: number; y: number };
const orbitOrder = [0, 2, 4, 3, 1] as const;
const palette = ["#f7bc84", "#9eabff", "#f69cbd", "#7ce1ee", "#7df0db"] as const;
const scatter = random(13);
const dust = Array.from({ length: 280 }, () => ({
  at: scatter(),
  drift: scatter() * tau,
  sigma: scatter() + scatter() - 1,
  light: scatter(),
}));

// Łuki przechodzą przez faktyczne środki kafli także po zmianie układu.
function Orbit() {
  const el = useRef<HTMLCanvasElement>(null);
  const { paused } = useContext(Motion);
  const phase = useRef(paused ? 2.1 : 0);
  const links = useRef<{ start: Anchor; end: Anchor; via: Anchor; color: string }[]>([]);
  useLayoutEffect(() => {
    const canvas = el.current!;
    const container = canvas.parentElement!;
    const satellites = container.querySelectorAll<HTMLElement>(".satellite");
    function resize() {
      const w = container.clientWidth,
        h = container.clientHeight;
      const ratio = Math.min(2, devicePixelRatio);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      const points = orbitOrder.map((index) => ({
        x: satellites[index]!.offsetLeft,
        y: satellites[index]!.offsetTop,
      }));
      links.current = points.map((start, i) => {
        const end = points[(i + 1) % points.length]!;
        const via = {
          x: (start.x + end.x) * 0.5 + (end.y - start.y) * 0.31,
          y: (start.y + end.y) * 0.5 - (end.x - start.x) * 0.31,
        };
        if (i === 1 || i === 3) {
          via.x = i === 1 ? w * 1.022 : -w * 0.022;
          if (w < 600) via.x = i === 1 ? w * 1.183 : -w * 0.183;
        }
        return { start, end, via, color: palette[i]! };
      });
      paint(canvas, phase.current);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();
    return () => observer.disconnect();
  }, []);
  function paint(canvas: HTMLCanvasElement, t: number) {
    if (t < 0.55) return;
    const p = canvas.getContext("2d")!;
    const ratio = Math.min(2, devicePixelRatio);
    p.setTransform(ratio, 0, 0, ratio, 0, 0);
    p.clearRect(0, 0, canvas.width, canvas.height);
    p.globalCompositeOperation = "lighter";
    const visible = ease((t - 0.55) / 1.1);
    const head = (t - 0.55) * 0.76;
    links.current.forEach(({ start, end, via, color }, i) => {
      const x = (u: number) => (1 - u) ** 2 * start.x + 2 * (1 - u) * u * via.x + u * u * end.x;
      const y = (u: number) => (1 - u) ** 2 * start.y + 2 * (1 - u) * u * via.y + u * u * end.y;
      const front = (head + 5 - i) % 5;
      const nx = end.y - start.y,
        ny = start.x - end.x;
      const span = Math.hypot(nx, ny);
      p.fillStyle = color;
      for (const particle of dust) {
        const { at, drift, light, sigma } = particle;
        const u = (at + 0.019 * t) % 1;
        const flare = Math.max(0, 1 - Math.abs(front - u) * 5);
        const displacement = Math.sin(Math.PI * u) * (16 * sigma + Math.cos(u * 8 - t + drift) * 4);
        const side = 0.75 + light * 0.85;
        p.globalAlpha = visible * (0.13 + 0.44 * light ** 4 + 0.37 * flare);
        p.fillRect(x(u) + (nx / span) * displacement, y(u) + (ny / span) * displacement, side, side);
      }
      if (front <= 1) {
        p.globalAlpha = visible;
        haze(p, x(front), y(front), 19, color + "45");
        haze(p, x(front), y(front), 4, "#fff8dd");
      }
    });
  }
  useScene(el, (canvas, t, dt) => {
    if (paused && (phase.current === 0 || canvas.getBoundingClientRect().bottom <= 0)) {
      phase.current = Math.max(2.1, phase.current);
    }
    phase.current += dt;
    paint(canvas, phase.current);
  });
  return <canvas aria-hidden="true" ref={el} className="orbit" />;
}

function scaffold(p: Pen, time: number, id: number) {
  const size = 128 * (1 - Math.pow(1 - Math.min(1, time / 0.56), 3));
  if (size < 2 || time > 1.55) return;
  p.translate(108, 105);
  const r = size / 2;
  p.strokeStyle = "#889bc6";
  p.fillStyle = "#bdd8ee";
  p.globalAlpha = 0.35 * ease(time / 0.16);
  p.setLineDash([2, 4]);
  for (const d of [r, -r]) {
    p.beginPath();
    p.moveTo(-108, d);
    p.lineTo(108, d);
    p.moveTo(d, -103);
    p.lineTo(d, 103);
    p.stroke();
  }
  p.setLineDash([1, 4]);
  p.lineWidth = 1.6;
  p.beginPath();
  p.roundRect(-r, -r, size, size, Math.min(r, 23));
  p.stroke();
  p.setLineDash([]);
  p.lineWidth = 1;
  p.font = "9px 'JetBrains Mono Variable', monospace";
  p.fillText(Math.round(size) + " × " + Math.round(size) + "   " + time.toFixed(2) + " s", -r, -r - 10);
  for (const dx of [-r, r]) for (const dy of [-r, r]) p.strokeRect(dx - 2.5, dy - 2.5, 5, 5);
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 9; j++) {
      const x = (i - 4) * 12,
        y = (j - 4) * 12;
      const power = ease((time - 0.23 - 0.012 * (i + j)) / 0.2);
      const u = ease((time - 0.44) / 0.56);
      const theta = (i * tau) / 9 + u * 1.55;
      const angle = ((i * 9 + j) * tau) / 81;
      const c = Math.cos(angle),
        s = Math.sin(angle);
      // Na końcu punkty wyznaczają kontur konkretnego narzędzia.
      let gx = Math.cos(theta) * Math.sin((j / 8) * Math.PI) * 29;
      let gy = Math.cos((j / 8) * Math.PI) * 27 + Math.sin(theta) * 6;
      if (id === 1) {
        gx = 28 * Math.sign(c) * Math.abs(c) ** 0.32;
        gy = 28 * Math.sign(s) * Math.abs(s) ** 0.32;
      } else if (id === 2) {
        gx = 23 * c;
        gy = 23 * s;
      } else if (id === 3) {
        gx = (j % 2 ? 17 : -17) + 14 * Math.cos(angle * 2);
        gy = 14 * Math.sin(angle * 2);
      } else if (id === 4) {
        gx = x * 0.63;
        gy = y * 0.63;
      }
      p.fillStyle = (i + j) % 3 === 0 ? "#ffbd73" : "#8df1e7";
      p.globalAlpha = power * (0.35 + 0.3 * u);
      const px = x * (1 - u) + gx * u,
        py = y * (1 - u) + gy * u;
      p.fillRect(px - 1, py - 1, 2.1, 2.1);
    }
  p.fillStyle = "#bdd8ee";
  p.globalAlpha = 0.57 * ease((time - 0.35) / 0.26);
  p.setLineDash([2, 3]);
  p.beginPath();
  p.roundRect(-r + 10, -r + 10, size - 20, size - 20, 15);
  p.stroke();
  p.fillText("0" + (id + 1), r - 12, r + 16);
}

function Construct({ index, children }: { index: number; children: ReactNode }) {
  const el = useRef<HTMLSpanElement>(null);
  const { paused } = useContext(Motion);
  const [built, finish] = useState(paused);
  const offset = index * 0.135;
  useScene(
    el,
    (element, t) => {
      if (built) return;
      // Przy wejściu wprost do przykładu zegar poza ekranem może jeszcze stać na zerze.
      const skipIntro = paused && (t === 0 || element.getBoundingClientRect().bottom <= 0);
      const age = skipIntro ? 1.55 : t - offset;
      element.style.setProperty("--frame-opacity", String(1 - ease((age - 1.09) / 0.46)));
      element.style.setProperty("--tile-opacity", String(ease((age - 0.9) / 0.47)));
      element.style.setProperty("--tile-scale", String(0.84 + 0.16 * ease((age - 0.81) / 0.64)));
      if (age >= 1.55) finish(true);
    },
    !built,
  );
  return (
    <span className={`construct ${built ? "built" : ""}`} ref={el}>
      {!built && <Canvas className="scaffold" w={216} h={210} draw={(p, t) => scaffold(p, t - offset, index)} />}
      <span className="demo-window">{children}</span>
    </span>
  );
}
export function Opening({ enter, replay, play }: { enter: () => void; replay: number; play: () => void }) {
  return (
    <section className="opening" aria-label="Sekwencja wejścia">
      <Orbit key={replay} />
      <div className="welcome">
        <h1>
          Sięgając <em>dalej</em>
        </h1>
        <p>Pracownia ruchu</p>
        <div className="intro-actions">
          <button className="primary" onClick={enter}>
            Zobacz w rozdziale <Icon name="next" />
          </button>
          <button className="soft" onClick={play}>
            <Icon name="replay" size={16} />
            Powtórz wejście
          </button>
        </div>
      </div>
      {windows.map(([id, label, child], i) => (
        <a href={"#" + id} key={id} aria-label={label} className={`satellite sat-${i}`}>
          <Construct key={replay} index={i}>
            {child}
          </Construct>
          <span className="caption">
            {label} <Icon name="next" size={12} />
          </span>
        </a>
      ))}
    </section>
  );
}
