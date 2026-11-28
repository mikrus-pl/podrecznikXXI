/**
 * Synapsa chemiczna (3D). U góry zakończenie aksonu neuronu przekazującego, pod spodem – po drugiej stronie
 * wąskiej szczeliny – kolec dendrytu neuronu odbierającego. Impuls (bursztynowy pierścień) biegnie aksonem,
 * pęcherzyki zlewają się z błoną i wyrzucają neuroprzekaźnik (limonkowe cząsteczki). Cząsteczki błądzą
 * w szczelinie, łączą się z receptorami (receptor zajęty = limonkowy), a zajęte receptory pobudzają neuron
 * odbierający (pierścień biegnie dendrytem). Transportery (fiolet) wciągają neuroprzekaźnik z powrotem.
 *
 * Elementy (id → YAML `parts`): akson, zakonczenie, pecherzyki, szczelina, neuroprzekaznik, receptory,
 * transportery, neuron-odbierajacy.
 * Stan (`state` / `controls`):
 *   impulsy      (true) – neuron wysyła impulsy,
 *   czestotliwosc (0.6) – impulsy na sekundę,
 *   wychwyt      (true) – transportery działają (false = zablokowane, np. przez niektóre narkotyki),
 *   receptory      (14) – liczba receptorów na błonie neuronu odbierającego (4…28),
 *   tempo           (1) – spowolnienie całego procesu (np. 0.35 w pierwszych krokach przewodnika),
 *   etykiety     (true) – podpisy obu neuronów.
 * Proporcje i czasy są umowne: prawdziwa szczelina ma ok. 20 nm, a przekazanie sygnału trwa ok. 1 ms.
 */
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Color, InstancedMesh, Mesh, MeshBasicMaterial, Object3D, Vector3 } from "three";
import { Part, PartMaterial, SceneCanvas, useBlob, useScene, useSceneValue } from "../kit";
import { noRaycast, pointsInEllipsoid } from "./cell-parts";

const PRE_Y = 0.32; // dolna błona zakończenia aksonu
const POST_Y = -0.3; // górna błona kolca dendrytu
const CLEFT_R = 1.95;
const MAX_NT = 420;
const MAX_REC = 28;
const PER_VESICLE = 34;
const AXON_TOP = 4.5;
const AXON_END = 1.75;

const C_PRE = "#aebbe8";
const C_POST = "#c3b5e6";
const C_NT = "#c8f257";
const C_REC = "#6fcde6";
const C_TRANS = "#9d8cf5";
const C_SPIKE = "#ecc35a";

const DOCK: [number, number][] = [
  [-0.72, 0.18],
  [-0.36, -0.22],
  [0, 0.14],
  [0.36, -0.18],
  [0.72, 0.2],
];
const DOCK_Y = 0.49;

const TRANSPORTERS: [number, number][] = Array.from({ length: 6 }, (_, i) => {
  const a = (i / 6) * Math.PI * 2 + 0.4;
  return [Math.cos(a) * 1.2, Math.sin(a) * 1.2];
});

function receptorSpot(i: number, n: number): [number, number] {
  const r = 1.25 * Math.sqrt((i + 0.5) / n);
  const a = i * 2.39996;
  return [Math.cos(a) * r, Math.sin(a) * r];
}

function gauss() {
  const u = Math.max(1e-9, Math.random());
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random());
}

interface Mol {
  on: boolean;
  /** 0 – swobodna w szczelinie, 1 – związana z receptorem, 2 – wciągana przez transporter */
  st: 0 | 1 | 2;
  p: Vector3;
  v: Vector3;
  t: number;
  rec: number;
  from: Vector3;
  to: Vector3;
}

interface Vesicle {
  /** 0 – przy błonie, gotowy; 1 – zlewa się z błoną; 2 – odtwarzany */
  st: 0 | 1 | 2;
  t: number;
  released: boolean;
}

