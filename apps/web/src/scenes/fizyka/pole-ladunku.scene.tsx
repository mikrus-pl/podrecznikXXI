/**
 * Pole elektryczne: mapa pchnięć. Ładunek zmienia przestrzeń wokół siebie; mały ładunek próbny to ujawnia.
 * Elementy (id → YAML `parts`): zrodlo, drugi, probnik, sila, pole, linie.
 * Wartości z `controls`/`state`:
 *   zrodlo     — znak ładunku źródłowego: "plus" | "minus" (domyślnie plus)
 *   drugi      — drugi ładunek: "brak" | "plus" | "minus" (domyślnie brak); gdy jest, ładunki stoją w x = ∓1,86
 *   probnik    — przeciągany ładunek próbny (dodatni) ze strzałką siły (domyślnie true)
 *   pole       — mapa pola: strzałki w płaszczyźnie stołu (domyślnie false)
 *   probniki   — małe ładunki próbne u nasady strzałek mapy (klucz z kroku przewodnika; domyślnie false)
 *   linie      — linie pola (domyślnie false)
 *   przestrzen — strzałki także nad stołem, w 3D (domyślnie false)
 *
 * Fizyka: ładunki punktowe o jednakowej wartości, E = Σ qᵢ·(r − rᵢ)/|r − rᵢ|³ (prawo Coulomba + dodawanie pól).
 * Jednostki umowne: odległość w kratkach stołu, siła = 1 w odległości 1 kratki od pojedynczego ładunku.
 * Długości strzałek są „ściśnięte” (∝ E^0,4…0,5), bo prawdziwe natężenie zmienia się na stole kilkanaście razy —
 * liczby w odczycie przy próbniku są dokładne (2× dalej → 4× słabiej).
 */
import { useEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { Object3D, Quaternion, Vector3, type Group, type InstancedMesh, type Mesh } from "three";
import { Part, PartIdContext, SceneCanvas, damp, partLook, useScene, useSceneValue } from "../kit";
import { ArrowField, ChargeBall, EM, useDrag, useFatSegments, type ArrowWriter } from "./em";
import { Driver, TRACE, TableFloor, Tag, traceLine } from "./em-statyczne";
import { Settled, bool, fmt, noRaycast } from "./lab";

const R_MAP = 3.45; // promień mapy strzałek
const CELL = 0.62; // odstęp strzałek mapy
const SEP = CELL * 3; // drugi ładunek stoi w +SEP, źródłowy przesuwa się do −SEP
const CHARGE_R = 0.34;
const PROBE_R = 0.14;
const NEAR = 1; // najbliżej, jak próbnik podchodzi do środka ładunku
const R_PROBE = 3.4;
const L_MAX = 0.5; // najdłuższa strzałka mapy
const FLOOR_Y = -CHARGE_R - 0.02;

const LINES = 32;
const PTS = 110;
const DS = 0.08;
const R_LINE = 3.6;

/** Punkty mapy: kratka przesunięta o pół oczka (ładunek stoi w rogu oczka, nie na punkcie). */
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

/** Punkty nad stołem: kopuła z czterech „równoleżników” — uporządkowany jeż zamiast chmury strzałek. */
const SHELL = (() => {
  const pts: number[] = [];
  const r = 2.05;
  for (const [deg, n] of [
    [22, 12],
    [45, 9],
    [68, 5],
    [90, 1],
  ] as const) {
    const el = (deg * Math.PI) / 180;
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * (i + (deg === 45 ? 0.5 : 0.25))) / n;
      pts.push(r * Math.cos(el) * Math.cos(a), r * Math.sin(el), r * Math.cos(el) * Math.sin(a));
    }
  }
  return new Float32Array(pts);
})();
const N_SHELL = SHELL.length / 3;

interface Sim {
  /** ładunek źródłowy: położenie na osi x i ładunek (przy zmianie znaku przechodzi płynnie przez zero) */
  x1: number;
  q1: number;
  /** drugi ładunek (x = +SEP): ładunek i „obecność” 0–1 */
  q2: number;
  a2: number;
  map: number;
  dots: number;
  lines: number;
  space: number;
  probe: number;
  /** numer układu ładunków — linie pola przeliczamy tylko, gdy się zmienił */
  ver: number;
}

const tmp = new Vector3();

