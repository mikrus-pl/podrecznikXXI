/**
 * Metal od środka – odcinek miedzianego przewodu w ogromnym powiększeniu.
 * Elementy (id → YAML `parts`): przewod, jony, elektrony, sledzony, pole, srednia.
 * Wartości z `controls`/`state`:
 *   napiecie  – napięcie przyłożone do przewodu, 0–100 (%), domyślnie 0
 *   sledz     – wyróżnij jeden elektron i rysuj jego ślad, domyślnie false
 *   zmienny   – prąd zmienny: pole zmienia zwrot (w scenie co 2 s; w gniazdku 100 razy na sekundę), domyślnie false
 *   elektrony – czy rysować swobodne elektrony (krok 1 przewodnika pokazuje samą sieć jonów), domyślnie true
 *   obrecz    – czy rysować obręcz średniego położenia elektronów (pierwsze kroki jej nie pokazują), domyślnie true
 *
 * Model (Drudego): elektron leci prosto z dużą prędkością chaotyczną, odbija się od jonów i ścianek, a w pobliżu jonów
 * co losowy czas dostaje nowy, przypadkowy kierunek. Pole elektryczne dokłada do tego małą, stałą prędkość dryfu –
 * przeciwnie do strzałek pola (elektron jest ujemny). Brzegi odcinka są periodyczne: przewód jest częścią obwodu.
 * Proporcje są umowne: prawdziwy dryf jest ok. 10¹⁰ razy wolniejszy od ruchu chaotycznego (tu 9 razy).
 */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { DoubleSide, Object3D, type Group, type InstancedMesh } from "three";
import { Part, PartMaterial, SceneCanvas, seeded, useScene, useSceneClock, useSceneValue } from "../kit";
import { ArrowField, EM, Glyph, useFatSegments } from "./em";
import { LiveReadout, Readout, Settled, bool, fmt, noRaycast, num, useCanvasTexture } from "./lab";

const HALF = 2.6; // połowa długości odcinka
const NX = 4; // warstwy jonów: −NX…NX
const R = 1; // promień przewodu
const A = 0.56; // odstęp jonów w sieci
const ION_R = 0.125;
const EL_R = 0.05;
const N = 110; // swobodne elektrony
const V0 = 2.0; // prędkość ruchu chaotycznego [jedn./s]
const VD = 0.22; // prędkość dryfu przy napięciu 100% [jedn./s]
const TAU = 0.075; // średni czas do zmiany kierunku, liczony tylko w pobliżu jonu [s]
const NEAR = 0.4; // „pobliże” jonu: tam elektron bywa odchylany (obejmuje też kanały między rzędami jonów)
const FRONT_T = 0.35; // czas przejścia czoła pola przez cały odcinek [s]
const AC_T = 4; // okres prądu zmiennego w scenie [s]
const AC_BOOST = 2.5; // w prądzie zmiennym dryf jest przesadzony, żeby kołysanie było widać
const DRIFT_REAL = 0.07; // mm/s – miedziany przewód 1 mm² z prądem 1 A
const WALL = R - EL_R - 0.02;
const RC = ION_R + EL_R;
const TRAIL = 120; // próbki śladu (4 s)
const SAMPLE = 1 / 30;

const IONS: [number, number, number][] = [];
for (let i = -NX; i <= NX; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) IONS.push([i * A, j * A, k * A]);

// strzałki pola: trzy rzędy w szczelinach między jonami
const ARROW_ROWS: [number, number][] = [
  [0.28, 0.28],
  [-0.28, 0.28],
  [0.28, -0.28],
];
const ARROW_COLS = 8;
const ARROWS = ARROW_ROWS.length * ARROW_COLS;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

interface Sim {
  rnd: () => number;
  pos: Float32Array;
  dir: Float32Array;
  speed: Float32Array;
  timer: Float32Array;
  phase: Float32Array;
}

function randomDir(rnd: () => number, out: Float32Array, o: number) {
  const z = 2 * rnd() - 1;
  const a = 2 * Math.PI * rnd();
  const s = Math.sqrt(1 - z * z);
  out[o] = s * Math.cos(a);
  out[o + 1] = s * Math.sin(a);
  out[o + 2] = z;
}

