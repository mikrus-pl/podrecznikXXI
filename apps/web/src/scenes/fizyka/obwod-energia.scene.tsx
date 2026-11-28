/**
 * Najprostszy obwód – co krąży, a co dociera: bateria, dwa przewody, wyłącznik i żarówka.
 * Elementy (id → YAML `parts`): bateria, przewody, wylacznik, zarowka, elektrony, wyrozniony, pole-e, pole-b, energia.
 * Wartości z `controls`/`state`:
 *   wlacznik  – obwód zamknięty, domyślnie false
 *   zwolnij   – start obwodu w zwolnionym tempie (włączenie przy zamkniętym obwodzie powtarza start), domyślnie false
 *   elektrony – pokaż elektrony w przewodach, domyślnie false
 *   pole      – pokaż pole elektryczne (żółte) i magnetyczne (fioletowe) wokół przewodów, domyślnie false
 *   energia   – pokaż przepływ energii (limonkowe strzałki), domyślnie false
 *
 * W obwodzie poruszają się trzy różne rzeczy:
 *   1) elektrony – powoli, w kółko: od bieguna „−” przez żarówkę do „+” (w baterii od „+” do „−”);
 *   2) „wiadomość o włączeniu” – czoło pola biegnące od wyłącznika wzdłuż przewodów w obie strony;
 *   3) energia – przez pole wokół przewodów, od baterii do żarówki, wzdłuż OBU przewodów.
 *
 * Kierunki (x w prawo, y w górę, z do widza). Biegun „+” jest z tyłu, więc tylny przewód (z < 0) ma wyższy potencjał:
 *   E między przewodami: od tylnego (+) do przedniego (−), czyli +z;
 *   prąd umowny: tylnym przewodem w +x, przednim w −x; z reguły prawej dłoni B między przewodami = −y (od obu);
 *   przepływ energii S ∝ E × B = (+z) × (−y) = +x – od baterii (lewa strona) do żarówki (prawa). Zgadza się.
 * Uproszczenia: pola rysujemy tylko przy zamkniętym obwodzie; prędkości są umowne (elektrony 40× wolniej niż iskierki
 * energii – naprawdę ok. 10¹² razy); czoło startu trwa 0,25 s (naprawdę miliardowe części sekundy).
 */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, CatmullRomCurve3, Object3D, TubeGeometry, Vector3, type Group, type InstancedMesh, type Mesh, type MeshStandardMaterial, type SpriteMaterial } from "three";
import { Part, PartMaterial, SceneCanvas, seeded, useScene, useSceneClock, useSceneValue } from "../kit";
import { ArrowField, EM, Glyph } from "./em";
import { GlowFloor, Readout, Settled, bool, noRaycast, usePuffTexture } from "./lab";

type P3 = [number, number, number];

const H = 0.36; // wysokość przewodów nad stołem
const X0 = -3; // bateria
const X1 = 3; // żarówka
const ZF = 1.2; // przedni przewód (połączony z „−”)
const ZB = -1.2; // tylny przewód (połączony z „+”)
const BAT = 0.7; // połowa długości baterii
const FIL_Y = 1.02; // wysokość żarnika
const POST_Z = 0.24;
const GAP_A = -1.35; // wyłącznik: oś dźwigni
const GAP_B = -0.65; // wyłącznik: drugi styk
const OPEN = 0.6; // kąt otwartej dźwigni [rad]

const NE = 72; // elektrony na całej pętli
const V_E = 0.07; // prędkość elektronów [jedn./s]
const V_S = 2.8; // prędkość iskierek energii [jedn./s] – 40× szybciej
const FRONT_FAST = 0.25; // czas, w którym czoło startu obiega obwód [s]
const FRONT_SLOW = 2.2; // to samo w zwolnionym tempie
const NS = 54; // iskierki energii
const NP = 12; // pakieciki światła z żarówki
const WARM = "#ffdf9e";