/** Możliwe miejsca etykiety próbnika: pod, nad, z prawej, z lewej (kierunki na ekranie i przesunięcia CSS). */
const TAG_DIRS = [0, -1, 0, 1, 1, 0, -1, 0];
const TAG_CSS = ["translate(0px, 36px)", "translate(0px, -36px)", "translate(74px, 0px)", "translate(-74px, 0px)"];

/** Pole elektryczne w punkcie (x, y, z): suma pól obu ładunków. */
function fieldAt(s: Sim, x: number, y: number, z: number, out: Vector3) {
  let dx = x - s.x1;
  let r2 = dx * dx + y * y + z * z + 1e-6;
  let k = s.q1 / (r2 * Math.sqrt(r2));
  let ex = dx * k;
  let ey = y * k;
  let ez = z * k;
  if (s.a2 > 1e-3) {
    dx = x - SEP;
    r2 = dx * dx + y * y + z * z + 1e-6;
    k = (s.q2 * s.a2) / (r2 * Math.sqrt(r2));
    ex += dx * k;
    ey += y * k;
    ez += z * k;
  }
  return out.set(ex, ey, ez);
}

/** Czy punkt leży tuż przy którymś ładunku (tam strzałek nie rysujemy). */
function nearCharge(s: Sim, x: number, y: number, z: number, d: number) {
  const a = x - s.x1;
  if (a * a + y * y + z * z < d * d) return true;
  if (s.a2 > 0.3) {
    const b = x - SEP;
    if (b * b + y * y + z * z < d * d) return true;
  }
  return false;
}

/** Kula ładunku, która świeci po wybraniu, ale NIE przygasa, gdy wybrano coś innego — pole bez ładunku nic nie znaczy. */
function Charge({ id, sign, radius, glow }: { id: string; sign: number; radius: number; glow?: number }) {
  const scene = useScene();
  const dimmed = partLook(scene, id).dimmed;
  return (
    <PartIdContext.Provider value={dimmed ? null : id}>
      <ChargeBall sign={sign} radius={radius} glow={glow} />
    </PartIdContext.Provider>
  );
}

