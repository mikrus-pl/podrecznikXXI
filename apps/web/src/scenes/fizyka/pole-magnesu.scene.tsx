/**
 * Magnes i kompasy: igła kompasu jest próbnikiem pola magnetycznego, a linie pola łączą kierunki igieł.
 * Elementy (id → YAML `parts`): magnes, biegun-n, biegun-s, kompas, igly, linie.
 * Wartości z `controls`/`state`:
 *   magnes   – czy magnes leży na stole (domyślnie true)
 *   obrot    – obrót magnesu w stopniach, przeciwnie do ruchu wskazówek zegara, patrząc z góry (domyślnie 0)
 *   rozciety – "caly" | "przeciety": dwa krótsze magnesy, każdy z własnym N i S (domyślnie caly)
 *   linie    – linie pola (domyślnie false)
 *   opilki   – opiłki żelaza rozsypane na stole (domyślnie false)
 *   igly     – siatka małych kompasów (klucz z kroku przewodnika; domyślnie true)
 *
 * Fizyka: pole na zewnątrz magnesu z modelu dwóch biegunów, B = Σ ±(r − rᵢ)/(|r − rᵢ|² + ε²)^1,5 (ε wygładza pole
 * tuż przy biegunie), plus słabe, stałe pole Ziemi skierowane na północ (−z). Igły ustawiają się wzdłuż SUMY pól
 * i dochodzą do kierunku tłumionymi drganiami – tym szybszymi, im silniejsze pole. Linie pola są śledzone w tym
 * samym polu, więc zawsze zgadzają się z igłami. Kolory celowo inne niż ładunków: N fioletowy, S szary.
 * Uproszczenia: model płaski (przekrój na wysokości igieł), pole Ziemi przesadzone względem silnego magnesu,
 * opiłki pokazują pole samego magnesu (prawdziwe opiłki nie reagują na słabe pole Ziemi).
 */
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { ConeGeometry, Object3D, type Group, type InstancedMesh } from "three";
import { Part, PartIdContext, PartMaterial, SceneCanvas, damp, partLook, seeded, useScene, useSceneValue } from "../kit";
import { ArrowField, EM, Glyph, useDrag, useFatSegments, type ArrowWriter } from "./em";
import { Driver, SegmentField, TRACE, TableFloor, traceLine, type SegmentWriter } from "./em-statyczne";
import { Settled, bool, noRaycast, num, useCanvasTexture } from "./lab";

const R_MAP = 3.45; // promień siatki małych kompasów
const CELL = 0.69;
const R_COMPASS = 3.75; // dokąd wolno przeciągnąć duży kompas
const B_EARTH = 0.015; // pole Ziemi (pole bieguna magnesu w odległości 1 kratki ≈ 1)
const EPS2 = 0.05;

const ML = 2.4; // magnes: długość, szerokość, wysokość
const MW = 0.5;
const MH = 0.42;
const POLE_INSET = 0.15; // biegun leży tuż przed końcem sztabki
const GAP = 0.5; // odstęp połówek po przecięciu
const NEEDLE_Y = 0.2;
const NEEDLE_L = 0.25; // połowa długości małej igły
const S_GREY = "#d3d6ea"; // biegun S magnesu
const NEEDLE_N = "#8a6dff"; // północny koniec igły – nasycony, żeby było go widać z daleka
const NEEDLE_S = "#5d6078"; // południowy koniec igły – ciemny

const LINES = 40;
const PTS = 170;
const DS = 0.075;
const R_LINE = 3.95;
/** Kąty startu linii wokół bieguna, liczone od osi magnesu „na zewnątrz” (stopnie). */
const START = [10, -10, 32, -32, 55, -55, 78, -78, 100, -100, 118, -118];
const START_IN = [15, -15, 45, -45, 80, -80, 110, -110];
const N_FILINGS = 1500;

const GRID = (() => {
  const pts: number[] = [];
  const n = Math.ceil(R_MAP / CELL);
  for (let i = -n; i < n; i++)
    for (let j = -n; j < n; j++) {
      const x = (i + 0.5) * CELL;
      const z = (j + 0.5) * CELL;
      if (x * x + z * z <= R_MAP * R_MAP) pts.push(x, z);
    }
  return new Float32Array(pts);
})();
const N_GRID = GRID.length / 2;