// Pętla w kolejności ruchu ELEKTRONÓW: w baterii od „+” do „−”, przednim przewodem do żarówki, tylnym z powrotem.
const CORNERS: { p: P3; r: number }[] = [
  { p: [X0, H, -BAT], r: 0 },
  { p: [X0, H, BAT], r: 0 },
  { p: [X0, H, ZF], r: 0.4 },
  { p: [X1, H, ZF], r: 0.4 },
  { p: [X1, H, POST_Z], r: 0.1 },
  { p: [X1, FIL_Y, POST_Z], r: 0.08 },
  { p: [X1, FIL_Y, -POST_Z], r: 0.08 },
  { p: [X1, H, -POST_Z], r: 0.1 },
  { p: [X1, H, ZB], r: 0.4 },
  { p: [X0, H, ZB], r: 0.4 },
  { p: [X0, H, -BAT], r: 0 },
];

function buildLoop() {
  const pts: Vector3[] = [];
  const push = (v: Vector3) => {
    const last = pts[pts.length - 1];
    if (!last || last.distanceToSquared(v) > 1e-10) pts.push(v.clone());
  };
  for (let i = 0; i < CORNERS.length; i++) {
    const c = CORNERS[i]!;
    const p = new Vector3(...c.p);
    if (i === 0 || i === CORNERS.length - 1 || c.r === 0) {
      push(p);
      continue;
    }
    const din = p.clone().sub(new Vector3(...CORNERS[i - 1]!.p)).normalize();
    const dout = new Vector3(...CORNERS[i + 1]!.p).sub(p).normalize();
    const a = p.clone().addScaledVector(din, -c.r);
    const b = p.clone().addScaledVector(dout, c.r);
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      push(
        a
          .clone()
          .multiplyScalar((1 - t) * (1 - t))
          .addScaledVector(p, 2 * t * (1 - t))
          .addScaledVector(b, t * t),
      );
    }
  }
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1]! + pts[i]!.distanceTo(pts[i - 1]!));
  const total = cum[cum.length - 1]!;
  const M = 900;
  const table = new Float32Array((M + 1) * 3);
  const v = new Vector3();
  let j = 0;
  for (let m = 0; m <= M; m++) {
    const s = (m / M) * total;
    while (j < cum.length - 2 && cum[j + 1]! < s) j++;
    const t = (s - cum[j]!) / Math.max(1e-9, cum[j + 1]! - cum[j]!);
    v.lerpVectors(pts[j]!, pts[j + 1]!, t);
    table[m * 3] = v.x;
    table[m * 3 + 1] = v.y;
    table[m * 3 + 2] = v.z;
  }
  return { table, total, M };
}

const LOOP = buildLoop();

/** Punkt pętli w odległości `s` od bieguna „+” (liczone w stronę ruchu elektronów). */
function posAt(s: number, out: Vector3) {
  const { table, total, M } = LOOP;
  const f = ((((s % total) + total) % total) / total) * M;
  const i = Math.min(M - 1, Math.floor(f));
  const t = f - i;
  const a = i * 3;
  return out.set(
    table[a]! + (table[a + 3]! - table[a]!) * t,
    table[a + 1]! + (table[a + 4]! - table[a + 1]!) * t,
    table[a + 2]! + (table[a + 5]! - table[a + 2]!) * t,
  );
}

/** Odległość wzdłuż pętli do punktu najbliższego (x, y, z). */
function sOf(x: number, y: number, z: number) {
  const { table, total, M } = LOOP;
  let best = Infinity;
  let bi = 0;
  for (let m = 0; m <= M; m++) {
    const d = (table[m * 3]! - x) ** 2 + (table[m * 3 + 1]! - y) ** 2 + (table[m * 3 + 2]! - z) ** 2;
    if (d < best) {
      best = d;
      bi = m;
    }
  }
  return (bi / M) * total;
}

