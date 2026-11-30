import { useEffect, useRef } from "react";
import { gauss, mulberry32 } from "../hero/math";

/**
 * Tło portalu: nocne niebo jak na długiej ekspozycji – gwiazdy o różnej jasności i barwie, pas Drogi Mlecznej
 * z ciemnymi smugami pyłu, kilka jasnych gwiazd z delikatnymi „promieniami”.
 *
 * Rysowane raz (i ponownie tylko po zmianie szerokości okna), potem nic się nie rusza – zero kosztu w czasie
 * czytania. Układ jest zawsze ten sam (stałe ziarno losowości): to „nasze” niebo, nie szum.
 * W kolumnie treści gwiazdy są przygaszone, żeby nie przeszkadzały w czytaniu; pełną jasność mają na marginesach.
 *
 * `even` – jednolita jasność gwiazd w całym kadrze (0…1), bez przygaszania kolumny treści: kadr bez tekstu
 * (film ze sceną otwarcia).
 */
export function CosmicBackground({ quiet = false, even }: { quiet?: boolean; even?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let timer = 0;
    let lastW = 0;
    let lastH = 0;
    const paint = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // na telefonie pasek adresu zmienia wysokość okna przy przewijaniu – wtedy nie przerysowujemy
      if (w === lastW && h <= lastH + 4) return;
      lastW = w;
      lastH = Math.max(h, Math.round(h * 1.12));
      drawSky(canvas, w, lastH, even);
    };
    paint();
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(paint, 180);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [even]);

  return (
    <div className={`cosmos${quiet ? " is-quiet" : ""}`} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}

/* ───────────────────────── rysowanie nieba ───────────────────────── */

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
function vnoise(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x: number, y: number) => 0.5 * vnoise(x, y) + 0.27 * vnoise(x * 2.1, y * 2.1) + 0.15 * vnoise(x * 4.3, y * 4.3) + 0.08 * vnoise(x * 8.7, y * 8.7);

/** Barwy gwiazd: większość chłodna biel, część neutralna, nieliczne ciepłe. */
const TINTS: [number, number, number][] = [
  [196, 212, 255],
  [208, 222, 255],
  [236, 238, 248],
  [255, 236, 214],
  [255, 214, 176],
];