function Model() {
  const scene = useScene();
  const srcSign = useSceneValue<unknown>("zrodlo", "plus") === "minus" ? -1 : 1;
  const second = String(useSceneValue<unknown>("drugi", "brak"));
  const secSign = second === "plus" ? 1 : second === "minus" ? -1 : 0;
  const showProbe = bool(useSceneValue<unknown>("probnik", true));
  const showMap = bool(useSceneValue<unknown>("pole", false));
  const showDots = bool(useSceneValue<unknown>("probniki", false));
  const showLines = bool(useSceneValue<unknown>("linie", false));
  const showSpace = bool(useSceneValue<unknown>("przestrzen", false));

  // kliknięcie elementu na liście „Odkrywaj” pokazuje go, jeśli był wyłączony
  const active = scene.active;
  const setValue = scene.setValue;
  useEffect(() => {
    if (active === "drugi" && secSign === 0) setValue("drugi", "minus");
    if (active === "pole" && !showMap) setValue("pole", true);
    if (active === "linie" && !showLines) setValue("linie", true);
    if ((active === "probnik" || active === "sila") && !showProbe) setValue("probnik", true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const lastSec = useRef(-1);
  if (secSign !== 0) lastSec.current = secSign;

  const sim = useRef<Sim>({
    x1: secSign !== 0 ? -SEP : 0,
    q1: srcSign,
    q2: secSign || -1,
    a2: secSign !== 0 ? 1 : 0,
    map: showMap ? 1 : 0,
    dots: showDots ? 1 : 0,
    lines: showLines ? 1 : 0,
    space: showSpace ? 1 : 0,
    probe: showProbe ? 1 : 0,
    ver: 1,
  });
  const probe = useRef(new Vector3(1.6, 0, 1.2));

  const srcGroup = useRef<Group>(null);
  const secGroup = useRef<Group>(null);
  const probeGroup = useRef<Group>(null);
  const forceGroup = useRef<Group>(null);
  const forceHit = useRef<Mesh>(null);
  const forceTip = useRef<Group>(null);
  const dots = useRef<InstancedMesh>(null);
  const tag = useRef<HTMLDivElement>(null);
  const tagDist = useRef<HTMLDivElement>(null);
  const tagForce = useRef<HTMLDivElement>(null);
  const tagSide = useRef(0);
  const camera = useThree((st) => st.camera);
  const aspect = useThree((st) => st.size.width / Math.max(1, st.size.height));

  const tools = useMemo(() => ({ o: new Object3D(), q: new Quaternion(), up: new Vector3(0, 1, 0), d: new Vector3(), a: new Vector3(), b: new Vector3() }), []);

  // linie pola: punkty każdej linii (x, z), liczba punktów i zwrot (1 = zgodnie z polem od startu)
  const lines = useMemo(() => ({ pts: new Float32Array(LINES * PTS * 2), cnt: new Int16Array(LINES), dir: new Int8Array(LINES), ver: 0, startSign: 1 }), []);
  const seg = useFatSegments(LINES * (PTS - 1), { color: EM.E, width: 2, opacity: 0.6 });

  const dimPole = partLook(scene, "pole").dimmed ? 0.45 : 1;
  const dimLinie = partLook(scene, "linie").dimmed ? 0.4 : 1;
  const dimSila = partLook(scene, "sila").dimmed && !partLook(scene, "probnik").active ? 0.45 : 1;

  /** Trzyma próbnik na stole i z dala od ładunków. */
  const constrain = (p: Vector3) => {
    const s = sim.current;
    p.y = 0;
    const r = Math.hypot(p.x, p.z);
    if (r > R_PROBE) p.multiplyScalar(R_PROBE / r);
    for (let k = 0; k < 2; k++) {
      if (k === 1 && s.a2 < 0.3) break;
      const cx = k === 0 ? s.x1 : SEP;
      let dx = p.x - cx;
      let dz = p.z;
      let d = Math.hypot(dx, dz);
      if (d >= NEAR) continue;
      if (d < 1e-4) {
        dx = 0;
        dz = 1;
        d = 1;
      }
      p.x = cx + (dx / d) * NEAR;
      p.z = (dz / d) * NEAR;
    }
  };

  const drag = useDrag({
    normal: [0, 1, 0],
    point: [0, 0, 0],
    onDrag: (p) => {
      probe.current.copy(p);
      constrain(probe.current);
    },
  });

  const traceAll = () => {
    const s = sim.current;
    const two = s.a2 > 0.5;
    const hasPlus = s.q1 > 0.05 || (two && s.q2 > 0.05);
    const field = (x: number, z: number, out: number[]) => {
      fieldAt(s, x, 0, z, tmp);
      out[0] = tmp.x;
      out[1] = tmp.z;
    };
    const stop = (x: number, z: number) => {
      if (x * x + z * z > R_LINE * R_LINE) return 1;
      // linia kończy się na ładunku o znaku przeciwnym do tego, z którego wyszła
      const lim = (CHARGE_R + 0.05) ** 2;
      if (s.q1 * lines.startSign < 0 && (x - s.x1) ** 2 + z * z < lim) return 2;
      if (two && s.q2 * lines.startSign < 0 && (x - SEP) ** 2 + z * z < lim) return 2;
      return 0;
    };
    let l = 0;
    for (let k = 0; k < 2; k++) {
      if (k === 1 && !two) break;
      const q = k === 0 ? s.q1 : s.q2;
      if (Math.abs(q) < 0.05) continue;
      const cx = k === 0 ? s.x1 : SEP;
      const n = two ? 12 : 16;
      const dir = q > 0 ? 1 : -1;
      lines.startSign = dir;
      for (let j = 0; j < n && l < LINES; j++) {
        const a = (2 * Math.PI * (j + 0.5)) / n;
        traceLine(field, cx + 0.42 * Math.cos(a), 0.42 * Math.sin(a), dir, lines.pts, l * PTS * 2, PTS, DS, stop);
        // linie „od minusa pod prąd”, które trafiły w plus, narysowaliśmy już od strony plusa
        if (dir === -1 && hasPlus && TRACE.end === 2) continue;
        lines.cnt[l] = TRACE.n;
        lines.dir[l] = dir;
        l++;
      }
    }
    for (; l < LINES; l++) lines.cnt[l] = 0;
    // odcinki do narysowania; nieużywane parkujemy daleko poza kadrem
    const arr = seg.array;
    for (let i = 0; i < LINES; i++) {
      const n = lines.cnt[i]!;
      const base = i * PTS * 2;
      for (let j = 0; j < PTS - 1; j++) {
        const o = (i * (PTS - 1) + j) * 6;
        if (j < n - 1) {
          arr[o] = lines.pts[base + j * 2]!;
          arr[o + 1] = 0;
          arr[o + 2] = lines.pts[base + j * 2 + 1]!;
          arr[o + 3] = lines.pts[base + j * 2 + 2]!;
          arr[o + 4] = 0;
          arr[o + 5] = lines.pts[base + j * 2 + 3]!;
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

  /**
   * Etykieta staje pod, nad albo obok próbnika — tam, gdzie nie zasłoni strzałki siły ani pobliskiego ładunku.
   * Liczymy w układzie ekranu (x w prawo, y w górę), bo kamerę można obracać.
   */
  const placeTag = (m: number) => {
    const s = sim.current;
    const p = probe.current;
    const { a, b } = tools;
    a.copy(p).project(camera);
    const px = a.x;
    const py = a.y;
    b.copy(tmp).multiplyScalar(0.6 / m).add(p).project(camera);
    let ax = (b.x - px) * aspect;
    let ay = b.y - py;
    const al = Math.hypot(ax, ay) || 1;
    ax /= al;
    ay /= al;
    let best = tagSide.current;
    let bestScore = Infinity;
    for (let c = 0; c < 4; c++) {
      const cx = TAG_DIRS[c * 2]!;
      const cy = TAG_DIRS[c * 2 + 1]!;
      let score = cx * ax + cy * ay; // najlepiej po stronie przeciwnej do strzałki
      for (let k = 0; k < 2; k++) {
        if (k === 1 && s.a2 < 0.3) break;
        const qx = k === 0 ? s.x1 : SEP;
        if (Math.hypot(p.x - qx, p.z) > 1.9) continue;
        b.set(qx, 0, 0).project(camera);
        const dx = (b.x - px) * aspect;
        const dy = b.y - py;
        const dl = Math.hypot(dx, dy) || 1;
        if ((cx * dx + cy * dy) / dl > 0.35) score += 2; // nie zasłaniaj ładunku
      }
      if ((cx > 0 && px > 0.5) || (cx < 0 && px < -0.5) || (cy > 0 && py > 0.6) || (cy < 0 && py < -0.6)) score += 2; // nie wychodź z kadru
      if (c === tagSide.current) score -= 0.3; // bez przeskakiwania przy drobnych ruchach
      if (score < bestScore) {
        bestScore = score;
        best = c;
      }
    }
    tagSide.current = best;
    const tr = TAG_CSS[best]!;
    if (tag.current && tag.current.style.transform !== tr) tag.current.style.transform = tr;
  };

  const step = (dt: number) => {
    const s = sim.current;
    const instant = scene.motion === 0;
    const go = (cur: number, target: number, lambda = 6) => (instant || Math.abs(cur - target) < 1e-4 ? target : damp(cur, target, dt, lambda));
    const before = s.x1 + 10 * s.q1 + 100 * s.q2 + 1000 * s.a2;
    s.x1 = go(s.x1, secSign !== 0 ? -SEP : 0, 5);
    s.q1 = go(s.q1, srcSign, 5);
    if (secSign !== 0) s.q2 = s.a2 < 0.02 ? secSign : go(s.q2, secSign, 5);
    s.a2 = go(s.a2, secSign !== 0 ? 1 : 0, 5);
    if (before !== s.x1 + 10 * s.q1 + 100 * s.q2 + 1000 * s.a2) s.ver++;
    s.map = go(s.map, showMap ? 1 : 0, 7);
    s.dots = go(s.dots, showDots && showMap ? 1 : 0, 7);
    s.lines = go(s.lines, showLines ? 1 : 0, 7);
    s.space = go(s.space, showSpace ? 1 : 0, 5);
    s.probe = go(s.probe, showProbe ? 1 : 0, 9);

    if (srcGroup.current) srcGroup.current.position.x = s.x1;
    if (secGroup.current) {
      secGroup.current.visible = s.a2 > 0.01;
      secGroup.current.scale.setScalar(Math.max(0.001, s.a2));
    }

    // ładunek próbny i strzałka siły
    const p = probe.current;
    constrain(p);
    if (probeGroup.current) {
      probeGroup.current.visible = s.probe > 0.01;
      probeGroup.current.position.copy(p);
      probeGroup.current.scale.setScalar(Math.max(0.001, s.probe));
    }
    fieldAt(s, p.x, 0, p.z, tmp);
    const m = tmp.length();
    if (forceGroup.current) {
      forceGroup.current.position.copy(p);
      if (m > 1e-6) forceGroup.current.quaternion.setFromUnitVectors(tools.up, tools.d.copy(tmp).multiplyScalar(1 / m));
      if (forceHit.current) {
        const len = forceLength(m);
        const on = s.probe > 0.5 ? 1 : 0.0001; // schowany próbnik nie może łapać kliknięć
        forceHit.current.scale.set(on, len, on);
        forceHit.current.position.y = PROBE_R + len / 2;
        if (forceTip.current) forceTip.current.position.y = PROBE_R + len + 0.22;
      }
    }
    // etykieta: liczby + strona przeciwna do strzałki na ekranie (żeby jej nie zasłaniać)
    const elDist = tagDist.current;
    const elForce = tagForce.current;
    if (elDist && elForce) {
      const dist = Math.hypot(p.x - s.x1, p.z);
      const t1 = s.a2 > 0.5 ? "" : `odległość ${fmt(dist, 1)}`;
      const t2 = `siła ${fmt(m, 2)}`;
      if (elDist.textContent !== t1) elDist.textContent = t1;
      if (elForce.textContent !== t2) elForce.textContent = t2;
    }
    if (tag.current && m > 1e-6) placeTag(m);

    // małe ładunki próbne u nasady strzałek mapy
    const mesh = dots.current;
    if (mesh) {
      mesh.visible = s.dots > 0.01;
      if (mesh.visible) {
        const o = tools.o;
        for (let i = 0; i < N_GRID; i++) {
          const x = GRID[i * 2]!;
          const z = GRID[i * 2 + 1]!;
          if (nearCharge(s, x, 0, z, 0.6)) {
            o.scale.setScalar(0);
          } else {
            fieldAt(s, x, 0, z, tmp);
            const e = tmp.length();
            const len = mapLength(e);
            if (e > 1e-9) o.position.set(x - (tmp.x / e) * (len / 2), 0, z - (tmp.z / e) * (len / 2));
            else o.position.set(x, 0, z);
            o.scale.setScalar(s.dots);
          }
          o.updateMatrix();
          mesh.setMatrixAt(i, o.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
      }
    }

    // linie pola — przeliczamy tylko po zmianie układu ładunków
    seg.object.visible = s.lines > 0.01;
    if (seg.object.visible) {
      seg.object.material.opacity = 0.6 * s.lines * dimLinie;
      if (lines.ver !== s.ver) {
        lines.ver = s.ver;
        traceAll();
      }
    }
  };

  const updateMap = (w: ArrowWriter) => {
    const s = sim.current;
    const vis = s.map * dimPole * (1 - 0.35 * s.space);
    for (let i = 0; i < N_GRID; i++) {
      const x = GRID[i * 2]!;
      const z = GRID[i * 2 + 1]!;
      if (vis < 0.01 || nearCharge(s, x, 0, z, 0.6)) {
        w.hide(i);
        continue;
      }
      fieldAt(s, x, 0, z, tmp);
      const e = tmp.length();
      w.set(i, x, 0, z, tmp.x, 0, tmp.z, mapLength(e) * (0.5 + 0.5 * s.map), mapBrightness(e) * vis);
    }
  };

  const updateSpace = (w: ArrowWriter) => {
    const s = sim.current;
    const vis = s.space * dimPole;
    for (let i = 0; i < N_SHELL; i++) {
      const x = SHELL[i * 3]!;
      const y = SHELL[i * 3 + 1]!;
      const z = SHELL[i * 3 + 2]!;
      if (vis < 0.01 || nearCharge(s, x, y, z, 0.7)) {
        w.hide(i);
        continue;
      }
      fieldAt(s, x, y, z, tmp);
      const e = tmp.length();
      w.set(i, x, y, z, tmp.x, tmp.y, tmp.z, 1.25 * mapLength(e) * (0.5 + 0.5 * s.space), vis);
    }
  };

  const updateForce = (w: ArrowWriter) => {
    const s = sim.current;
    const p = probe.current;
    fieldAt(s, p.x, 0, p.z, tmp);
    const m = tmp.length();
    if (s.probe < 0.5 || m < 1e-6) {
      w.hide(0);
      return;
    }
    const k = (PROBE_R * 0.9) / m;
    w.set(0, p.x + tmp.x * k, 0, p.z + tmp.z * k, tmp.x, 0, tmp.z, forceLength(m), dimSila);
  };

  const updateHeads = (w: ArrowWriter) => {
    const s = sim.current;
    const vis = s.lines * dimLinie;
    for (let i = 0; i < LINES; i++) {
      const n = lines.cnt[i]!;
      if (vis < 0.01 || n < 8 || lines.ver !== s.ver) {
        w.hide(i);
        continue;
      }
      const j = Math.min(n - 2, Math.max(3, Math.floor(n * 0.5)));
      const base = i * PTS * 2;
      const d = lines.dir[i]!;
      const dx = (lines.pts[base + (j + 1) * 2]! - lines.pts[base + (j - 1) * 2]!) * d;
      const dz = (lines.pts[base + (j + 1) * 2 + 1]! - lines.pts[base + (j - 1) * 2 + 1]!) * d;
      w.set(i, lines.pts[base + j * 2]!, 0, lines.pts[base + j * 2 + 1]!, dx, 0, dz, 0.24, 0.85 * vis);
    }
  };

  const secColorSign = secSign !== 0 ? secSign : lastSec.current;

  return (
    <>
      <Driver step={step} />

      <group ref={srcGroup}>
        <Part id="zrodlo" anchor={[0, CHARGE_R + 0.12, 0]}>
          <Charge id="zrodlo" sign={srcSign} radius={CHARGE_R} />
        </Part>
      </group>

      <group ref={secGroup} position={[SEP, 0, 0]}>
        <Part id="drugi" anchor={[0, CHARGE_R + 0.12, 0]}>
          <Charge id="drugi" sign={secColorSign} radius={CHARGE_R} />
        </Part>
      </group>

      <group ref={probeGroup}>
        <Part id="probnik">
          <Charge id="probnik" sign={1} radius={PROBE_R} glow={0.45} />
          {/* większy, niewidoczny uchwyt — łatwiej złapać palcem */}
          <mesh {...drag}>
            <sphereGeometry args={[0.36, 20, 14]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </Part>
        {showProbe && (
          <Tag ref={tag} color={EM.E}>
            <div ref={tagDist} style={{ opacity: 0.75 }} />
            <div ref={tagForce} style={{ fontWeight: 700, fontSize: 12.5 }} />
          </Tag>
        )}
      </group>

      {/* strzałka siły: rysuje ją ArrowField, a niewidoczny walec pozwala ją kliknąć */}
      <ArrowField count={1} color={EM.E} width={0.045} head={0.26} update={updateForce} />
      <group ref={forceGroup}>
        <Part id="sila">
          <mesh ref={forceHit}>
            <cylinderGeometry args={[0.13, 0.13, 1, 8]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </Part>
        {/* znaczniki: siły — tuż za grotem strzałki, próbnika — po przeciwnej stronie, żeby na siebie nie nachodziły */}
        <group ref={forceTip}>
          <Part id="sila" anchor={[0, 0, 0]} />
        </group>
        <Part id="probnik" anchor={[0, -0.34, 0]} />
      </group>

      <Part id="pole" anchor={[-2.6, 0.12, 0.3]} />
      <ArrowField count={N_GRID} color={EM.E} width={0.022} head={0.15} anchor="center" update={updateMap} />
      <ArrowField count={N_SHELL} color={EM.E} width={0.026} head={0.17} anchor="center" update={updateSpace} />
      <instancedMesh ref={dots} args={[undefined, undefined, N_GRID]} frustumCulled={false} raycast={noRaycast}>
        <sphereGeometry args={[0.06, 16, 12]} />
        <meshStandardMaterial color={EM.plus} emissive={EM.plus} emissiveIntensity={0.35} roughness={0.4} />
      </instancedMesh>

      <Part id="linie" anchor={[-1.25, 0.12, 2.6]} />
      <primitive object={seg.object} />
      <ArrowField count={LINES} color={EM.E} width={0.02} head={0.13} anchor="center" update={updateHeads} />
    </>
  );
}

/** Długość strzałki mapy: ściśnięta, żeby słabe pole przy brzegu stołu też było widać. */
function mapLength(e: number) {
  return Math.min(L_MAX, Math.max(0.14, L_MAX * Math.pow(e, 0.4)));
}
function mapBrightness(e: number) {
  return Math.min(1, Math.max(0.5, 1.05 * Math.pow(e, 0.4)));
}
/** Długość strzałki siły działającej na próbnik (∝ pierwiastek z siły + stały kawałek). */
function forceLength(m: number) {
  return Math.min(1.5, 0.12 + 0.46 * Math.sqrt(m));
}

export default function PoleLadunkuScene() {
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
      <TableFloor radius={4.4} y={FLOOR_Y} cell={1} />
    </SceneCanvas>
  );
}
