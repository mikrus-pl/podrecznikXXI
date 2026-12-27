export type Point = readonly [number, number];
export type Strand = {
  points: readonly [Point, Point, ...Point[]];
  color: "mint" | "rose" | "gold";
  reverse?: boolean;
  projectionY?: number;
};

const palette = {
  mint: { light: "#0cf9f3", rim: "#02cdca" },
  rose: { light: "#ff537d", rim: "#ff2446" },
  gold: { light: "#ffbc19", rim: "#ff6d00" },
};

type Ctx = CanvasRenderingContext2D;

function glow(ctx: Ctx, x: number, y: number, r: number, color: string, alpha: number) {
  const halo = ctx.createRadialGradient(x, y, 0, x, y, r);
  halo.addColorStop(0, color);
  halo.addColorStop(1, color + "00");
  ctx.fillStyle = halo;
  ctx.globalAlpha = alpha;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}

// Ten sam rozkład po każdym przeliczeniu. Przesunięcie suwaka nie losuje nowej chmury.
function noise(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function drawJunction(ctx: Ctx, x: number, y: number, radius: number, tint: string) {
  const random = noise(912);
  glow(ctx, x, y, radius * 3.6, tint, .18);
  glow(ctx, x, y, radius * 1.65, tint, .48);
  glow(ctx, x, y, radius * .9, "#fff8d9", .7);
  ctx.fillStyle = "#fff9e9";
  // Rzut równomiernie próbkowanej sfery. Na brzegu widać więcej drobin.
  for (let i = 0; i < radius * 20; i++) {
    const z = 2 * random() - 1;
    const r = radius * Math.sqrt(1 - z * z);
    const a = random() * Math.PI * 2;
    ctx.globalAlpha = .25 + .75 * random();
    ctx.fillRect(x + Math.cos(a) * r - .55, y + Math.sin(a) * r - .55, 1.1, 1.1);
  }
  ctx.globalAlpha = .75;
  ctx.strokeStyle = "#fff9ed";
  ctx.lineWidth = .7;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.stroke();
}

export function particleRoute(points: Strand["points"]) {
  let total = 0;
  const lines = points.slice(1).map(([x2, y2], i) => {
    const [x, y] = points[i]!;
    const dx = x2 - x, dy = y2 - y;
    const length = Math.hypot(dx, dy);
    if (!length || !Number.isFinite(length)) throw new RangeError("Odcinek wiązki musi mieć skończoną, dodatnią długość.");
    const start = total;
    total += length;
    return { x, y, dx, dy, start, length };
  });
  function segmentAt(distance: number) {
    if (!(distance >= 0 && distance <= total)) throw new RangeError("Punkt poza trasą.");
    for (const line of lines) {
      if (distance <= line.start + line.length) return line;
    }
    throw new Error("Nieciągła trasa cząstek.");
  }
  return { lines, total, segmentAt };
}

type Route = ReturnType<typeof particleRoute>;
type Line = Route["lines"][number];

// Współrzędne wzdłuż boku i prostopadle do niego. Obie wiązki spotykają się dokładnie w węzłach.
function spread(t: number, width: number, phase: number) {
  return width * Math.sin(Math.PI * t) * Math.cos((t - .5) * Math.PI * 1.77 + phase * .05);
}

function drawStrand(ctx: Ctx, line: Line, strand: Strand, seed: number, large: boolean, scale: number) {
  const { x, y, dx, dy, length } = line;
  const random = noise(71 + seed * 1831);
  const { light, rim } = palette[strand.color];
  const width = large ? 22 : Math.min(3.8, length / 22);
  const density = large ? 13 : 6;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(dy, dx));
  if (!large) {
    // Oś odcinka pozostaje widoczna także przy małej szerokości ekranu.
    ctx.globalAlpha = .68;
    ctx.fillStyle = light;
    ctx.fillRect(0, -.55, length, 1.1);
  }
  for (let i = 1; i < 32; i++) {
    const t = i / 32;
    glow(ctx, t * length, 0, width * 2, rim, .083);
  }
  const size = Math.max(large ? .9 : .65, .76 / scale);
  for (let i = 0; i < length * density; i++) {
    const t = random();
    const group = random();
    const scatter = random() + random() + random() - 1.5;
    const angle = random() * Math.PI * 2;
    let offset: number;
    if (group < .67) {
      // Rzut pierścienia drobin daje dwie ostre granice i rzadsze wnętrze wiązki.
      offset = Math.cos(angle) * spread(t, width, seed) + width * scatter * .105;
    } else if (group < .89) {
      offset = scatter * width * .93;
    } else {
      offset = scatter * width * 3.5 * Math.sin(Math.PI * t);
    }
    const dot = size * (.66 + random() ** 3 * 1.24);
    ctx.globalAlpha = .32 + random() * .68;
    ctx.fillStyle = i % 4 === 0 ? rim : light;
    ctx.fillRect(t * length - dot / 2, offset - dot / 2, dot, dot);
  }
  if (large) {
    // Na obwodzie wiązki skupia się więcej światła niż wewnątrz.
    for (let i = 0; i < length * 3; i++) {
      const t = random();
      const edge = (i % 2 ? 1 : -1) * spread(t, width, seed);
      ctx.fillStyle = light;
      ctx.globalAlpha = .3 + .7 * random();
      ctx.fillRect(t * length, edge + (random() - .5) * 2.4, 1, 1);
    }
    // Rozrzedzone, łukowate smugi na zewnątrz trójkąta.
    for (let i = 0; i < 360; i++) {
      const t = random();
      const arc = Math.sin(Math.PI * t) * ((seed === 2 ? 35 : 85) + (i % 3) * 13 + random() ** 3 * 16);
      ctx.fillStyle = light;
      ctx.globalAlpha = .25 + random() * .65;
      ctx.fillRect(t * length, -arc, 1.35, 1.35);
    }
  }
  ctx.restore();
}