interface Sim {
  /** obrót magnesu [rad], przecięcie 0–1, obecność magnesu 0–1 */
  phi: number;
  cut: number;
  pres: number;
  lines: number;
  filings: number;
  needles: number;
  /** numer układu – linie i opiłki przeliczamy tylko, gdy się zmienił */
  ver: number;
}

interface Needle {
  angle: number;
  speed: number;
}

/** Igła kompasu dochodzi do kierunku pola tłumionymi drganiami; w silnym polu szybciej. */
function swing(n: Needle, bx: number, bz: number, dt: number, instant: boolean) {
  const target = Math.atan2(bz, bx);
  if (instant) {
    n.angle = target;
    n.speed = 0;
    return;
  }
  const w2 = 18 + 420 * Math.pow(Math.min(1, Math.hypot(bx, bz)), 0.6);
  const w = Math.sqrt(w2);
  const h = dt / 2;
  for (let k = 0; k < 2; k++) {
    n.speed += (-w2 * Math.sin(n.angle - target) - 2 * 0.3 * w * n.speed) * h;
    n.angle += n.speed * h;
  }
}

/** Element, który świeci po wybraniu, ale przygasa tylko wtedy, gdy wybrano coś z listy `dimFor`. */
function Look({ id, dimFor = [], children }: { id: string; dimFor?: string[]; children: ReactNode }) {
  const scene = useScene();
  const selected = scene.active ?? scene.focus;
  const keep = partLook(scene, id).dimmed && !(selected && dimFor.includes(selected));
  return <PartIdContext.Provider value={keep ? null : id}>{children}</PartIdContext.Provider>;
}