function drawSky(canvas: HTMLCanvasElement, w: number, h: number, even?: number) {
  // Kadr filmu zawsze w podwójnej rozdzielczości: nakładające się poświaty pasa zostawiają przy gęstości 1 regularny
  // wzór co drugi piksel (rozpraszanie gradientów sumuje się), a zmniejszenie obrazu go uśrednia.
  const dpr = even !== undefined ? 2 : Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const r = mulberry32(2026);

  // kolumna treści (do 1240 px na środku): tam gwiazdy przygaszamy
  const colHalf = Math.min(620, w / 2);
  const dim = (x: number) => {
    if (even !== undefined) return even;
    const t = Math.max(0, Math.min(1, (Math.abs(x - w / 2) - colHalf + 70) / 190));
    return 0.34 + 0.66 * t * t * (3 - 2 * t);
  };

  // oś Drogi Mlecznej: łagodny łuk od lewego górnego rogu ku prawej krawędzi
  const axis = (t: number): [number, number] => [(-0.12 + 1.24 * t) * w, (0.02 + 0.5 * t + 0.1 * Math.sin(t * 2.6)) * h];
  const sigma = Math.max(70, Math.min(w, h) * 0.13);
  const normal = (t: number): [number, number] => {
    const a = axis(t - 0.01);
    const b = axis(t + 0.01);
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    return [-dy / l, dx / l];
  };

  // 1. poświata pasa – miękkie plamy „nierozdzielonych gwiazd”, chłodne, w okolicy jądra odrobinę cieplejsze
  ctx.globalCompositeOperation = "lighter";
  const blobs = Math.round(34 + w / 40);
  for (let i = 0; i < blobs; i++) {
    const t = r();
    const [ax, ay] = axis(t);
    const [nx, ny] = normal(t);
    const d = gauss(r) * sigma * 0.55;
    const x = ax + nx * d;
    const y = ay + ny * d;
    const rad = sigma * (0.7 + r() * 1.5);
    const n = fbm(x / 260 + 3.1, y / 260 + 7.7);
    const core = Math.exp(-(((t - 0.32) / 0.16) ** 2));
    const a = 0.05 * n * n * dim(x) * (0.75 + 0.6 * core);
    const [cr, cg, cb] = core > 0.5 && r() < 0.5 ? [226, 206, 178] : [150, 176, 232];
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `rgba(${cr},${cg},${cb},${a.toFixed(4)})`);
    g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  // 2. gwiazdy pasa – tysiące drobin, gęstość moduluje szum (skupiska i przerwy)
  const band = Math.round((w * h) / 210);
  for (let i = 0; i < band; i++) {
    const t = r();
    const [ax, ay] = axis(t);
    const [nx, ny] = normal(t);
    const d = gauss(r) * sigma * 0.8;
    const x = ax + nx * d;
    const y = ay + ny * d;
    if (x < 0 || x > w || y < 0 || y > h) continue;
    const n = fbm(x / 150 + 11.3, y / 150 + 4.2);
    if (r() > n * n * 2.4) continue;
    const m = r() ** 2.4;
    const tint = TINTS[r() < 0.78 ? Math.floor(r() * 3) : 3 + Math.floor(r() * 2)]!;
    ctx.fillStyle = `rgba(${tint[0]},${tint[1]},${tint[2]},${((0.1 + 0.5 * m) * dim(x)).toFixed(3)})`;
    const s = 0.5 + m * 0.75;
    ctx.fillRect(x - s / 2, y - s / 2, s, s);
  }

  // 3. ciemne smugi pyłu wzdłuż pasa – wycinamy je z tego, co już narysowane
  ctx.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 26; i++) {
    const t = 0.05 + r() * 0.9;
    const [ax, ay] = axis(t);
    const [nx, ny] = normal(t);
    const d = (fbm(t * 9 + 1.7, 3.3) - 0.5) * sigma * 1.1;
    const x = ax + nx * d;
    const y = ay + ny * d;
    const rad = sigma * (0.28 + r() * 0.5);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, "rgba(0,0,0,0.5)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  // 4. gwiazdy całego nieba – większość ledwie widoczna, nieliczne jasne
  ctx.globalCompositeOperation = "lighter";
  const field = Math.round((w * h) / 780);
  for (let i = 0; i < field; i++) {
    const x = r() * w;
    const y = r() * h;
    const m = r() ** 3.4;
    const tint = TINTS[r() < 0.8 ? Math.floor(r() * 3) : 3 + Math.floor(r() * 2)]!;
    const a = (0.16 + 0.8 * m) * dim(x);
    const s = 0.55 + m * 1.5;
    ctx.fillStyle = `rgba(${tint[0]},${tint[1]},${tint[2]},${a.toFixed(3)})`;
    if (s < 1.05) ctx.fillRect(x - s / 2, y - s / 2, s, s);
    else {
      ctx.beginPath();
      ctx.arc(x, y, s / 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 5. kilkanaście jasnych gwiazd: miękka otoczka i cienkie promienie jak w teleskopie
  const bright = Math.max(5, Math.round((w * h) / 110000));
  for (let i = 0; i < bright; i++) {
    const x = r() * w;
    const y = r() * h;
    const k = dim(x) * (0.55 + r() * 0.45);
    const tint = TINTS[Math.floor(r() * TINTS.length)]!;
    const col = (a: number) => `rgba(${tint[0]},${tint[1]},${tint[2]},${(a * k).toFixed(3)})`;
    const halo = 5 + r() * 7;
    const g = ctx.createRadialGradient(x, y, 0, x, y, halo);
    g.addColorStop(0, col(0.5));
    g.addColorStop(0.25, col(0.14));
    g.addColorStop(1, col(0));
    ctx.fillStyle = g;
    ctx.fillRect(x - halo, y - halo, halo * 2, halo * 2);
    ctx.fillStyle = col(1);
    ctx.beginPath();
    ctx.arc(x, y, 0.9 + r() * 0.5, 0, Math.PI * 2);
    ctx.fill();
    if (i % 2 === 0) {
      const len = halo * (1.5 + r());
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
      ] as const) {
        const lg = ctx.createLinearGradient(x - dx * len, y - dy * len, x + dx * len, y + dy * len);
        lg.addColorStop(0, col(0));
        lg.addColorStop(0.5, col(0.42));
        lg.addColorStop(1, col(0));
        ctx.fillStyle = lg;
        ctx.fillRect(x - (dx ? len : 0.4), y - (dy ? len : 0.4), dx ? len * 2 : 0.8, dy ? len * 2 : 0.8);
      }
    }
  }
  ctx.globalCompositeOperation = "source-over";
}