export function paintCloud(ctx: Ctx, strands: readonly Strand[], large: boolean, scale: number) {
  const routes = strands.map(s => particleRoute(s.points));
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  strands.forEach((strand, i) => {
    for (const line of routes[i]!.lines) drawStrand(ctx, line, strand, i, large, scale);
  });
  if (large) {
    for (const { points, color } of strands) {
      const [x, y] = points[0];
      drawJunction(ctx, x, y, 16, palette[color].light);
    }
  }
  ctx.restore();
  return routes;
}

// Rzut prostokątny zachowuje współrzędną x każdego punktu. Pionowy bok trafia w jeden punkt.
function project(ctx: Ctx, line: Line, row: number, light: string, progress: number) {
  const random = noise(187);
  ctx.fillStyle = light;
  const phase = progress * progress * (3 - 2 * progress);
  for (let i = 0; i < 320; i++) {
    const t = random();
    const x = line.x + t * line.dx;
    const y = line.y + t * line.dy;
    const projected = y + (row - y) * phase;
    ctx.globalAlpha = .6 + .4 * random();
    ctx.fillRect(x - .8, projected - .8, 1.6, 1.6);
    ctx.globalAlpha = .13;
    ctx.fillRect(x - .45, projected, .9, -(projected - y) * .1);
  }
}

// Odległość mierzymy po całej łamanej. W połowie drogi na trójnogu błysk jest dokładnie w środku O.
export function paintFlow(ctx: Ctx, strands: readonly Strand[], routes: Route[], large: boolean, progress: number, focus?: Strand["color"]) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const longest = Math.max(...routes.map(route => route.total));
  routes.forEach(({ segmentAt, total }, i) => {
    const strand = strands[i]!;
    if (focus && focus !== strand.color) return;
    const { light } = palette[strand.color];
    if (strand.projectionY !== undefined) {
      project(ctx, segmentAt(0), strand.projectionY, light, progress);
      return;
    }
    const head = progress * 1.35 * longest / total;
    if (head >= 1.35) return;
    const along = (fraction: number) => total * (strand.reverse ? 1 - fraction : fraction);
    const width = large ? 22 : 2;
    const random = noise(i + 713);
    const count = large ? 770 : 160;
    ctx.fillStyle = light;
    for (let n = 0; n < count; n++) {
      const trail = random();
      const distance = along(head - trail * .35);
      const jitter = random() + random() - 1;
      const side = random() > .5 ? 1 : -1;
      if (distance < 0 || distance > total) continue;
      const line = segmentAt(distance);
      const t = (distance - line.start) / line.length;
      const offset = (side * spread(t, width, i) + jitter * width * .26) / line.length;
      const x = line.x + t * line.dx - offset * line.dy;
      const y = line.y + t * line.dy + offset * line.dx;
      const radius = large ? 1.6 : 1;
      ctx.globalAlpha = (1 - trail) * .87;
      ctx.fillRect(x - radius / 2, y - radius / 2, radius, radius);
    }
    if (head < 1) {
      const d = along(head);
      const line = segmentAt(d);
      const t = (d - line.start) / line.length;
      const x = line.x + t * line.dx, y = line.y + t * line.dy;
      glow(ctx, x, y, large ? 23 : 10, light, .6);
      glow(ctx, x, y, large ? 7 : 4, "#ffffff", 1);
    }
  });
  ctx.restore();
}
