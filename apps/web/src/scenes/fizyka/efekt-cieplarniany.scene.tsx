/**
 * Efekt cieplarniany – Słońce, wycinek powierzchni Ziemi i atmosfera z cząsteczkami gazów.
 * Elementy (id → YAML `parts`): slonce, swiatlo, powierzchnia, podczerwien, atmosfera, azot-tlen, gazy, termometr, bilans.
 * Wartości z `controls`/`state`:
 *   gazy        – brak | naturalnie | wiecej: ile gazów cieplarnianych jest w powietrzu (domyślnie naturalnie)
 *   swiatlo     – rysuj światło Słońca (domyślnie true)
 *   podczerwien – rysuj podczerwień wysyłaną przez Ziemię i atmosferę (domyślnie true)
 *
 * Fizyka – model jednej warstwy atmosfery (bilans promieniowania na metr kwadratowy):
 *   Ziemia pochłania ze Słońca S ≈ 240 W/m² (reszta światła odbija się od chmur, śniegu i lodu – w scenie część
 *   paczek światła odbija się od powierzchni), a sama wysyła podczerwień U = σT⁴. Atmosfera pochłania ułamek ε tej
 *   podczerwieni i oddaje ją po połowie w górę i w dół. W kosmos ucieka więc U·(1 − ε/2), a temperatura powierzchni
 *   zmienia się, dopóki dopływ nie zrówna się z odpływem: T = 255 K · (2 / (2 − ε))^¼.
 *   ε dobrane tak, że: brak gazów → −18 °C, naturalna ilość → +15 °C, „więcej” (ok. dwa razy więcej CO₂) → ok. +18 °C.
 *   Azot i tlen (cząsteczki dwuatomowe) podczerwieni nie pochłaniają – w scenie paczki przelatują obok nich.
 * Rysunek: liczba paczek na sekundę jest proporcjonalna do strumienia energii (ziemia wysyła ich więcej, niż dostaje
 * ze Słońca, bo ogrzewa ją też podczerwień wracająca z atmosfery). Pochłonięta paczka pobudza cząsteczkę gazu
 * cieplarnianego (drga i jaśnieje), a po chwili cząsteczka wysyła nową paczkę w losową stronę – w górę albo w dół.
 * Uproszczenia: fale nie w skali (prawdziwa podczerwień Ziemi ma fale ok. 20 razy dłuższe niż światło widzialne,
 * tu – ok. 3 razy), jedna warstwa atmosfery, czas przyspieszony (sekunda sceny to wiele lat).
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, ExtrudeGeometry, Matrix4, Quaternion, Shape, Vector3, type InstancedMesh, type Mesh, type MeshPhysicalMaterial } from "three";
import { Part, PartMaterial, SceneCanvas, damp, seeded, useScene, useSceneValue, type Vec3 } from "../kit";
import { EM, LIGHTS, useFatSegments, writeWavePacket } from "./em";
import { LiveReadout, Readout, Settled, bool, fmt, noRaycast } from "./lab";

// ───── fizyka ─────
const SIGMA = 5.670374e-8;
const T_BARE = 255.15; // −18 °C: temperatura Ziemi bez gazów cieplarnianych
const S_IN = SIGMA * T_BARE ** 4; // ≈ 240 W/m² – energia pochłaniana ze Słońca
const epsFor = (tK: number) => 2 - 2 * (T_BARE / tK) ** 4;
const EPS: Record<string, number> = { brak: 0, naturalnie: epsFor(288.15), wiecej: epsFor(291.15) };
const teq = (eps: number) => T_BARE * (2 / (2 - eps)) ** 0.25;
const HEAT = 8; // pojemność cieplna (umowna) – równowaga ustala się w kilka sekund
const ALBEDO = 0.29; // ułamek światła odbity od chmur, śniegu i lodu

// ───── geometria ─────
const R_EARTH = 26; // promień krzywizny wycinka (umowny)
const W = 4.5; // połowa szerokości wycinka
const DEPTH = 3.0;
const H_ATM = 2.3; // grubość atmosfery w scenie
const TOP = 6.6; // tu znikają paczki lecące w kosmos (poza kadrem)
const groundY = (x: number) => Math.sqrt(R_EARTH * R_EARTH - x * x) - R_EARTH;
const SUN: Vec3 = [-3.7, 4.55, -0.9];
const THERMO_X = 3.65;

// ───── paczki fal ─────
const SPEED = 2.6;
const POOL = 200;
const VIS_DRAWN = 46;
const IR_DRAWN = 80;
const VIS_SEG = 40;
const IR_SEG = 34;
const VIS_SHAPE = { segments: VIS_SEG, length: 0.8, sigma: 0.2, amp: 0.06 };
const IR_SHAPE = { segments: IR_SEG, length: 1.4, sigma: 0.36, amp: 0.09 };
const VIS_LAMBDA = 0.19;
const IR_LAMBDA = 0.52;
const RATE_PER_WATT = 4.5 / 240; // paczek na sekundę na 1 W/m²
const SUNLIGHT = "#fff1c9"; // światło słoneczne: mieszanina barw – rysowane jako ciepła biel

// ───── cząsteczki ─────
const AIR = 26;
const GHG_MAX = 22;
const GHG_COUNT: Record<string, number> = { brak: 0, naturalnie: 14, wiecej: 22 };
const AIR_COLOR = new Color("#7f81a3");
const GHG_COLOR = new Color(EM.text).lerp(new Color("#2ee59d"), 0.85);
const GHG_HOT = new Color("#e9fff3");

const ICE = new Color("#d3dff0");
const LAND = new Color("#3f6d63");

// fate: 0 = leci w kosmos, 1 = wpada w ziemię, 2 = pochłania ją cząsteczka, 3 = odbija się od powierzchni
type Fate = 0 | 1 | 2 | 3;

function shapeGeometry(lower: (x: number) => number, upper: (x: number) => number, depth: number, bevel: number) {
  const s = new Shape();
  const N = 64;
  s.moveTo(-W, lower(-W));
  for (let i = 1; i <= N; i++) {
    const x = -W + (2 * W * i) / N;
    s.lineTo(x, lower(x));
  }
  for (let i = N; i >= 0; i--) {
    const x = -W + (2 * W * i) / N;
    s.lineTo(x, upper(x));
  }
  s.closePath();
  const g = new ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 4 });
  g.translate(0, 0, -depth / 2);
  g.computeVertexNormals();
  return g;
}

class Sim {
  T: number;
  eps: number;
  out = 0;
  constructor(eps: number) {
    this.eps = eps;
    this.T = teq(eps);
    this.out = S_IN;
  }
  /** strumień podczerwieni z powierzchni [W/m²] */
  get up() {
    return SIGMA * this.T ** 4;
  }
  step(dt: number) {
    this.out = this.up * (1 - this.eps / 2);
    this.T += ((S_IN - this.out) / HEAT) * dt;
  }
  settle() {
    this.T = teq(this.eps);
    this.out = this.up * (1 - this.eps / 2);
  }
}