function Label({ position, children }: { position: [number, number, number]; children: ReactNode }) {
  return (
    <Html position={position} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div
        style={{
          whiteSpace: "nowrap",
          font: "600 12px/1.25 var(--font-body, sans-serif)",
          color: "#f2f1f8",
          background: "rgba(10, 10, 22, 0.78)",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderRadius: 10,
          padding: "4px 9px",
        }}
      >
        {children}
      </div>
    </Html>
  );
}

function Synapse() {
  const scene = useScene();
  const firing = !!useSceneValue("impulsy", true);
  const rate = Math.max(0.05, Number(useSceneValue<number>("czestotliwosc", 0.6)));
  const reuptake = !!useSceneValue("wychwyt", true);
  const nRec = Math.max(1, Math.min(MAX_REC, Math.round(Number(useSceneValue<number>("receptory", 14)))));
  const tempo = Math.max(0.05, Number(useSceneValue<number>("tempo", 1)));
  const labels = !!useSceneValue("etykiety", true);

  /* ───── bryły ───── */
  const preGeo = useBlob(
    (p) => {
      p.x *= 1.6;
      p.z *= 1.6;
      p.y *= 1.05;
      if (p.y < -0.6) p.y = -0.6 + (p.y + 0.6) * 0.1; // spłaszczona strefa aktywna
      p.y += 0.04 * Math.sin(p.x * 3 + p.z * 2);
    },
    [],
    72,
    48,
  );
  const postGeo = useBlob(
    (p) => {
      p.x *= 1.8;
      p.z *= 1.8;
      p.y *= 0.82;
      if (p.y > 0.5) p.y = 0.5 + (p.y - 0.5) * 0.1;
      p.y += 0.03 * Math.sin(p.z * 3 - p.x * 2);
    },
    [],
    72,
    48,
  );
  const reserve = useMemo(() => pointsInEllipsoid(18, [1.05, 0.42, 1.05], 41).map((v) => v.add(new Vector3(0, 1.25, 0))), []);

  /* ───── stan symulacji (bez setState – tylko refy) ───── */
  const mols = useMemo<Mol[]>(
    () => Array.from({ length: MAX_NT }, () => ({ on: false, st: 0, p: new Vector3(), v: new Vector3(), t: 0, rec: -1, from: new Vector3(), to: new Vector3() })),
    [],
  );
  const vesicles = useMemo<Vesicle[]>(() => DOCK.map(() => ({ st: 0, t: 0, released: false })), []);
  const recBound = useRef<number[]>(new Array(MAX_REC).fill(-1));
  const sim = useRef({ time: 0, fireT: 0.6, spike: -1, post: 0, postCool: 0, postSpike: -1, flash: new Array(TRANSPORTERS.length).fill(0) as number[], level: 0 });

  const ntRef = useRef<InstancedMesh>(null);
  const recRef = useRef<InstancedMesh>(null);
  const vesRef = useRef<InstancedMesh>(null);
  const coreRef = useRef<InstancedMesh>(null);
  const transRef = useRef<InstancedMesh>(null);
  const spikeRef = useRef<Mesh>(null);
  const postSpikeA = useRef<Mesh>(null);
  const postSpikeB = useRef<Mesh>(null);
  const postTint = useRef<MeshBasicMaterial>(null);
  const meterRef = useRef<HTMLDivElement>(null);
  const o = useMemo(() => new Object3D(), []);
  const col = useMemo(() => ({ free: new Color(C_REC), bound: new Color(C_NT), trans: new Color(C_TRANS), flash: new Color("#e9e2ff"), tmp: new Color() }), []);

  // nowa liczba receptorów: zwalniamy cząsteczki związane z receptorami, których już nie ma
  useEffect(() => {
    for (let r = nRec; r < MAX_REC; r++) {
      const m = recBound.current[r]!;
      if (m >= 0) {
        const mol = mols[m]!;
        mol.st = 0;
        mol.rec = -1;
      }
      recBound.current[r] = -1;
    }
  }, [nRec, mols]);

  const release = (x: number, z: number) => {
    let left = PER_VESICLE;
    for (const m of mols) {
      if (m.on) continue;
      m.on = true;
      m.st = 0;
      m.rec = -1;
      m.t = 0;
      m.p.set(x + gauss() * 0.06, PRE_Y - 0.02, z + gauss() * 0.06);
      m.v.set(gauss() * 0.5, -0.9 - Math.random() * 0.6, gauss() * 0.5);
      if (--left <= 0) break;
    }
  };

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05) * tempo * scene.motion;
    const s = sim.current;
    if (dt > 0) {
      s.time += dt;
      /* impulsy w aksonie */
      if (firing) {
        s.fireT += dt;
        if (s.fireT >= 1 / rate && s.spike < 0) {
          s.fireT = 0;
          s.spike = 0;
        }
      }
      if (s.spike >= 0) {
        s.spike += dt / 0.55;
        if (s.spike >= 1) {
          s.spike = -1;
          // impuls dotarł: kilka gotowych pęcherzyków zlewa się z błoną
          let n = 0;
          vesicles.forEach((v) => {
            if (v.st === 0 && n < 3 && Math.random() < 0.8) {
              v.st = 1;
              v.t = 0;
              v.released = false;
              n++;
            }
          });
        }
      }
      /* pęcherzyki */
      vesicles.forEach((v, i) => {
        if (v.st === 1) {
          v.t += dt / 0.35;
          if (!v.released && v.t > 0.5) {
            v.released = true;
            release(DOCK[i]![0], DOCK[i]![1]);
          }
          if (v.t >= 1) {
            v.st = 2;
            v.t = 0;
          }
        } else if (v.st === 2) {
          v.t += dt / 1.4;
          if (v.t >= 1) {
            v.st = 0;
            v.t = 0;
          }
        }
      });
      /* cząsteczki neuroprzekaźnika */
      const bound = recBound.current;
      for (let i = 0; i < MAX_NT; i++) {
        const m = mols[i]!;
        if (!m.on) continue;
        m.t += dt;
        if (m.st === 0) {
          // ruchy Browna z lekkim tłumieniem prędkości początkowej
          m.v.multiplyScalar(Math.exp(-2.5 * dt));
          m.p.x += m.v.x * dt + gauss() * 0.55 * Math.sqrt(dt);
          m.p.y += m.v.y * dt + gauss() * 0.3 * Math.sqrt(dt);
          m.p.z += m.v.z * dt + gauss() * 0.55 * Math.sqrt(dt);
          if (m.p.y > PRE_Y - 0.03) {
            m.p.y = PRE_Y - 0.03;
            m.v.y = -Math.abs(m.v.y);
          }
          if (m.p.y < POST_Y + 0.05) {
            m.p.y = POST_Y + 0.05;
            m.v.y = Math.abs(m.v.y) * 0.3;
            // przy błonie odbierającej: wolny receptor tuż obok? – cząsteczka się wiąże
            for (let r = 0; r < nRec; r++) {
              if (bound[r]! >= 0) continue;
              const [rx, rz] = receptorSpot(r, nRec);
              if ((rx - m.p.x) ** 2 + (rz - m.p.z) ** 2 < 0.03) {
                bound[r] = i;
                m.st = 1;
                m.rec = r;
                m.t = 0;
                m.p.set(rx, POST_Y + 0.1, rz);
                break;
              }
            }
          }
          const rr = m.p.x * m.p.x + m.p.z * m.p.z;
          if (rr > CLEFT_R * CLEFT_R) {
            m.on = false; // odpłynęła poza synapsę
            continue;
          }
          // rozkład enzymatyczny (powoli) i wychwyt zwrotny (szybko, gdy transportery działają)
          if (Math.random() < dt * 0.12) {
            m.on = false;
            continue;
          }
          if (m.st === 0 && Math.random() < dt * (reuptake ? 1.6 : 0.05)) {
            let best = 0;
            let bd = Infinity;
            TRANSPORTERS.forEach(([tx, tz], k) => {
              const d = (tx - m.p.x) ** 2 + (tz - m.p.z) ** 2;
              if (d < bd) {
                bd = d;
                best = k;
              }
            });
            m.st = 2;
            m.t = 0;
            m.rec = best;
            m.from.copy(m.p);
            m.to.set(TRANSPORTERS[best]![0], PRE_Y + 0.12, TRANSPORTERS[best]![1]);
          }
        } else if (m.st === 1) {
          if (m.t > 0.45) {
            // odłączenie od receptora
            if (m.rec >= 0) bound[m.rec] = -1;
            m.st = 0;
            m.rec = -1;
            m.v.set(gauss() * 0.3, 0.4, gauss() * 0.3);
          }
        } else {
          const k = Math.min(1, m.t / 0.4);
          m.p.lerpVectors(m.from, m.to, k * k);
          if (k >= 1) {
            s.flash[m.rec] = 1;
            m.on = false;
          }
        }
      }
      /* odpowiedź neuronu odbierającego: im więcej zajętych receptorów, tym silniej */
      let nb = 0;
      for (let r = 0; r < nRec; r++) if (bound[r]! >= 0) nb++;
      const target = nb / 6;
      s.post += (target - s.post) * (1 - Math.exp(-6 * dt));
      s.postCool -= dt;
      if (s.post > 0.45 && s.postCool <= 0 && s.postSpike < 0) {
        s.postSpike = 0;
        s.postCool = 0.6;
      }
      if (s.postSpike >= 0) {
        s.postSpike += dt / 0.7;
        if (s.postSpike >= 1) s.postSpike = -1;
      }
      for (let k = 0; k < s.flash.length; k++) s.flash[k] = Math.max(0, s.flash[k]! - dt * 3);
    }

    /* ───── rysowanie ───── */
    const nt = ntRef.current;
    if (nt) {
      let k = 0;
      for (const m of mols) {
        if (!m.on) continue;
        o.position.copy(m.p);
        o.scale.setScalar(m.st === 2 ? 1 - 0.6 * Math.min(1, m.t / 0.4) : 1);
        o.updateMatrix();
        nt.setMatrixAt(k++, o.matrix);
      }
      nt.count = k;
      nt.instanceMatrix.needsUpdate = true;
    }
    const rec = recRef.current;
    if (rec) {
      for (let r = 0; r < nRec; r++) {
        const [rx, rz] = receptorSpot(r, nRec);
        const b = recBound.current[r]! >= 0;
        o.position.set(rx, POST_Y + 0.04, rz);
        o.scale.set(1, b ? 1.25 : 1, 1);
        o.updateMatrix();
        rec.setMatrixAt(r, o.matrix);
        rec.setColorAt(r, b ? col.bound : col.free);
      }
      rec.count = nRec;
      rec.instanceMatrix.needsUpdate = true;
      if (rec.instanceColor) rec.instanceColor.needsUpdate = true;
    }
    const ves = vesRef.current;
    const core = coreRef.current;
    if (ves && core) {
      let k = 0;
      const put = (x: number, y: number, z: number, sc: number, coreSc: number) => {
        o.position.set(x, y, z);
        o.scale.setScalar(sc);
        o.updateMatrix();
        ves.setMatrixAt(k, o.matrix);
        o.scale.setScalar(coreSc);
        o.updateMatrix();
        core.setMatrixAt(k, o.matrix);
        k++;
      };
      vesicles.forEach((v, i) => {
        const [x, z] = DOCK[i]!;
        if (v.st === 0) put(x, DOCK_Y, z, 1, 1);
        else if (v.st === 1) put(x, DOCK_Y - 0.14 * v.t, z, 1 - 0.75 * v.t, v.released ? 0.01 : 1 - 0.5 * v.t);
        else put(x, DOCK_Y + 0.25 * (1 - v.t), z, Math.max(0.01, v.t), Math.max(0.01, v.t));
      });
      reserve.forEach((p, i) => put(p.x + 0.03 * Math.sin(i * 1.7 + s.time * 0.8), p.y + 0.02 * Math.sin(i + s.time), p.z, 1, 1));
      ves.count = k;
      core.count = k;
      ves.instanceMatrix.needsUpdate = true;
      core.instanceMatrix.needsUpdate = true;
    }
    const tr = transRef.current;
    if (tr) {
      TRANSPORTERS.forEach(([x, z], i) => {
        tr.setColorAt(i, col.tmp.copy(col.trans).lerp(col.flash, s.flash[i] ?? 0));
        o.position.set(x, PRE_Y + 0.02, z);
        o.scale.setScalar(reuptake ? 1 : 0.8);
        o.updateMatrix();
        tr.setMatrixAt(i, o.matrix);
      });
      tr.instanceMatrix.needsUpdate = true;
      if (tr.instanceColor) tr.instanceColor.needsUpdate = true;
    }
    const sp = spikeRef.current;
    if (sp) {
      sp.visible = s.spike >= 0;
      if (s.spike >= 0) sp.position.y = AXON_TOP - (AXON_TOP - AXON_END) * s.spike;
    }
    for (const [ref, dir] of [
      [postSpikeA, 1],
      [postSpikeB, -1],
    ] as const) {
      const m = ref.current;
      if (!m) continue;
      m.visible = s.postSpike >= 0;
      if (s.postSpike >= 0) m.position.x = dir * (0.5 + 2.7 * s.postSpike);
    }
    if (postTint.current) postTint.current.opacity = 0.05 + 0.4 * Math.min(1, s.post);
    s.level += (s.post - s.level) * Math.min(1, rawDt * 4);
    if (meterRef.current) meterRef.current.style.width = `${Math.min(100, s.level * 100).toFixed(0)}%`;
  });

  return (
    <group>
      {/* neuron przekazujący: akson i jego zakończenie */}
      <Part id="akson" anchor={[0.45, 3.4, 0.3]}>
        <mesh position={[0, (AXON_TOP + AXON_END) / 2 + 0.3, 0]}>
          <cylinderGeometry args={[0.32, 0.4, AXON_TOP - AXON_END + 0.6, 40]} />
          <PartMaterial color={C_PRE} glass opacity={0.3} baseGlow={0.04} iridescence={0} />
        </mesh>
        <mesh ref={spikeRef} rotation={[Math.PI / 2, 0, 0]} visible={false} raycast={noRaycast}>
          <torusGeometry args={[0.42, 0.05, 12, 48]} />
          <meshBasicMaterial color={C_SPIKE} />
        </mesh>
      </Part>
      <Part id="zakonczenie" shell anchor={[1.45, 1.55, 0.5]}>
        <mesh geometry={preGeo} position={[0, 0.95, 0]}>
          <PartMaterial color={C_PRE} glass opacity={0.24} baseGlow={0.04} iridescence={0} />
        </mesh>
      </Part>
      <Part id="pecherzyki" anchor={[-0.36, DOCK_Y + 0.05, 0.4]}>
        <instancedMesh ref={vesRef} args={[undefined, undefined, DOCK.length + 18]} frustumCulled={false}>
          <sphereGeometry args={[0.15, 20, 14]} />
          <PartMaterial color="#d9d3ff" opacity={0.3} baseGlow={0.05} />
        </instancedMesh>
        <instancedMesh ref={coreRef} args={[undefined, undefined, DOCK.length + 18]} frustumCulled={false} raycast={noRaycast}>
          <sphereGeometry args={[0.085, 12, 10]} />
          <meshBasicMaterial color={C_NT} transparent opacity={0.85} />
        </instancedMesh>
      </Part>
      <Part id="transportery" anchor={[TRANSPORTERS[1]![0], PRE_Y + 0.1, TRANSPORTERS[1]![1]]}>
        <instancedMesh ref={transRef} args={[undefined, undefined, TRANSPORTERS.length]} frustumCulled={false}>
          <cylinderGeometry args={[0.08, 0.06, 0.16, 16]} />
          <PartMaterial color="#ffffff" glow={C_TRANS} baseGlow={0.1} />
        </instancedMesh>
      </Part>

      {/* szczelina synaptyczna – niemal niewidoczny „plaster” między błonami */}
      <Part id="szczelina" layer={1} anchor={[1.75, 0, 0.4]}>
        <mesh>
          <cylinderGeometry args={[CLEFT_R, CLEFT_R, PRE_Y - POST_Y, 64, 1, true]} />
          <PartMaterial color="#ffffff" opacity={0.04} baseGlow={0} depthWrite={false} />
        </mesh>
      </Part>
      <Part id="neuroprzekaznik" anchor={[-0.5, 0.02, 0.55]}>
        <instancedMesh ref={ntRef} args={[undefined, undefined, MAX_NT]} frustumCulled={false}>
          <sphereGeometry args={[0.042, 10, 8]} />
          <PartMaterial color={C_NT} baseGlow={0.35} />
        </instancedMesh>
      </Part>

      {/* neuron odbierający: kolec dendrytu z receptorami i sam dendryt */}
      <Part id="receptory" anchor={[0.7, POST_Y + 0.08, 0.7]}>
        <instancedMesh ref={recRef} args={[undefined, undefined, MAX_REC]} frustumCulled={false}>
          <cylinderGeometry args={[0.07, 0.085, 0.13, 14]} />
          <PartMaterial color="#ffffff" glow={C_REC} baseGlow={0.12} />
        </instancedMesh>
      </Part>
      <Part id="neuron-odbierajacy" shell anchor={[1.75, -1.25, 0.6]}>
        <mesh geometry={postGeo} position={[0, -0.8, 0]}>
          <PartMaterial color={C_POST} glass opacity={0.24} baseGlow={0.04} iridescence={0} />
        </mesh>
        <mesh position={[0, -1.95, 0]}>
          <cylinderGeometry args={[0.42, 0.5, 0.7, 32]} />
          <PartMaterial color={C_POST} glass opacity={0.24} baseGlow={0.04} iridescence={0} />
        </mesh>
        <mesh position={[0, -2.55, 0]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.6, 6.2, 12, 40]} />
          <PartMaterial color={C_POST} glass opacity={0.24} baseGlow={0.04} iridescence={0} />
        </mesh>
        {/* błona odbierająca rozjaśnia się, gdy dużo receptorów jest zajętych */}
        <mesh position={[0, POST_Y - 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} raycast={noRaycast}>
          <circleGeometry args={[1.5, 48]} />
          <meshBasicMaterial ref={postTint} color={C_SPIKE} transparent opacity={0.05} depthWrite={false} />
        </mesh>
        <mesh ref={postSpikeA} position={[0.5, -2.55, 0]} rotation={[0, Math.PI / 2, 0]} visible={false} raycast={noRaycast}>
          <torusGeometry args={[0.68, 0.05, 12, 48]} />
          <meshBasicMaterial color={C_SPIKE} />
        </mesh>
        <mesh ref={postSpikeB} position={[-0.5, -2.55, 0]} rotation={[0, Math.PI / 2, 0]} visible={false} raycast={noRaycast}>
          <torusGeometry args={[0.68, 0.05, 12, 48]} />
          <meshBasicMaterial color={C_SPIKE} />
        </mesh>
      </Part>

      {labels && (
        <>
          <Label position={[-1.45, 3.5, 0]}>neuron przekazujący</Label>
          <Label position={[-2.3, -3.45, 0]}>neuron odbierający</Label>
        </>
      )}
      <Html position={[2.75, -1.25, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
        <div style={{ width: 112, font: "600 11px/1.3 var(--font-body, sans-serif)", color: "#aeacc4", textAlign: "center", background: "rgba(10, 10, 22, 0.6)", borderRadius: 10, padding: "5px 8px" }}>
          pobudzenie
          <div style={{ marginTop: 4, height: 8, borderRadius: 4, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
            <div ref={meterRef} style={{ height: "100%", width: "0%", background: C_SPIKE, borderRadius: 4 }} />
          </div>
        </div>
      </Html>
    </group>
  );
}

export default function SynapsaScene() {
  return (
    <SceneCanvas camera={[2.6, 1.5, 10.6]} target={[0, 0.45, 0]} fov={40} minDistance={2} maxDistance={18} autoRotate={0.15} swing={0.35} focusDistance={4}>
      <Synapse />
    </SceneCanvas>
  );
}