const S_MINUS = sOf(X0, H, BAT);
const S_GAP_A = sOf(GAP_A, H, ZF);
const S_GAP_B = sOf(GAP_B, H, ZF);
const S_SWITCH = (S_GAP_A + S_GAP_B) / 2;
const S_POST_F = sOf(X1, H, POST_Z);
const S_FIL_A = sOf(X1, FIL_Y, POST_Z);
const S_FIL_B = sOf(X1, FIL_Y, -POST_Z);
const S_POST_B = sOf(X1, H, -POST_Z);
const S_BULB = (S_FIL_A + S_FIL_B) / 2;
const D_BULB = S_BULB - S_SWITCH; // czoło startu dociera do żarówki krótszą drogą – przednim przewodem
const HI = Math.round((sOf(0.5, H, ZF) / LOOP.total) * NE) % NE; // wyróżniony elektron: przedni przewód, za wyłącznikiem

function tube(sa: number, sb: number, radius: number) {
  const pts: Vector3[] = [];
  const n = Math.max(2, Math.ceil((sb - sa) / 0.08));
  for (let i = 0; i <= n; i++) pts.push(posAt(sa + ((sb - sa) * i) / n, new Vector3()));
  return new TubeGeometry(new CatmullRomCurve3(pts, false, "centripetal"), n * 3, radius, 12, false);
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

// pierścienie pola magnetycznego: [x, z przewodu, zwrot prądu umownego wzdłuż x]
const RING_X = [-2.05, 0, 1.0, 2.0];
const RINGS: [number, number, number][] = [...RING_X.map((x) => [x, ZB, 1] as [number, number, number]), ...RING_X.map((x) => [x, ZF, -1] as [number, number, number])];
const RING_R = 0.33;
const E_COLS = [-2.5, -1.55, -0.5, 0.5, 1.5, 2.5];

function Battery() {
  return (
    <group position={[X0, H, 0]} rotation-x={Math.PI / 2}>
      {/* po obrocie oś walca (lokalne y) leży wzdłuż z sceny: lokalne +y = +z = biegun „−” */}
      <mesh>
        <cylinderGeometry args={[0.33, 0.33, 2 * BAT - 0.24, 48]} />
        <PartMaterial color="#3d4374" opacity={0.6} roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0, BAT - 0.06, 0]}>
        <cylinderGeometry args={[0.33, 0.33, 0.12, 48]} />
        <PartMaterial color={EM.minus} baseGlow={0.2} />
      </mesh>
      <mesh position={[0, -BAT + 0.06, 0]}>
        <cylinderGeometry args={[0.33, 0.33, 0.12, 48]} />
        <PartMaterial color={EM.plus} baseGlow={0.2} />
      </mesh>
      <mesh position={[0, -BAT - 0.05, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.1, 24]} />
        <PartMaterial color={EM.metal} metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Model() {
  const scene = useScene();
  const clock = useSceneClock();
  const closed = bool(useSceneValue<unknown>("wlacznik", false));
  const slow = bool(useSceneValue<unknown>("zwolnij", false));
  const sel = scene.active ?? scene.focus;
  const showElectrons = bool(useSceneValue<unknown>("elektrony", false)) || sel === "elektrony" || sel === "wyrozniony";
  const showField = bool(useSceneValue<unknown>("pole", false)) || sel === "pole-e" || sel === "pole-b";
  const showEnergy = bool(useSceneValue<unknown>("energia", false)) || sel === "energia";

  const st = useRef({ last: 0, startAt: -1e9, frontT: FRONT_FAST, d: 0, G: 0, glow: 0, flow: 0, lever: OPEN, sparkT: 0 });
  const prev = useRef({ closed: false, slow: false });
  useEffect(() => {
    const p = prev.current;
    // zamknięcie obwodu albo włączenie zwolnionego tempa przy zamkniętym obwodzie → start od nowa
    if (closed && (!p.closed || (slow && !p.slow))) {
      st.current.startAt = clock.current;
      st.current.frontT = slow ? FRONT_SLOW : FRONT_FAST;
      st.current.d = 0;
    }
    prev.current = { closed, slow };
  }, [closed, slow, clock]);

  const geo = useMemo(
    () => ({
      front1: tube(S_MINUS, S_GAP_A, 0.065),
      front2: tube(S_GAP_B, S_POST_F, 0.065),
      back: tube(S_POST_B, LOOP.total, 0.065),
      post1: tube(S_POST_F, S_FIL_A, 0.022),
      post2: tube(S_FIL_B, S_POST_B, 0.022),
      filament: new TubeGeometry(
        new CatmullRomCurve3(
          Array.from({ length: 73 }, (_, i) => {
            const t = i / 72;
            const a = t * Math.PI * 2 * 7;
            return new Vector3(X1 + 0.04 * Math.cos(a), FIL_Y + 0.04 * Math.sin(a), POST_Z - t * 2 * POST_Z);
          }),
        ),
        220,
        0.011,
        8,
        false,
      ),
    }),
    [],
  );
  useEffect(() => () => Object.values(geo).forEach((g) => g.dispose()), [geo]);

  const disp = useMemo(() => new Float32Array(NE), []);
  const lanes = useMemo(() => {
    const rnd = seeded(5);
    return Array.from({ length: NS }, (_, i) => {
      const kind = i % 3;
      let y: number;
      let z: number;
      if (kind === 2) {
        y = H - 0.05 + rnd() * 0.5;
        z = (rnd() * 2 - 1) * 0.75;
      } else {
        const a = (-20 + rnd() * 220) * (Math.PI / 180);
        const r = 0.26 + rnd() * 0.3;
        y = H + r * Math.sin(a);
        z = (kind === 0 ? ZF : ZB) + r * Math.cos(a);
      }
      return { y, z, phase: rnd() };
    });
  }, []);
  const rays = useMemo(() => {
    const rnd = seeded(23);
    return Array.from({ length: NP }, () => {
      const a = rnd() * Math.PI * 2;
      const e = -0.25 + rnd() * 1.2; // głównie na boki i w górę
      return { x: Math.cos(a) * Math.cos(e), y: Math.sin(e), z: Math.sin(a) * Math.cos(e), phase: rnd() };
    });
  }, []);

  const o = useMemo(() => new Object3D(), []);
  const v = useMemo(() => new Vector3(), []);
  const elMesh = useRef<InstancedMesh>(null);
  const rayMesh = useRef<InstancedMesh>(null);
  const lever = useRef<Group>(null);
  const hi = useRef<Group>(null);
  const hiRing = useRef<Mesh>(null);
  const frontA = useRef<Mesh>(null);
  const frontB = useRef<Mesh>(null);
  const filament = useRef<MeshStandardMaterial>(null);
  const halo = useRef<SpriteMaterial>(null);
  const fieldGroup = useRef<Group>(null);
  const puff = usePuffTexture();

  /** Położenie elektronu: w szczelinie wyłącznika elektrony siedzą w dźwigni i unoszą się razem z nią. */
  const electronPos = (s: number, out: Vector3) => {
    posAt(s, out);
    const t = ((s % LOOP.total) + LOOP.total) % LOOP.total;
    if (t > S_GAP_A && t < S_GAP_B) {
      const rel = out.x - GAP_A;
      const a = st.current.lever;
      out.set(GAP_A + rel * Math.cos(a), H + rel * Math.sin(a), ZF);
    }
    return out;
  };

  useFrame(({ camera }) => {
    const s = st.current;
    const now = clock.current;
    const dt = clamp(now - s.last, 0, 0.05);
    s.last = now;
    const still = scene.motion === 0;
    const k = (lambda: number) => (still ? 1 : 1 - Math.exp(-lambda * dt));
    const half = LOOP.total / 2;

    // ── czoło startu: biegnie od wyłącznika w obie strony
    s.d = !closed ? 0 : still ? half : Math.min(half, ((now - s.startAt) / s.frontT) * half);
    const lit = closed && s.d >= D_BULB;
    s.glow += ((lit ? 1 : 0) - s.glow) * k(8);
    s.flow += ((lit ? 1 : 0) - s.flow) * k(5);
    s.lever += ((closed ? 0 : OPEN) - s.lever) * k(16);
    if (lever.current) lever.current.rotation.z = s.lever;
    const running = closed && s.d > 0.01 && s.d < half;
    for (const [ref, sign] of [
      [frontA, 1],
      [frontB, -1],
    ] as const) {
      const m = ref.current;
      if (!m) continue;
      m.visible = running;
      if (running) m.position.copy(posAt(S_SWITCH + sign * s.d, v));
    }

    // ── elektrony: ruszają, gdy minie je czoło; potem wyrównują odstępy
    if (closed) s.G += V_E * dt;
    const els = elMesh.current;
    for (let i = 0; i < NE; i++) {
      const base = (i / NE) * LOOP.total;
      const cur = (((base + disp[i]!) % LOOP.total) + LOOP.total) % LOOP.total;
      let dsw = Math.abs(cur - S_SWITCH);
      dsw = Math.min(dsw, LOOP.total - dsw);
      if (closed && dsw <= s.d) disp[i]! += Math.max(0, V_E + 0.6 * (s.G - disp[i]!)) * dt;
      electronPos(base + disp[i]!, v);
      if (i === HI) {
        hi.current?.position.copy(v);
      } else if (els) {
        o.position.copy(v);
        o.scale.setScalar(showElectrons ? 1 : 0);
        o.updateMatrix();
        els.setMatrixAt(i, o.matrix);
      }
    }
    if (els) {
      o.scale.setScalar(0);
      o.updateMatrix();
      els.setMatrixAt(HI, o.matrix);
      els.instanceMatrix.needsUpdate = true;
    }
    if (hi.current) hi.current.visible = showElectrons;
    hiRing.current?.quaternion.copy(camera.quaternion);

    // ── żarówka
    if (filament.current) filament.current.emissiveIntensity = 0.05 + 3.2 * s.glow;
    if (halo.current) halo.current.opacity = 0.42 * s.glow;
    const rm = rayMesh.current;
    if (rm) {
      for (let i = 0; i < NP; i++) {
        const r = rays[i]!;
        const u = (r.phase + now * 0.55) % 1;
        const dist = 0.6 + u * 1.15;
        o.position.set(X1 + r.x * dist, FIL_Y + r.y * dist, r.z * dist);
        o.scale.setScalar(s.glow * Math.sin(Math.PI * u));
        o.updateMatrix();
        rm.setMatrixAt(i, o.matrix);
      }
      rm.instanceMatrix.needsUpdate = true;
    }

    if (fieldGroup.current) fieldGroup.current.visible = showField && s.flow > 0.05;
    s.sparkT += dt;
  });

  // 0,999 zamiast 1: PartMaterial przełącza przezroczystość (i odświeża shader) tylko we własnym useFrame; przy zmianie
  // z dokładnie 1 na < 1 przez props shader zostałby w trybie „nieprzezroczystym” i elektronów nie byłoby widać.
  const wireOpacity = showElectrons ? 0.24 : 0.999;

  /** Punkt toru iskierki energii: wychodzi z baterii na boki, biegnie przy przewodach, wpada w żarnik. */
  const sparkPoint = (lane: { y: number; z: number }, u: number, out: Vector3) => {
    const x = X0 + 0.3 + u * (X1 - X0 - 0.35);
    const wi = smooth(u / 0.16);
    const wo = smooth((1 - u) / 0.18);
    let y = H + 0.12 + (lane.y - (H + 0.12)) * wi;
    let z = clamp(lane.z * 0.45, -0.62, 0.62) * (1 - wi) + lane.z * wi;
    y = FIL_Y + (y - FIL_Y) * wo;
    z = lane.z * 0.1 * (1 - wo) + z * wo;
    return out.set(x, y, z);
  };
  const tmpA = useMemo(() => new Vector3(), []);
  const tmpB = useMemo(() => new Vector3(), []);

  return (
    <>
      <Part id="bateria" anchor={[X0, H + 0.5, 0]}>
        <Battery />
        <Glyph text="+" color={EM.plus} size={0.46} position={[X0 - 0.05, H + 0.62, -BAT + 0.08]} />
        <Glyph text="−" color={EM.minus} size={0.46} position={[X0 - 0.05, H + 0.62, BAT - 0.08]} />
      </Part>

      <Part id="przewody" anchor={[-0.4, H + 0.1, ZB]}>
        {[geo.front1, geo.front2, geo.back].map((g, i) => (
          <mesh key={i} geometry={g}>
            <PartMaterial color={EM.copper} opacity={wireOpacity} metalness={0.45} roughness={0.38} />
          </mesh>
        ))}
      </Part>

      <Part id="wylacznik" anchor={[(GAP_A + GAP_B) / 2, H + 0.42, ZF]}>
        {[GAP_A, GAP_B].map((x) => (
          <mesh key={x} position={[x, H, ZF]}>
            <sphereGeometry args={[0.1, 24, 16]} />
            <PartMaterial color={EM.metal} metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
        <group ref={lever} position={[GAP_A, H, ZF]} rotation-z={OPEN}>
          <mesh position={[(GAP_B - GAP_A) / 2, 0, 0]} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.065, 0.065, GAP_B - GAP_A, 16]} />
            <PartMaterial color={EM.copper} opacity={wireOpacity} metalness={0.45} roughness={0.38} />
          </mesh>
          <mesh position={[GAP_B - GAP_A - 0.12, 0.13, 0]}>
            <sphereGeometry args={[0.085, 20, 16]} />
            <PartMaterial color="#2c3157" roughness={0.5} />
          </mesh>
        </group>
        {/* większy, niewidoczny uchwyt – żeby łatwo było kliknąć wyłącznik */}
        <mesh position={[(GAP_A + GAP_B) / 2, H + 0.15, ZF]}>
          <boxGeometry args={[0.9, 0.5, 0.3]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </Part>

      <Part id="zarowka" anchor={[X1, FIL_Y + 0.58, 0]}>
        <mesh position={[X1, FIL_Y, 0]}>
          <sphereGeometry args={[0.52, 48, 32]} />
          <PartMaterial color="#e6ecff" glass opacity={0.16} />
        </mesh>
        <mesh position={[X1, H + 0.14, 0]}>
          <cylinderGeometry args={[0.3, 0.34, 0.3, 32, 1, true]} />
          <PartMaterial color={EM.metal} metalness={0.6} roughness={0.35} opacity={0.5} />
        </mesh>
        {[geo.post1, geo.post2].map((g, i) => (
          <mesh key={i} geometry={g}>
            <PartMaterial color={EM.metal} metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
        <mesh geometry={geo.filament}>
          <meshStandardMaterial ref={filament} color="#8f93b5" emissive={WARM} emissiveIntensity={0.05} toneMapped={false} />
        </mesh>
        <sprite position={[X1, FIL_Y, 0]} scale={[2.6, 2.6, 1]} raycast={noRaycast}>
          <spriteMaterial ref={halo} map={puff} color={WARM} transparent opacity={0} depthWrite={false} blending={AdditiveBlending} toneMapped={false} />
        </sprite>
        <instancedMesh ref={rayMesh} args={[undefined, undefined, NP]} frustumCulled={false} raycast={noRaycast}>
          <sphereGeometry args={[0.035, 12, 8]} />
          <meshBasicMaterial color={WARM} toneMapped={false} />
        </instancedMesh>
      </Part>

      <Part id="elektrony" anchor={[1.7, H + 0.12, ZF]}>
        <instancedMesh ref={elMesh} args={[undefined, undefined, NE]} frustumCulled={false}>
          <sphereGeometry args={[0.048, 14, 10]} />
          <PartMaterial color={EM.minus} baseGlow={0.55} roughness={0.3} />
        </instancedMesh>
      </Part>

      <group ref={hi} visible={false}>
        <Part id="wyrozniony" anchor={[0, 0.2, 0]}>
          <mesh>
            <sphereGeometry args={[0.085, 24, 16]} />
            <PartMaterial color={EM.minus} baseGlow={0.9} roughness={0.25} />
          </mesh>
          <mesh ref={hiRing}>
            <torusGeometry args={[0.16, 0.012, 8, 40]} />
            <meshBasicMaterial color="#eaf3ff" toneMapped={false} />
          </mesh>
          {showElectrons && <Readout position={[0, 0.52, 0]} label="1 m przewodu" value="ok. 4 godziny" color={EM.minus} small />}
        </Part>
      </group>

      {/* czoło startu – „wiadomość o włączeniu” biegnie przewodami w obie strony */}
      {[frontA, frontB].map((ref, i) => (
        <mesh key={i} ref={ref} visible={false} raycast={noRaycast}>
          <sphereGeometry args={[0.13, 20, 16]} />
          <meshBasicMaterial color={EM.E} toneMapped={false} transparent opacity={0.9} />
        </mesh>
      ))}

      <group ref={fieldGroup} visible={false}>
        <Part id="pole-e" anchor={[-0.5, H + 0.08, 0.1]}>
          <ArrowField
            count={E_COLS.length * 2}
            color={EM.E}
            width={0.024}
            head={0.17}
            update={(w) => {
              const f = st.current.flow;
              for (let c = 0; c < E_COLS.length; c++) {
                // od przewodu „+” (tył) do przewodu „−” (przód)
                w.set(c * 2, E_COLS[c]!, H, ZB + 0.2, 0, 0, 1, 0.95, f);
                w.set(c * 2 + 1, E_COLS[c]!, H, 0.05, 0, 0, 1, 0.95, f);
              }
            }}
          />
        </Part>
        <Part id="pole-b" anchor={[1.0, H + RING_R + 0.04, ZB]}>
          {RINGS.map(([x, z]) => (
            <mesh key={`${x}:${z}`} position={[x, H, z]} rotation-y={Math.PI / 2}>
              <torusGeometry args={[RING_R, 0.011, 8, 56]} />
              <PartMaterial color={EM.B} baseGlow={0.5} opacity={0.75} />
            </mesh>
          ))}
          <ArrowField
            count={RINGS.length * 4}
            color={EM.B}
            width={0.02}
            head={0.13}
            anchor="center"
            update={(w) => {
              const f = st.current.flow;
              for (let r = 0; r < RINGS.length; r++) {
                const [x, z, dir] = RINGS[r]!;
                for (let q = 0; q < 4; q++) {
                  const phi = Math.PI / 4 + (q * Math.PI) / 2;
                  // punkt pierścienia: r·(cosφ·ŷ + sinφ·ẑ); zwrot B = (prąd wzdłuż ±x) × r̂ = ±(cosφ·ẑ − sinφ·ŷ)
                  w.set(r * 4 + q, x, H + RING_R * Math.cos(phi), z + RING_R * Math.sin(phi), 0, -dir * Math.sin(phi), dir * Math.cos(phi), 0.24, f);
                }
              }
            }}
          />
        </Part>
      </group>

      <Part id="energia" anchor={[-1.5, H + 0.5, 0.2]}>
        <ArrowField
          count={NS}
          color={EM.energy}
          width={0.022}
          head={0.13}
          anchor="center"
          update={(w) => {
            const s = st.current;
            const on = showEnergy ? s.flow : 0;
            for (let i = 0; i < NS; i++) {
              if (on < 0.02) {
                w.hide(i);
                continue;
              }
              const lane = lanes[i]!;
              const u = (lane.phase + (s.sparkT * V_S) / (X1 - X0)) % 1;
              sparkPoint(lane, u, tmpA);
              sparkPoint(lane, Math.min(1, u + 0.012), tmpB);
              tmpB.sub(tmpA);
              w.set(i, tmpA.x, tmpA.y, tmpA.z, tmpB.x, tmpB.y, tmpB.z, 0.27, on * Math.min(1, Math.sin(Math.PI * u) * 3));
            }
          }}
        />
      </Part>
      {showEnergy && closed && <Readout position={[-0.2, H + 1.45, 0]} label="energia w polu" value="prawie prędkość światła" color={EM.energy} small />}
    </>
  );
}

export default function ObwodEnergiaScene() {
  return (
    <SceneCanvas camera={[0.4, 6.3, 6.7]} target={[0, 0.3, 0.1]} fov={40} minDistance={2} maxDistance={18} autoRotate={0.16} swing={0.28} focusDistance={3.4} maxPolarAngle={Math.PI / 2 - 0.04}>
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={5.2} />
    </SceneCanvas>
  );
}