function Model() {
  const scene = useScene();
  const gazy = String(useSceneValue<unknown>("gazy", "naturalnie"));
  const showVis = bool(useSceneValue<unknown>("swiatlo", true));
  const showIr = bool(useSceneValue<unknown>("podczerwien", true));
  const eps = EPS[gazy] ?? EPS.naturalnie!;
  const nGhg = GHG_COUNT[gazy] ?? 14;
  const selected = scene.active ?? scene.focus;

  const sim = useMemo(() => new Sim(eps), []); // eslint-disable-line react-hooks/exhaustive-deps
  sim.eps = eps;

  const rnd = useMemo(() => seeded(20261128), []);
  const pool = useMemo(
    () => ({
      kind: new Uint8Array(POOL), // 0 = wolne, 1 = światło, 2 = podczerwień
      fate: new Uint8Array(POOL),
      mol: new Int16Array(POOL),
      o: new Float32Array(POOL * 3),
      d: new Float32Array(POOL * 3),
      len: new Float32Array(POOL),
      t0: new Float64Array(POOL),
      cursor: 0,
    }),
    [],
  );
  const pend = useMemo(() => ({ t: new Float64Array(64), mol: new Int16Array(64), n: 0 }), []);
  const timers = useRef({ sun: 0.1, ir: 0.3, now: 0, warmed: false, frozenKey: "" });

  // cząsteczki: położenia bazowe i osie (powtarzalne)
  const mols = useMemo(() => {
    const r = seeded(77);
    const place = (n: number) =>
      Array.from({ length: n }, () => {
        const x = -4.1 + r() * 7.4;
        const y = groundY(x) + 0.4 + r() * (H_ATM - 0.65);
        const z = -1.1 + r() * 2.2;
        const a = new Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
        return { x, y, z, a, ph: r() * 10 };
      });
    return { air: place(AIR), ghg: place(GHG_MAX) };
  }, []);
  const exc = useMemo(() => new Float32Array(GHG_MAX), []);
  const ghgScale = useMemo(() => new Float32Array(GHG_MAX).fill(0), []);

  const vis = useFatSegments(VIS_DRAWN * VIS_SEG, { color: SUNLIGHT, width: 2, opacity: 0.99 });
  const ir = useFatSegments(IR_DRAWN * IR_SEG, { color: LIGHTS.podczerwien!.css, width: 2.2, opacity: 0.99 });
  const visAlpha = useRef(1);
  const irAlpha = useRef(1);

  const airMesh = useRef<InstancedMesh>(null);
  const ghgMesh = useRef<InstancedMesh>(null);
  const groundMat = useRef<MeshPhysicalMaterial>(null);
  const fill = useRef<Mesh>(null);
  const tools = useMemo(
    () => ({ m: new Matrix4(), q: new Quaternion(), p: new Vector3(), s: new Vector3(), c: new Color(), v: new Vector3(), w: new Vector3(), from: [0, 0, 0] as Vec3, dir: [0, 0, 0] as Vec3 }),
    [],
  );

  const geo = useMemo(
    () => ({
      ground: shapeGeometry(() => -1.05, groundY, DEPTH, 0.06),
      atm: shapeGeometry((x) => groundY(x) + 0.05, (x) => groundY(x) + H_ATM, DEPTH - 0.3, 0),
    }),
    [],
  );

  // ───── pomocnicze: położenie cząsteczki w chwili t ─────
  const molPos = (m: { x: number; y: number; z: number; ph: number }, t: number, out: Vector3) =>
    out.set(m.x + 0.09 * Math.sin(t * 0.61 + m.ph), m.y + 0.07 * Math.sin(t * 0.47 + m.ph * 1.7), m.z + 0.09 * Math.sin(t * 0.53 + m.ph * 2.3));

  const spawn = (kind: 1 | 2, ox: number, oy: number, oz: number, tx: number, ty: number, tz: number, fate: Fate, t0: number, mol = -1, escape = false) => {
    let i = pool.cursor;
    for (let k = 0; k < POOL; k++, i = (i + 1) % POOL) if (pool.kind[i] === 0) break;
    if (pool.kind[i] !== 0) return; // pełno – pomijamy
    pool.cursor = (i + 1) % POOL;
    let dx = tx - ox;
    let dy = ty - oy;
    let dz = tz - oz;
    let len = Math.hypot(dx, dy, dz);
    dx /= len;
    dy /= len;
    dz /= len;
    if (escape) len = (TOP - oy) / Math.max(0.2, dy); // leci aż wyjdzie poza kadr
    pool.kind[i] = kind;
    pool.fate[i] = fate;
    pool.mol[i] = mol;
    pool.o[i * 3] = ox;
    pool.o[i * 3 + 1] = oy;
    pool.o[i * 3 + 2] = oz;
    pool.d[i * 3] = dx;
    pool.d[i * 3 + 1] = dy;
    pool.d[i * 3 + 2] = dz;
    pool.len[i] = len;
    pool.t0[i] = t0;
  };

  const groundPoint = (x0: number, spread: number, out: Vector3) => {
    const x = Math.max(-W + 0.4, Math.min(W - 0.5, x0 + (rnd() - 0.5) * 2 * spread));
    return out.set(x, groundY(x), -1.1 + rnd() * 2.2);
  };

  const emitIrUp = (x: number, y: number, z: number, now: number, nActive: number) => {
    // podczerwień z powierzchni: z prawdopodobieństwem ε pochłania ją cząsteczka gazu cieplarnianego
    if (nActive > 0 && rnd() < sim.eps) {
      const j = Math.floor(rnd() * nActive);
      const target = molPos(mols.ghg[j]!, now + 0.6, tools.w);
      spawn(2, x, y, z, target.x, target.y, target.z, 2, now, j);
    } else {
      const tilt = (rnd() - 0.5) * 1.1;
      spawn(2, x, y, z, x + Math.sin(tilt), y + Math.cos(tilt), z + (rnd() - 0.5) * 0.5, 0, now, -1, true);
    }
  };

  /** Jeden krok symulacji (czas własny sceny). */
  const advance = (dt: number) => {
    const t = timers.current;
    t.now += dt;
    const now = t.now;
    sim.step(dt);
    const nActive = nGhg;

    // Słońce: paczki światła widzialnego; część odbija się od powierzchni
    const sunRate = (RATE_PER_WATT * S_IN) / (1 - ALBEDO);
    t.sun -= sunRate * dt;
    while (t.sun <= 0) {
      t.sun += -Math.log(1 - rnd() * 0.9999);
      const g = groundPoint(0.4, 4.0, tools.v);
      spawn(1, SUN[0] + (rnd() - 0.5) * 0.4, SUN[1] + (rnd() - 0.5) * 0.4, SUN[2] + (rnd() - 0.5) * 0.4, g.x, g.y, g.z, rnd() < ALBEDO ? 3 : 1, now);
    }
    // powierzchnia: podczerwień – tym więcej, im cieplej (σT⁴)
    if (showIr) {
      const irRate = RATE_PER_WATT * sim.up;
      t.ir -= irRate * dt;
      while (t.ir <= 0) {
        t.ir += -Math.log(1 - rnd() * 0.9999);
        const g = groundPoint(0, W, tools.v);
        emitIrUp(g.x, g.y + 0.02, g.z, now, nActive);
      }
    }
    // pobudzone cząsteczki po chwili wysyłają paczkę w losową stronę
    for (let k = 0; k < pend.n; ) {
      if (pend.t[k]! > now) {
        k++;
        continue;
      }
      const j = pend.mol[k]!;
      pend.n--;
      pend.t[k] = pend.t[pend.n]!;
      pend.mol[k] = pend.mol[pend.n]!;
      if (j >= nActive) continue;
      const p = molPos(mols.ghg[j]!, now, tools.v);
      if (rnd() < 0.5) {
        const g = groundPoint(p.x, 1.6, tools.w);
        spawn(2, p.x, p.y, p.z, g.x, g.y, g.z, 1, now);
      } else {
        const a = (rnd() - 0.5) * 1.6;
        spawn(2, p.x, p.y, p.z, p.x + Math.sin(a), p.y + Math.cos(a), p.z + (rnd() - 0.5) * 0.6, 0, now, -1, true);
      }
    }
    // dotarcia
    for (let i = 0; i < POOL; i++) {
      if (pool.kind[i] === 0) continue;
      const s = (now - pool.t0[i]!) * SPEED;
      const len = pool.len[i]!;
      if (s < len) continue;
      const fate = pool.fate[i]!;
      const kind = pool.kind[i]!;
      pool.kind[i] = 0;
      if (fate === 2) {
        const j = pool.mol[i]!;
        if (j >= 0 && j < nActive) {
          exc[j] = 1;
          if (pend.n < pend.t.length) {
            pend.t[pend.n] = now + 0.25 + rnd() * 0.35;
            pend.mol[pend.n] = j;
            pend.n++;
          }
        }
      } else if (fate === 3 && kind === 1) {
        // odbite światło wraca w kosmos
        const ox = pool.o[i * 3]! + pool.d[i * 3]! * len;
        const oy = pool.o[i * 3 + 1]! + pool.d[i * 3 + 1]! * len;
        const oz = pool.o[i * 3 + 2]! + pool.d[i * 3 + 2]! * len;
        const a = 0.3 + rnd() * 0.5;
        spawn(1, ox, oy, oz, ox + Math.sin(a), oy + Math.cos(a), oz, 0, now, -1, true);
      }
    }
    for (let j = 0; j < GHG_MAX; j++) exc[j] = Math.max(0, exc[j]! - dt / 0.7);
  };

  useFrame((_, rawDt) => {
    const t = timers.current;
    const dt = Math.min(rawDt, 0.05);
    if (!t.warmed) {
      // rozgrzewka: od pierwszej klatki światło już płynie
      t.warmed = true;
      for (let k = 0; k < 75; k++) advance(1 / 30);
    }
    if (scene.motion > 0) advance(dt * scene.motion);
    else {
      // ograniczenie ruchu: od razu stan równowagi i jeden nieruchomy kadr na każde ustawienie
      sim.settle();
      const key = `${gazy}|${showIr}|${showVis}`;
      if (t.frozenKey !== key) {
        t.frozenKey = key;
        for (let k = 0; k < 90; k++) advance(1 / 30);
        sim.settle();
      }
    }
    const now = t.now;

    // ───── paczki ─────
    let vo = 0;
    let io = 0;
    let nv = 0;
    let ni = 0;
    const va = vis.array;
    const ia = ir.array;
    for (let i = 0; i < POOL; i++) {
      const kind = pool.kind[i];
      if (kind === 0) continue;
      const s = (now - pool.t0[i]!) * SPEED;
      const fate = pool.fate[i]!;
      const max = fate === 0 ? 1e3 : pool.len[i]!;
      const from = tools.from;
      const dir = tools.dir;
      for (let a = 0; a < 3; a++) {
        from[a] = pool.o[i * 3 + a]!;
        dir[a] = pool.d[i * 3 + a]!;
      }
      if (kind === 1) {
        if (!showVis || nv >= VIS_DRAWN) continue;
        vo = writeWavePacket(va, vo, from, dir, s, 0, max, VIS_LAMBDA, VIS_SHAPE);
        nv++;
      } else {
        if (!showIr || ni >= IR_DRAWN) continue;
        io = writeWavePacket(ia, io, from, dir, s, 0, max, IR_LAMBDA, IR_SHAPE);
        ni++;
      }
    }
    va.fill(-999, vo);
    ia.fill(-999, io);
    vis.commit();
    ir.commit();
    visAlpha.current = damp(visAlpha.current, selected === "podczerwien" ? 0.25 : 1, dt, 6);
    irAlpha.current = damp(irAlpha.current, selected === "swiatlo" || selected === "slonce" ? 0.25 : 1, dt, 6);
    vis.object.material.opacity = 0.95 * visAlpha.current;
    ir.object.material.opacity = 0.95 * irAlpha.current;

    // ───── cząsteczki ─────
    const { m, q, p, s, c, v } = tools;
    const air = airMesh.current;
    if (air) {
      for (let i = 0; i < AIR; i++) {
        const mo = mols.air[i]!;
        molPos(mo, now, p);
        v.copy(mo.a).applyAxisAngle(tools.w.set(0, 1, 0), now * 0.3 + mo.ph);
        s.setScalar(0.058);
        for (let k = 0; k < 2; k++) {
          const sgn = k ? 1 : -1;
          m.compose(tools.w.copy(p).addScaledVector(v, 0.06 * sgn), q.identity(), s);
          air.setMatrixAt(i * 2 + k, m);
          air.setColorAt(i * 2 + k, AIR_COLOR);
        }
      }
      air.instanceMatrix.needsUpdate = true;
      if (air.instanceColor) air.instanceColor.needsUpdate = true;
    }
    const gm = ghgMesh.current;
    if (gm) {
      for (let j = 0; j < GHG_MAX; j++) {
        ghgScale[j] = damp(ghgScale[j]!, j < nGhg ? 1 : 0, dt, 5);
        const k = ghgScale[j]!;
        const mo = mols.ghg[j]!;
        molPos(mo, now, p);
        const e = exc[j]!;
        const stretch = 1 + 0.32 * e * Math.sin(now * 38 + j);
        v.copy(mo.a).applyAxisAngle(tools.w.set(0, 1, 0), now * 0.25 + mo.ph);
        c.copy(GHG_COLOR).lerp(GHG_HOT, Math.min(1, e * 1.2));
        const co2 = j % 2 === 0;
        for (let a = 0; a < 3; a++) {
          let r: number;
          if (a === 0) {
            tools.w.copy(p);
            r = co2 ? 0.07 : 0.078;
          } else if (co2) {
            tools.w.copy(p).addScaledVector(v, (a === 1 ? -1 : 1) * 0.135 * stretch);
            r = 0.062;
          } else {
            // H₂O: wodory pod kątem ok. 104°
            const ang = (a === 1 ? -1 : 1) * 0.91;
            const ux = v.x * Math.cos(ang) - v.y * Math.sin(ang);
            const uy = v.x * Math.sin(ang) + v.y * Math.cos(ang);
            tools.w.set(p.x + ux * 0.11 * stretch, p.y + uy * 0.11 * stretch, p.z + v.z * 0.11 * stretch);
            r = 0.045;
          }
          s.setScalar(r * k);
          m.compose(tools.w, q.identity(), s);
          gm.setMatrixAt(j * 3 + a, m);
          gm.setColorAt(j * 3 + a, c);
        }
      }
      gm.instanceMatrix.needsUpdate = true;
      if (gm.instanceColor) gm.instanceColor.needsUpdate = true;
    }

    // ───── ziemia i termometr ─────
    const tc = sim.T - 273.15;
    if (groundMat.current) groundMat.current.color.copy(ICE).lerp(LAND, Math.max(0, Math.min(1, (tc + 14) / 22)));
    if (fill.current) {
      const h = Math.max(0.04, Math.min(1, (tc + 30) / 60));
      fill.current.scale.y = h;
      fill.current.position.y = 0.12 + (1.3 * h) / 2;
    }
  });

  const tempText = () => {
    const v = sim.T - 273.15;
    return `${v < -0.05 ? "−" : "+"}${fmt(Math.abs(v), 1)} °C`;
  };
  const balance = () => {
    const b = S_IN - sim.out;
    if (Math.abs(b) < 0.5) return "0 → równowaga";
    return b > 0 ? `+${fmt(b, 0)} → ogrzewa się` : `−${fmt(-b, 0)} → stygnie`;
  };
  const gy = groundY(THERMO_X);

  return (
    <>
      <Part id="slonce" position={SUN} anchor={[0, -0.7, 0]}>
        <mesh>
          <sphereGeometry args={[0.5, 48, 32]} />
          <PartMaterial color="#ffe6a6" glow="#fff1c9" baseGlow={1.1} roughness={0.6} />
        </mesh>
      </Part>
      <Readout position={[-2.6, SUN[1] + 0.75, SUN[2]]} value="Słońce · 5500 °C" color="#ffe6a6" small />

      {/* niewidzialna „rura” wzdłuż promieni – żeby dało się kliknąć światło */}
      <Part id="swiatlo" layer={1} anchor={[-1.75, 2.15, 0.2]}>
        <group position={[(SUN[0] + 0.4) / 2, (SUN[1] + 0) / 2, SUN[2] / 2]} rotation-z={Math.atan2(0.4 - SUN[0], SUN[1])}>
          <mesh>
            <cylinderGeometry args={[0.55, 0.55, Math.hypot(0.4 - SUN[0], SUN[1]) - 1.2, 10]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </group>
        <primitive object={vis.object} />
      </Part>

      <Part id="podczerwien" layer={1} anchor={[1.6, 1.35, 1.1]}>
        <mesh position={[1.6, 1.0, 0]}>
          <boxGeometry args={[2.4, 1.6, 2.2]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <primitive object={ir.object} />
      </Part>

      <Part id="powierzchnia" anchor={[-1.2, groundY(-1.2) + 0.02, 1.45]}>
        <mesh geometry={geo.ground}>
          <PartMaterial ref={groundMat} color="#3f6d63" roughness={0.75} clearcoat={0.2} />
        </mesh>
      </Part>

      <Part id="atmosfera" shell anchor={[-2.9, groundY(-2.9) + H_ATM - 0.15, 1.3]}>
        <mesh geometry={geo.atm}>
          <PartMaterial color="#9db7ff" glass opacity={0.1} baseGlow={0.02} />
        </mesh>
      </Part>

      <Part id="azot-tlen" anchor={[mols.air[3]!.x, mols.air[3]!.y, mols.air[3]!.z]}>
        <instancedMesh ref={airMesh} args={[undefined, undefined, AIR * 2]} frustumCulled={false}>
          <sphereGeometry args={[1, 16, 12]} />
          <PartMaterial color="#ffffff" baseGlow={0.02} roughness={0.5} />
        </instancedMesh>
      </Part>

      <Part id="gazy" anchor={[mols.ghg[0]!.x, mols.ghg[0]!.y + 0.2, mols.ghg[0]!.z]}>
        <instancedMesh ref={ghgMesh} args={[undefined, undefined, GHG_MAX * 3]} frustumCulled={false}>
          <sphereGeometry args={[1, 18, 14]} />
          <PartMaterial color="#ffffff" glow="#2ee59d" baseGlow={0.12} roughness={0.4} />
        </instancedMesh>
      </Part>

      <Part id="termometr" position={[THERMO_X, gy, 1.05]} anchor={[0, 1.55, 0]}>
        <mesh position={[0, 0.78, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 1.42, 24, 1, true]} />
          <PartMaterial color="#e4e8ff" glass opacity={0.3} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <sphereGeometry args={[0.15, 24, 18]} />
          <PartMaterial color="#ff7a5c" baseGlow={0.25} />
        </mesh>
        <mesh ref={fill} position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.052, 0.052, 1.3, 16]} />
          <PartMaterial color="#ff7a5c" baseGlow={0.25} />
        </mesh>
      </Part>
      <LiveReadout position={[THERMO_X - 0.55, gy + 1.95, 1.05]} label="temperatura" get={tempText} color="#ff9a80" small />

      <Part id="bilans" position={[2.0, 4.35, 0]} anchor={[-1.45, 0.3, 0]}>
        <mesh>
          <planeGeometry args={[2.6, 1.3]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </Part>
      <BalanceReadout position={[2.1, 4.5, 0]} flows={() => `dopływ ${fmt(S_IN, 0)} · odpływ ${fmt(sim.out, 0)}`} balance={balance} />

      {/* drobna dekoracja: kilka gwiazd w tle kosmosu */}
      <Stars />
    </>
  );
}

/** Bilans energii w dwóch wierszach (dopływ i odpływ, a pod spodem różnica) – tekst zmieniany bez renderowania Reacta. */
function BalanceReadout({ position, flows, balance }: { position: Vec3; flows(): string; balance(): string }) {
  const a = useRef<HTMLSpanElement>(null);
  const b = useRef<HTMLSpanElement>(null);
  useFrame(() => {
    for (const [el, s] of [
      [a.current, flows()],
      [b.current, balance()],
    ] as const) {
      if (el && el.textContent !== s) el.textContent = s;
    }
  });
  return (
    <Readout
      position={position}
      label="bilans energii (W/m²)"
      value={
        <>
          <span ref={a}>{flows()}</span>
          <br />
          <span ref={b}>{balance()}</span>
        </>
      }
      color={EM.energy}
      small
    />
  );
}

function Stars() {
  const pts = useMemo(() => {
    const r = seeded(5);
    const a = new Float32Array(60 * 3);
    for (let i = 0; i < 60; i++) a.set([-7 + r() * 14, 2.8 + r() * 4.5, -4 - r() * 2], i * 3);
    return a;
  }, []);
  return (
    <points raycast={noRaycast}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pts, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#8d8fb8" size={0.035} sizeAttenuation transparent opacity={0.7} depthWrite={false} />
    </points>
  );
}

export default function EfektCieplarnianyScene() {
  return (
    <SceneCanvas
      camera={[0.2, 2.4, 12.4]}
      target={[0.2, 1.75, 0]}
      fov={40}
      minDistance={3}
      maxDistance={20}
      autoRotate={0.1}
      swing={0.18}
      focusDistance={6}
      maxPolarAngle={Math.PI / 2 + 0.05}
    >
      <Settled>
        <Model />
      </Settled>
    </SceneCanvas>
  );
}