function createSim(): Sim {
  const rnd = seeded(11);
  const pos = new Float32Array(N * 3);
  const dir = new Float32Array(N * 3);
  const speed = new Float32Array(N);
  const timer = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    for (let tries = 0; tries < 60; tries++) {
      const x = (2 * rnd() - 1) * HALF;
      const r = Math.sqrt(rnd()) * WALL;
      const a = 2 * Math.PI * rnd();
      const y = r * Math.cos(a);
      const z = r * Math.sin(a);
      const dx = x - clamp(Math.round(x / A), -NX, NX) * A;
      const dy = y - clamp(Math.round(y / A), -1, 1) * A;
      const dz = z - clamp(Math.round(z / A), -1, 1) * A;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      if (dx * dx + dy * dy + dz * dz > RC * RC * 1.2) break;
    }
    randomDir(rnd, dir, i * 3);
    speed[i] = V0 * (0.8 + 0.4 * rnd());
    timer[i] = -TAU * Math.log(1 - rnd() * 0.999);
  }
  const phase = new Float32Array(IONS.length * 3);
  for (let i = 0; i < phase.length; i++) phase[i] = rnd() * Math.PI * 2;
  return { rnd, pos, dir, speed, timer, phase };
}

function Model() {
  const scene = useScene();
  const clock = useSceneClock();
  const voltage = clamp(num(useSceneValue<unknown>("napiecie", 0), 0), 0, 100) / 100;
  const track = bool(useSceneValue<unknown>("sledz", false));
  const ac = bool(useSceneValue<unknown>("zmienny", false));
  const showElectrons = bool(useSceneValue<unknown>("elektrony", true));
  const showRing = bool(useSceneValue<unknown>("obrecz", true));
  const highlighted = track || scene.active === "sledzony" || scene.focus === "sledzony";

  const sim = useMemo(createSim, []);
  const o = useMemo(() => new Object3D(), []);
  const ionMesh = useRef<InstancedMesh>(null);
  const elMesh = useRef<InstancedMesh>(null);
  const tracked = useRef<Group>(null);
  const trackedBall = useRef<Group>(null);
  const ring = useRef<Group>(null);

  // stan pola: `on` – czy napięcie jest przyłożone, `edge` – położenie czoła, `level` – ostatnie niezerowe napięcie
  const field = useRef({ on: false, edge: HALF + 1, level: 0, acT: 0, amp: 0, ringX: 0.84, last: 0 });
  const trail = useFatSegments(TRAIL - 1, { color: "#cfe6ff", width: 2.2, opacity: 0.9, fade: (i) => 1 - 0.8 * (i / (TRAIL - 1)) });
  const hist = useMemo(() => ({ p: new Float32Array(TRAIL * 3), brk: new Uint8Array(TRAIL), acc: 0, idx: 0 }), []);

  // Włączenie śledzenia: wybieramy elektron z przodu przewodu, z dala od końców odcinka (pod napięciem – z zapasem
  // drogi w stronę dryfu), i zaczynamy ślad od nowa.
  useEffect(() => {
    if (track) {
      const wantX = voltage > 0 ? 1.3 : 0.2;
      let best = Infinity;
      for (let i = 0; i < N; i++) {
        const d = Math.hypot(sim.pos[i * 3]! - wantX, sim.pos[i * 3 + 1]! - 0.15, sim.pos[i * 3 + 2]! - 0.55);
        if (d < best) {
          best = d;
          hist.idx = i;
        }
      }
    }
    const k = hist.idx * 3;
    for (let i = 0; i < TRAIL; i++) {
      hist.p[i * 3] = sim.pos[k]!;
      hist.p[i * 3 + 1] = sim.pos[k + 1]!;
      hist.p[i * 3 + 2] = sim.pos[k + 2]!;
      hist.brk[i] = 0;
    }
    hist.acc = 0;
  }, [track]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    field.current.acT = 0;
  }, [ac]);

  const ionTex = useCanvasTexture(
    256,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = EM.plus;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(13, 12, 24, 0.82)";
      ctx.lineWidth = 9;
      ctx.lineCap = "round";
      for (const cx of [w * 0.25, w * 0.75]) {
        ctx.beginPath();
        ctx.moveTo(cx - 17, h / 2);
        ctx.lineTo(cx + 17, h / 2);
        ctx.moveTo(cx, h / 2 - 26);
        ctx.lineTo(cx, h / 2 + 26);
        ctx.stroke();
      }
    },
    [],
  );

  useFrame(() => {
    const f = field.current;
    const now = clock.current;
    const dt = Math.min(0.05, Math.max(0, now - f.last));
    f.last = now;
    const still = scene.motion === 0;

    // ── pole: czoło przebiega odcinek od lewej do prawej, przy włączaniu i przy wyłączaniu
    const wantOn = voltage > 0;
    if (wantOn !== f.on) {
      f.on = wantOn;
      f.edge = -HALF;
    }
    if (wantOn) f.level = voltage;
    f.edge = still ? HALF + 1 : Math.min(HALF + 1, f.edge + ((2 * HALF) / FRONT_T) * dt);
    if (ac) f.acT += dt;
    // przy ograniczonym ruchu pokazujemy prąd zmienny w chwili największego pola
    const wave = ac ? (still ? 1 : Math.sin((2 * Math.PI * f.acT) / AC_T)) : 1;
    f.amp = f.level * wave; // ze znakiem: > 0 = pole w prawo (+x)
    const drift = -VD * f.amp * (ac ? AC_BOOST : 1);
    const settled = f.edge > HALF;
    const hasField = (x: number) => (f.on ? x < f.edge : x > f.edge);

    // ── jony: drgają wokół swoich miejsc w sieci
    const ions = ionMesh.current;
    if (ions) {
      for (let i = 0; i < IONS.length; i++) {
        const s = IONS[i]!;
        o.position.set(
          s[0] + 0.022 * Math.sin(now * 11 + sim.phase[i * 3]!),
          s[1] + 0.022 * Math.sin(now * 12.3 + sim.phase[i * 3 + 1]!),
          s[2] + 0.022 * Math.sin(now * 10.1 + sim.phase[i * 3 + 2]!),
        );
        o.scale.setScalar(1);
        o.updateMatrix();
        ions.setMatrixAt(i, o.matrix);
      }
      ions.instanceMatrix.needsUpdate = true;
    }

    // ── elektrony
    const { pos, dir, speed, timer, rnd } = sim;
    let wrapped = false;
    const ti = hist.idx;
    for (let i = 0; i < N; i++) {
      const k = i * 3;
      let x = pos[k]!;
      let y = pos[k + 1]!;
      let z = pos[k + 2]!;
      const sp = speed[i]!;
      x += (dir[k]! * sp + (hasField(x) ? drift : 0)) * dt;
      y += dir[k + 1]! * sp * dt;
      z += dir[k + 2]! * sp * dt;
      // ścianka przewodu
      const r = Math.hypot(y, z);
      if (r > WALL) {
        const ny = y / r;
        const nz = z / r;
        const vn = dir[k + 1]! * ny + dir[k + 2]! * nz;
        if (vn > 0) {
          dir[k + 1]! -= 2 * vn * ny;
          dir[k + 2]! -= 2 * vn * nz;
        }
        y = ny * WALL;
        z = nz * WALL;
      }
      // najbliższy jon sieci
      const sx = clamp(Math.round(x / A), -NX, NX) * A;
      const sy = clamp(Math.round(y / A), -1, 1) * A;
      const sz = clamp(Math.round(z / A), -1, 1) * A;
      const dx = x - sx;
      const dy = y - sy;
      const dz = z - sz;
      const d2 = dx * dx + dy * dy + dz * dz;
      // jon odchyla elektron, który przelatuje blisko – zakręty wypadają przy jonach, nie w pustym miejscu
      if (d2 < NEAR * NEAR) {
        timer[i]! -= dt;
        if (timer[i]! <= 0) {
          randomDir(rnd, dir, k);
          timer[i] = -TAU * Math.log(1 - rnd() * 0.999);
        }
      }
      if (d2 < RC * RC) {
        const d = Math.sqrt(d2) || 1e-6;
        const nx = dx / d;
        const ny = dy / d;
        const nz = dz / d;
        const vn = dir[k]! * nx + dir[k + 1]! * ny + dir[k + 2]! * nz;
        if (vn < 0) {
          dir[k]! -= 2 * vn * nx;
          dir[k + 1]! -= 2 * vn * ny;
          dir[k + 2]! -= 2 * vn * nz;
        }
        x = sx + nx * RC;
        y = sy + ny * RC;
        z = sz + nz * RC;
      }
      // przewód jest częścią zamkniętego obwodu: co wypada jednym końcem, wraca drugim
      if (x > HALF) {
        x -= 2 * HALF;
        if (i === ti) wrapped = true;
      } else if (x < -HALF) {
        x += 2 * HALF;
        if (i === ti) wrapped = true;
      }
      pos[k] = x;
      pos[k + 1] = y;
      pos[k + 2] = z;
    }
    const els = elMesh.current;
    if (els) {
      for (let i = 0; i < N; i++) {
        o.position.set(pos[i * 3]!, pos[i * 3 + 1]!, pos[i * 3 + 2]!);
        o.scale.setScalar(showElectrons && !(i === ti && highlighted) ? 1 : 0);
        o.updateMatrix();
        els.setMatrixAt(i, o.matrix);
      }
      els.instanceMatrix.needsUpdate = true;
    }

    // ── śledzony elektron i jego ślad
    const tk = ti * 3;
    tracked.current?.position.set(pos[tk]!, pos[tk + 1]!, pos[tk + 2]!);
    if (trackedBall.current) trackedBall.current.visible = showElectrons && highlighted;
    trail.object.visible = showElectrons && track;
    if (track) {
      const { p, brk } = hist;
      hist.acc += dt;
      if (hist.acc >= SAMPLE) {
        hist.acc = 0;
        p.copyWithin(3, 0, (TRAIL - 1) * 3);
        brk.copyWithin(1, 0, TRAIL - 1);
        brk[0] = 0;
      }
      // elektron wrócił drugim końcem odcinka – nie łączymy tych dwóch miejsc kreską
      if (wrapped) brk[0] = 1;
      p[0] = pos[tk]!;
      p[1] = pos[tk + 1]!;
      p[2] = pos[tk + 2]!;
      const arr = trail.array;
      for (let i = 0; i < TRAIL - 1; i++) {
        const a = i * 3;
        const b = brk[i] ? a : a + 3;
        const q = i * 6;
        arr[q] = p[a]!;
        arr[q + 1] = p[a + 1]!;
        arr[q + 2] = p[a + 2]!;
        arr[q + 3] = p[b]!;
        arr[q + 4] = p[b + 1]!;
        arr[q + 5] = p[b + 2]!;
      }
      trail.commit();
    }

    // ── średnie położenie chmury elektronów: stoi bez pola, pełznie z prędkością dryfu
    if (settled && f.on) f.ringX += drift * dt;
    if (f.ringX < -HALF) f.ringX += 2 * HALF;
    else if (f.ringX > HALF) f.ringX -= 2 * HALF;
    if (ring.current) ring.current.position.x = f.ringX;
  });

  const driftText = () => {
    const f = field.current;
    if (!f.on) return "0 mm/s";
    if (ac) return "tam i z powrotem";
    return `${fmt(DRIFT_REAL * f.level, 2)} mm/s`;
  };

  return (
    <>
      <Part id="przewod" shell anchor={[-HALF + 0.5, R * 0.72, R * 0.72]}>
        <mesh rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[R, R, 2 * HALF, 72, 1, true]} />
          <PartMaterial color={EM.copper} glass opacity={0.15} baseGlow={0.04} />
        </mesh>
        {[-HALF, HALF].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation-y={Math.PI / 2}>
            <torusGeometry args={[R, 0.022, 12, 72]} />
            <PartMaterial color={EM.copper} baseGlow={0.25} opacity={0.8} />
          </mesh>
        ))}
      </Part>

      <Part id="jony" anchor={[-2 * A, A + 0.12, A + 0.1]}>
        <instancedMesh ref={ionMesh} args={[undefined, undefined, IONS.length]} frustumCulled={false}>
          <sphereGeometry args={[ION_R, 20, 14]} />
          <PartMaterial color="#ffffff" glow={EM.plus} map={ionTex} baseGlow={0.12} roughness={0.5} />
        </instancedMesh>
      </Part>

      <Part id="elektrony" anchor={[1.4, -0.28, 0.62]}>
        <instancedMesh ref={elMesh} args={[undefined, undefined, N]} frustumCulled={false}>
          <sphereGeometry args={[EL_R, 12, 8]} />
          <PartMaterial color={EM.minus} baseGlow={0.55} roughness={0.3} />
        </instancedMesh>
      </Part>

      <group ref={tracked}>
        <Part id="sledzony" anchor={[0, 0.2, 0]}>
          <group ref={trackedBall}>
            <mesh>
              <sphereGeometry args={[0.12, 32, 24]} />
              <PartMaterial color={EM.minus} baseGlow={0.9} roughness={0.25} />
            </mesh>
            <Glyph text="−" size={0.23} onTop />
          </group>
        </Part>
      </group>
      <primitive object={trail.object} />

      <Part id="pole" anchor={[0.28, 0.5, 0.28]}>
        <ArrowField
          count={ARROWS}
          color={EM.E}
          width={0.022}
          head={0.13}
          anchor="center"
          update={(w) => {
            const f = field.current;
            const mag = Math.abs(f.amp);
            const sign = f.amp >= 0 ? 1 : -1;
            for (let r = 0; r < ARROW_ROWS.length; r++) {
              const row = ARROW_ROWS[r]!;
              for (let c = 0; c < ARROW_COLS; c++) {
                const i = r * ARROW_COLS + c;
                const x = (c - (ARROW_COLS - 1) / 2) * A;
                const visible = (f.on ? x < f.edge : x > f.edge) && mag > 0.02;
                if (!visible) w.hide(i);
                else w.set(i, x, row[0], row[1], sign, 0, 0, 0.14 + 0.3 * mag, 0.55 + 0.45 * mag);
              }
            }
          }}
        />
      </Part>

      <group ref={ring} position={[0.84, 0, 0]} visible={showRing}>
        <Part id="srednia" anchor={[0, R + 0.1, 0]}>
          <mesh rotation-y={Math.PI / 2}>
            <torusGeometry args={[R + 0.07, 0.03, 12, 72]} />
            <PartMaterial color={EM.energy} baseGlow={0.5} side={DoubleSide} />
          </mesh>
          {/* szersza, niewidoczna obręcz – żeby łatwo było trafić palcem */}
          <mesh rotation-y={Math.PI / 2}>
            <torusGeometry args={[R + 0.07, 0.09, 8, 36]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </Part>
      </group>

      {showElectrons && <Readout position={[-1.45, R + 0.6, 0]} label="ruch chaotyczny" value="ponad 1000 km/s" color={EM.minus} small />}
      {voltage > 0 && <Readout position={[1.45, R + 0.6, 0]} label="pole (sygnał)" value="ok. 200 000 km/s" color={EM.E} small />}
      {voltage > 0 && showElectrons && <LiveReadout position={[0, -R - 0.55, 0]} label="dryf elektronów" get={driftText} color={EM.energy} small />}
    </>
  );
}

export default function PrzewodnikOdSrodkaScene() {
  return (
    <SceneCanvas camera={[2.4, 2.0, 7.2]} target={[0, 0, 0]} fov={40} minDistance={2.2} maxDistance={15} autoRotate={0.18} swing={0.3} focusDistance={4.6}>
      <Settled>
        <Model />
      </Settled>
      <mesh position={[0, -R - 1.1, 0]} rotation-x={-Math.PI / 2} raycast={noRaycast}>
        <circleGeometry args={[4, 64]} />
        <meshBasicMaterial color="#5b8cff" transparent opacity={0.035} depthWrite={false} />
      </mesh>
    </SceneCanvas>
  );
}