function Model() {
  const scene = useScene();
  const hasMagnet = bool(useSceneValue<unknown>("magnes", true));
  const turn = num(useSceneValue<unknown>("obrot", 0), 0);
  const isCut = useSceneValue<unknown>("rozciety", "caly") === "przeciety";
  const showLines = bool(useSceneValue<unknown>("linie", false));
  const showFilings = bool(useSceneValue<unknown>("opilki", false));
  const showNeedles = bool(useSceneValue<unknown>("igly", true));

  const active = scene.active;
  const setValue = scene.setValue;
  useEffect(() => {
    if (active === "linie" && !showLines) setValue("linie", true);
    if ((active === "magnes" || active === "biegun-n" || active === "biegun-s" || active === "linie") && !hasMagnet) setValue("magnes", true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const sim = useRef<Sim>({
    phi: (turn * Math.PI) / 180,
    cut: isCut ? 1 : 0,
    pres: hasMagnet ? 1 : 0,
    lines: showLines ? 1 : 0,
    filings: showFilings ? 1 : 0,
    needles: showNeedles ? 1 : 0,
    ver: 1,
  });

  const m = useMemo(() => {
    const rnd = seeded(11);
    const filings = new Float32Array(N_FILINGS * 2);
    for (let i = 0; i < N_FILINGS; i++) {
      const r = 3.5 * Math.sqrt(rnd());
      const a = rnd() * Math.PI * 2;
      filings[i * 2] = r * Math.cos(a);
      filings[i * 2 + 1] = r * Math.sin(a);
    }
    return {
      /** bieguny: x, z, znak·siła (N dodatni) */
      poles: new Float32Array(12),
      nPoles: 2,
      /** oś magnesu (zwrot od S do N) */
      ux: 1,
      uz: 0,
      b: [0, 0] as number[],
      o: new Object3D(),
      needles: Array.from({ length: N_GRID }, (): Needle => ({ angle: -Math.PI / 2, speed: 0 })),
      vis: new Float32Array(N_GRID).fill(1),
      big: { angle: -Math.PI / 2, speed: 0 } as Needle,
      filings,
      pts: new Float32Array(LINES * PTS * 2),
      cnt: new Int16Array(LINES),
      dir: new Int8Array(LINES),
      linesVer: 0,
      filingsVer: 0,
      first: true,
      startSign: 1,
    };
  }, []);
  const seg = useFatSegments(LINES * (PTS - 1), { color: EM.B, width: 2, opacity: 0.62 });

  const compass = useRef({ x: 0, z: 1.95 });
  const magnetGroup = useRef<Group>(null);
  const leftPiece = useRef<Group>(null);
  const rightPiece = useRef<Group>(null);
  const compassGroup = useRef<Group>(null);
  const bigNeedle = useRef<Group>(null);
  const north = useRef<InstancedMesh>(null);
  const south = useRef<InstancedMesh>(null);
  const posts = useRef<InstancedMesh>(null);

  const needleGeo = useMemo(() => new ConeGeometry(0.052, NEEDLE_L, 14).rotateZ(-Math.PI / 2).translate(NEEDLE_L / 2, 0, 0).scale(1, 0.4, 1), []);
  const bigGeo = useMemo(() => new ConeGeometry(0.075, 0.36, 16).rotateZ(-Math.PI / 2).translate(0.18, 0, 0).scale(1, 0.4, 1), []);
  useEffect(
    () => () => {
      needleGeo.dispose();
      bigGeo.dispose();
    },
    [needleGeo, bigGeo],
  );

  const dial = useCanvasTexture(
    256,
    256,
    (ctx, w) => {
      ctx.clearRect(0, 0, w, w);
      ctx.fillStyle = "#17162c";
      ctx.beginPath();
      ctx.arc(w / 2, w / 2, w / 2 - 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(242,241,248,0.55)";
      ctx.lineCap = "round";
      for (let i = 0; i < 24; i++) {
        const a = (i * Math.PI) / 12;
        const big = i % 6 === 0;
        ctx.lineWidth = big ? 5 : 2.5;
        ctx.beginPath();
        ctx.moveTo(w / 2 + Math.cos(a) * (w / 2 - (big ? 34 : 24)), w / 2 + Math.sin(a) * (w / 2 - (big ? 34 : 24)));
        ctx.lineTo(w / 2 + Math.cos(a) * (w / 2 - 10), w / 2 + Math.sin(a) * (w / 2 - 10));
        ctx.stroke();
      }
    },
    [],
  );

  /** Ustawia bieguny z bieżącego obrotu, przecięcia i obecności magnesu. */
  const setPoles = () => {
    const s = sim.current;
    const ux = Math.cos(s.phi);
    const uz = -Math.sin(s.phi);
    m.ux = ux;
    m.uz = uz;
    const strength = s.pres * s.pres * s.pres;
    const g = GAP * s.cut;
    const put = (i: number, along: number, sign: number) => {
      m.poles[i * 3] = ux * along;
      m.poles[i * 3 + 1] = uz * along;
      m.poles[i * 3 + 2] = sign * strength;
    };
    put(0, ML / 2 - POLE_INSET + g / 2, 1); // N na końcu
    put(1, -(ML / 2 - POLE_INSET + g / 2), -1); // S na końcu
    if (s.cut > 0.01) {
      put(2, -(g / 2 + POLE_INSET) * s.cut, 1); // nowy N lewej połówki
      put(3, (g / 2 + POLE_INSET) * s.cut, -1); // nowy S prawej połówki
      m.nPoles = 4;
    } else m.nPoles = 2;
  };

  /** Pole magnesu (bez Ziemi) w punkcie stołu. */
  const magnetField = (x: number, z: number, out: number[]) => {
    let bx = 0;
    let bz = 0;
    for (let i = 0; i < m.nPoles; i++) {
      const dx = x - m.poles[i * 3]!;
      const dz = z - m.poles[i * 3 + 1]!;
      const r2 = dx * dx + dz * dz + EPS2;
      const k = m.poles[i * 3 + 2]! / (r2 * Math.sqrt(r2));
      bx += dx * k;
      bz += dz * k;
    }
    out[0] = bx;
    out[1] = bz;
  };
  /** Pole całkowite: magnes + Ziemia (na północ, −z). */
  const field = (x: number, z: number, out: number[]) => {
    magnetField(x, z, out);
    out[1]! -= B_EARTH;
  };

  /** Czy punkt leży na magnesie (z marginesem)? */
  const onMagnet = (x: number, z: number, margin: number) => {
    const s = sim.current;
    if (s.pres < 0.3) return false;
    const lx = x * m.ux + z * m.uz;
    const lz = -x * m.uz + z * m.ux;
    if (Math.abs(lz) > MW / 2 + margin) return false;
    const g = GAP * s.cut;
    const ax = Math.abs(lx);
    return ax < ML / 2 + g / 2 + margin && (g < 2 * margin + 0.02 || ax > g / 2 - margin);
  };

  /** Duży kompas nie wjeżdża na magnes ani poza stół. */
  const constrain = () => {
    const c = compass.current;
    const r = Math.hypot(c.x, c.z);
    if (r > R_COMPASS) {
      c.x *= R_COMPASS / r;
      c.z *= R_COMPASS / r;
    }
    const s = sim.current;
    if (s.pres < 0.3) return;
    const half = ML / 2 + (GAP * s.cut) / 2;
    const t = Math.max(-half, Math.min(half, c.x * m.ux + c.z * m.uz));
    let dx = c.x - m.ux * t;
    let dz = c.z - m.uz * t;
    let d = Math.hypot(dx, dz);
    const min = MW / 2 + 0.64;
    if (d >= min) return;
    if (d < 1e-4) {
      dx = -m.uz;
      dz = m.ux;
      d = 1;
    }
    c.x = m.ux * t + (dx / d) * min;
    c.z = m.uz * t + (dz / d) * min;
  };

  const drag = useDrag({
    normal: [0, 1, 0],
    point: [0, 0, 0],
    onDrag: (p) => {
      compass.current.x = p.x;
      compass.current.z = p.z;
      constrain();
    },
  });

  const traceAll = () => {
    const s = sim.current;
    const stop = (x: number, z: number) => {
      if (x * x + z * z > R_LINE * R_LINE) return 1;
      for (let i = 0; i < m.nPoles; i++) {
        if (m.poles[i * 3 + 2]! * m.startSign >= 0) continue;
        const dx = x - m.poles[i * 3]!;
        const dz = z - m.poles[i * 3 + 1]!;
        if (dx * dx + dz * dz < 0.09) return 2; // linia doszła do bieguna przeciwnego
      }
      return onMagnet(x, z, 0.02) ? 3 : 0;
    };
    let l = 0;
    const from = (pole: number, axisSign: number, angles: number[], sign: 1 | -1) => {
      const px = m.poles[pole * 3]!;
      const pz = m.poles[pole * 3 + 1]!;
      m.startSign = sign;
      for (let j = 0; j < angles.length && l < LINES; j++) {
        const a = (angles[j]! * Math.PI) / 180;
        // kierunek startu: oś magnesu obrócona o kąt a
        const cx = axisSign * (m.ux * Math.cos(a) - m.uz * Math.sin(a));
        const cz = axisSign * (m.ux * Math.sin(a) + m.uz * Math.cos(a));
        traceLine(field, px + 0.36 * cx, pz + 0.36 * cz, sign, m.pts, l * PTS * 2, PTS, DS, stop);
        // linie śledzone „pod prąd” od bieguna S zostawiamy tylko te, które przyszły spoza stołu
        if (sign === -1 && TRACE.end !== 1) continue;
        if (TRACE.n < 4) continue;
        m.cnt[l] = TRACE.n;
        m.dir[l] = sign;
        l++;
      }
    };
    if (s.pres > 0.5) {
      from(0, 1, START, 1);
      if (m.nPoles === 4 && s.cut > 0.5) from(2, 1, START_IN, 1);
      from(1, -1, START, -1);
      if (m.nPoles === 4 && s.cut > 0.5) from(3, -1, START_IN, -1);
    }
    for (; l < LINES; l++) m.cnt[l] = 0;
    const arr = seg.array;
    for (let i = 0; i < LINES; i++) {
      const n = m.cnt[i]!;
      const base = i * PTS * 2;
      for (let j = 0; j < PTS - 1; j++) {
        const o = (i * (PTS - 1) + j) * 6;
        if (j < n - 1) {
          arr[o] = m.pts[base + j * 2]!;
          arr[o + 1] = 0.05;
          arr[o + 2] = m.pts[base + j * 2 + 1]!;
          arr[o + 3] = m.pts[base + j * 2 + 2]!;
          arr[o + 4] = 0.05;
          arr[o + 5] = m.pts[base + j * 2 + 3]!;
        } else {
          arr[o] = 0;
          arr[o + 1] = 1e4;
          arr[o + 2] = 0;
          arr[o + 3] = 0.01;
          arr[o + 4] = 1e4;
          arr[o + 5] = 0;
        }
      }
    }
    seg.commit();
  };

  const step = (dt: number) => {
    const s = sim.current;
    const instant = scene.motion === 0;
    const go = (cur: number, target: number, lambda = 6) => (instant || Math.abs(cur - target) < 1e-4 ? target : damp(cur, target, dt, lambda));
    const before = s.phi + 10 * s.cut + 100 * s.pres;
    s.phi = go(s.phi, (turn * Math.PI) / 180, 5);
    s.cut = go(s.cut, isCut ? 1 : 0, 5);
    s.pres = go(s.pres, hasMagnet ? 1 : 0, 3.5);
    if (before !== s.phi + 10 * s.cut + 100 * s.pres) s.ver++;
    s.lines = go(s.lines, showLines && hasMagnet ? 1 : 0, 7);
    s.filings = go(s.filings, showFilings ? 1 : 0, 7);
    // opiłki same rysują pole – małe kompasy ustępują im miejsca
    s.needles = go(s.needles, showNeedles && !showFilings ? 1 : 0, 8);
    setPoles();

    // magnes: zjeżdża z góry na stół; połówki rozsuwają się po przecięciu
    if (magnetGroup.current) {
      const g = magnetGroup.current;
      g.visible = s.pres > 0.02;
      g.rotation.y = s.phi;
      // schowany magnes wynosimy daleko poza kadr – razem ze znacznikami biegunów
      g.position.y = s.pres > 0.02 ? MH / 2 + 0.01 + (1 - s.pres) * 2.6 : 400;
      g.scale.setScalar(Math.max(0.001, Math.min(1, s.pres * 1.6)));
    }
    const shift = (GAP * s.cut) / 2;
    if (leftPiece.current) leftPiece.current.position.x = -ML / 4 - shift;
    if (rightPiece.current) rightPiece.current.position.x = ML / 4 + shift;

    // duży kompas
    constrain();
    const c = compass.current;
    field(c.x, c.z, m.b);
    swing(m.big, m.b[0]!, m.b[1]!, dt, instant || m.first);
    if (compassGroup.current) compassGroup.current.position.set(c.x, 0, c.z);
    if (bigNeedle.current) bigNeedle.current.rotation.y = -m.big.angle;

    // małe kompasy
    const nm = north.current;
    const sm = south.current;
    const pm = posts.current;
    if (nm && sm && pm) {
      const o = m.o;
      for (let i = 0; i < N_GRID; i++) {
        const x = GRID[i * 2]!;
        const z = GRID[i * 2 + 1]!;
        field(x, z, m.b);
        const nd = m.needles[i]!;
        swing(nd, m.b[0]!, m.b[1]!, dt, instant || m.first);
        const hidden = onMagnet(x, z, NEEDLE_L + 0.08) || Math.hypot(x - c.x, z - c.z) < 0.5 + NEEDLE_L;
        m.vis[i] = go(m.vis[i]!, hidden ? 0 : 1, 12);
        const k = m.vis[i]! * s.needles;
        o.position.set(x, NEEDLE_Y, z);
        o.scale.setScalar(k);
        o.rotation.set(0, -nd.angle, 0);
        o.updateMatrix();
        nm.setMatrixAt(i, o.matrix);
        o.rotation.set(0, -nd.angle + Math.PI, 0);
        o.updateMatrix();
        sm.setMatrixAt(i, o.matrix);
        o.position.set(x, NEEDLE_Y / 2, z);
        o.rotation.set(0, 0, 0);
        o.updateMatrix();
        pm.setMatrixAt(i, o.matrix);
      }
      nm.instanceMatrix.needsUpdate = true;
      sm.instanceMatrix.needsUpdate = true;
      pm.instanceMatrix.needsUpdate = true;
    }
    m.first = false;

    // linie pola – tylko po zmianie układu
    seg.object.visible = s.lines > 0.01;
    if (seg.object.visible) {
      seg.object.material.opacity = 0.62 * s.lines;
      if (m.linesVer !== s.ver) {
        m.linesVer = s.ver;
        traceAll();
      }
    }
  };

  const updateHeads = (w: ArrowWriter) => {
    const s = sim.current;
    for (let i = 0; i < LINES; i++) {
      const n = m.cnt[i]!;
      if (s.lines < 0.01 || n < 12 || m.linesVer !== s.ver) {
        w.hide(i);
        continue;
      }
      const j = Math.min(n - 2, Math.max(3, Math.floor(n * 0.5)));
      const base = i * PTS * 2;
      const d = m.dir[i]!;
      const dx = (m.pts[base + (j + 1) * 2]! - m.pts[base + (j - 1) * 2]!) * d;
      const dz = (m.pts[base + (j + 1) * 2 + 1]! - m.pts[base + (j - 1) * 2 + 1]!) * d;
      w.set(i, m.pts[base + j * 2]!, 0.05, m.pts[base + j * 2 + 1]!, dx, 0, dz, 0.26, 0.9 * s.lines);
    }
  };

  const updateFilings = (w: SegmentWriter) => {
    const s = sim.current;
    if (s.filings < 0.01) {
      if (m.filingsVer === -1) return false;
      for (let i = 0; i < N_FILINGS; i++) w.hide(i);
      m.filingsVer = -1;
      return true;
    }
    if (m.filingsVer === s.ver && s.filings === 1) return false;
    m.filingsVer = s.filings === 1 ? s.ver : -2;
    for (let i = 0; i < N_FILINGS; i++) {
      const x = m.filings[i * 2]!;
      const z = m.filings[i * 2 + 1]!;
      if (onMagnet(x, z, 0.03)) {
        w.hide(i);
        continue;
      }
      magnetField(x, z, m.b);
      const b = Math.hypot(m.b[0]!, m.b[1]!);
      if (b < 1e-5) {
        // bez magnesu opiłki leżą bezładnie
        const a = i * 2.399;
        w.set(i, x - 0.05 * Math.cos(a), 0.02, z - 0.05 * Math.sin(a), x + 0.05 * Math.cos(a), 0.02, z + 0.05 * Math.sin(a), 0.3 * s.filings);
        continue;
      }
      const h = 0.07 / b;
      const k = Math.min(1, 0.22 + 1.1 * Math.pow(b, 0.38));
      w.set(i, x - m.b[0]! * h, 0.02, z - m.b[1]! * h, x + m.b[0]! * h, 0.02, z + m.b[1]! * h, k * s.filings);
    }
    return true;
  };

  const nColor = EM.B;
  return (
    <>
      <Driver step={step} />

      <Part id="magnes" anchor={[0, MH + 0.5, 0]} />
      <group ref={magnetGroup}>
        <group ref={leftPiece} position={[-ML / 4, 0, 0]}>
          <Part id="biegun-s" position={[-ML / 8, 0, 0]} anchor={[-0.05, MH / 2 + 0.12, 0]}>
            <Look id="biegun-s">
              <mesh>
                <boxGeometry args={[ML / 4, MH, MW]} />
                <PartMaterial color={S_GREY} roughness={0.45} metalness={0.25} />
              </mesh>
            </Look>
          </Part>
          <Part id={isCut ? "biegun-n" : "biegun-s"} position={[ML / 8, 0, 0]}>
            <Look id={isCut ? "biegun-n" : "biegun-s"}>
              <mesh>
                <boxGeometry args={[ML / 4, MH, MW]} />
                <PartMaterial color={isCut ? nColor : S_GREY} roughness={0.45} metalness={0.25} />
              </mesh>
            </Look>
          </Part>
          {isCut ? (
            <>
              <Glyph text="S" size={0.3} position={[-ML / 8, MH / 2 + 0.03, 0]} onTop />
              <Glyph text="N" size={0.3} position={[ML / 8, MH / 2 + 0.03, 0]} onTop />
            </>
          ) : (
            <Glyph text="S" size={0.36} position={[0, MH / 2 + 0.03, 0]} onTop />
          )}
        </group>
        <group ref={rightPiece} position={[ML / 4, 0, 0]}>
          <Part id={isCut ? "biegun-s" : "biegun-n"} position={[-ML / 8, 0, 0]}>
            <Look id={isCut ? "biegun-s" : "biegun-n"}>
              <mesh>
                <boxGeometry args={[ML / 4, MH, MW]} />
                <PartMaterial color={isCut ? S_GREY : nColor} roughness={0.45} metalness={0.25} />
              </mesh>
            </Look>
          </Part>
          <Part id="biegun-n" position={[ML / 8, 0, 0]} anchor={[0.05, MH / 2 + 0.12, 0]}>
            <Look id="biegun-n">
              <mesh>
                <boxGeometry args={[ML / 4, MH, MW]} />
                <PartMaterial color={nColor} roughness={0.45} metalness={0.25} />
              </mesh>
            </Look>
          </Part>
          {isCut ? (
            <>
              <Glyph text="S" size={0.3} position={[-ML / 8, MH / 2 + 0.03, 0]} onTop />
              <Glyph text="N" size={0.3} position={[ML / 8, MH / 2 + 0.03, 0]} onTop />
            </>
          ) : (
            <Glyph text="N" size={0.36} position={[0, MH / 2 + 0.03, 0]} onTop />
          )}
        </group>
      </group>

      <group ref={compassGroup}>
        <Part id="kompas" anchor={[0, 0.34, 0]}>
          <Look id="kompas" dimFor={["igly"]}>
            <mesh position={[0, 0.045, 0]}>
              <cylinderGeometry args={[0.46, 0.46, 0.09, 48]} />
              <PartMaterial color="#1c1b33" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.092, 0]} rotation-x={-Math.PI / 2} raycast={noRaycast}>
              <circleGeometry args={[0.43, 48]} />
              <meshBasicMaterial map={dial} transparent toneMapped={false} />
            </mesh>
            <mesh position={[0, 0.09, 0]} rotation-x={Math.PI / 2}>
              <torusGeometry args={[0.46, 0.032, 12, 56]} />
              <PartMaterial color={EM.metal} metalness={0.7} roughness={0.3} />
            </mesh>
            <group ref={bigNeedle} position={[0, 0.17, 0]}>
              <mesh geometry={bigGeo}>
                <PartMaterial color={NEEDLE_N} baseGlow={0.55} clearcoat={0} roughness={0.7} />
              </mesh>
              <mesh geometry={bigGeo} rotation-y={Math.PI}>
                <PartMaterial color={NEEDLE_S} clearcoat={0} roughness={0.7} />
              </mesh>
              <mesh>
                <sphereGeometry args={[0.04, 16, 12]} />
                <PartMaterial color={EM.metal} metalness={0.7} roughness={0.3} />
              </mesh>
            </group>
          </Look>
          {/* niewidoczny uchwyt do przeciągania – większy od kompasu, wygodny dla palca */}
          <mesh position={[0, 0.14, 0]} {...drag}>
            <cylinderGeometry args={[0.58, 0.58, 0.3, 24]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </Part>
      </group>

      <Part id="igly" anchor={[-(2.5 * CELL), NEEDLE_Y + 0.12, 2.5 * CELL]}>
        <Look id="igly" dimFor={["kompas"]}>
          <instancedMesh ref={north} args={[needleGeo, undefined, N_GRID]} frustumCulled={false}>
            <PartMaterial color={NEEDLE_N} baseGlow={0.55} clearcoat={0} roughness={0.7} />
          </instancedMesh>
          <instancedMesh ref={south} args={[needleGeo, undefined, N_GRID]} frustumCulled={false}>
            <PartMaterial color={NEEDLE_S} clearcoat={0} roughness={0.7} />
          </instancedMesh>
          <instancedMesh ref={posts} args={[undefined, undefined, N_GRID]} frustumCulled={false} raycast={noRaycast}>
            <cylinderGeometry args={[0.018, 0.03, NEEDLE_Y, 8]} />
            <PartMaterial color="#6f7392" metalness={0.5} roughness={0.5} />
          </instancedMesh>
        </Look>
      </Part>

      <Part id="linie" anchor={[2.35, 0.12, 2.2]} />
      <primitive object={seg.object} />
      <ArrowField count={LINES} color={EM.B} width={0.022} head={0.14} anchor="center" update={updateHeads} />

      <SegmentField count={N_FILINGS} color="#c5c8dc" width={0.011} sides={4} update={updateFilings} />
    </>
  );
}

export default function PoleMagnesuScene() {
  return (
    <SceneCanvas
      camera={[0, 7.8, 6.4]}
      target={[0, 0, 0.5]}
      fov={40}
      minDistance={3}
      maxDistance={16}
      autoRotate={0.12}
      swing={0.3}
      focusDistance={6.5}
      maxPolarAngle={1.25}
    >
      <Settled>
        <Model />
      </Settled>
      <TableFloor radius={4.4} y={0} cell={1} north />
    </SceneCanvas>
  );
}
