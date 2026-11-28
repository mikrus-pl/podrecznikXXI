/**
 * Bakteria a wirus – dwa zupełnie inne światy.
 *   Bakteria: żywa komórka (ściana, błona, cytozol z rybosomami, DNA bez jądra). Sama się dzieli.
 *   Wirus: nie komórka – kwas nukleinowy w białkowym kapsydzie. Sam nic nie robi; namnaża się dopiero
 *          w komórce gospodarza, jej rybosomami.
 *   Antybiotyk (fioletowe cząsteczki, jak w scenie `lekoopornosc`): przyczepia się do ściany i rybosomów bakterii –
 *          bakteria ginie. W wirusie nie ma ani ściany, ani rybosomów: cząsteczki leku nie mają w co uderzyć.
 * Elementy (id → YAML `parts`): sciana, blona, rybosomy, nukleoid, kapsyd, genom, antybiotyk, gospodarz.
 * Wartości z `controls`/`state`:
 *   widok      – "budowa" | "namnazanie" (domyślnie budowa)
 *   antybiotyk – cząsteczki leku w otoczeniu (domyślnie false); po ok. 5 s bakteria ginie
 *   gospodarz  – komórka gospodarza obok wirusa (tylko widok „namnazanie”; domyślnie false)
 *   skala      – wirus w prawdziwej proporcji do bakterii, ok. 20 razy mniejszy (tylko widok „budowa”; domyślnie false)
 * Kolory: bakteria niebieska jak „wrażliwe” w scenie lekooporności, kwas nukleinowy różowy (DNA bakterii i genom wirusa
 * – ta sama substancja), lek fioletowy, błony miętowe. Proporcje umowne: wirus jest powiększony (przełącznik `skala`),
 * komórka człowieka byłaby kilkanaście razy większa od bakterii, a jeden cykl wirusa trwa godziny, nie sekundy.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { CatmullRomCurve3, MathUtils, Object3D, Vector3, type Group, type InstancedMesh } from "three";
import { Part, PartMaterial, SceneCanvas, seeded, smooth, useScene, useSceneClock, useSceneValue } from "../kit";
import { Beads, Drift, noRaycast, pointsInEllipsoid, type Placement } from "./cell-parts";

type V3 = [number, number, number];

const C_WALL = "#7fb4d6";
const C_MEMBRANE = "#7ff0d0";
const C_RIBO = "#f4f2ff";
const C_NUCLEIC = "#ec7aa2";
const C_CAPSID = "#f0dfb8";
const C_DRUG = "#9d8cf5";

const BAC: V3 = [-1.75, 0.95, 0]; // środek bakterii (komórka macierzysta)
const BAC_R = 0.36;
const BAC_L = 1.1; // długość części walcowej
const SPLIT = BAC_L + 2 * BAC_R + 0.1; // o tyle odsuwa się komórka potomna
const VIR: V3 = [1.75, 0.5, 0]; // miejsce wirusa
const VIR_R = 0.5;
const TRUE_SCALE = 0.05; // wirus ok. 20 razy mniejszy od bakterii
const HOST_C: V3 = [1.55, -3.05, 0];
const HOST_R = 2.5;
const DOCK: V3 = [1.72, HOST_C[1] + HOST_R + VIR_R * 0.82, 0]; // wirus przyczepiony do błony gospodarza

const KILL_AFTER = 5; // s – po tylu sekundach z lekiem bakteria ginie
const N_DRUG = 64;
const N_KIDS = 7;
const T_DIV = 10; // s – pętla podziału bakterii
const T_VIR = 15; // s – pętla cyklu wirusa

const bool = (v: unknown) => v === true || v === "true" || v === 1;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function Label({ position, children }: { position: V3; children: string }) {
  return (
    <Html position={position} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div
        style={{
          whiteSpace: "nowrap",
          font: '600 12px "Inter Variable", Inter, system-ui, sans-serif',
          color: "#f2f1f8",
          background: "rgba(9, 8, 26, 0.72)",
          border: "1px solid rgba(255,255,255,0.16)",
          borderRadius: 8,
          padding: "2px 8px 3px",
        }}
      >
        {children}
      </div>
    </Html>
  );
}

/** DNA bakterii: jedna zamknięta, pozwijana pętla (chromosom kolisty) w środku komórki. */
function nucleoidCurve() {
  const pts: Vector3[] = [];
  for (let i = 0; i < 120; i++) {
    const t = (i / 120) * Math.PI * 2;
    pts.push(new Vector3(0.44 * Math.sin(t) + 0.07 * Math.sin(5 * t + 0.4), 0.15 * Math.sin(3 * t + 0.7) * Math.cos(2 * t), 0.14 * Math.sin(4 * t + 1.2)));
  }
  return new CatmullRomCurve3(pts, true);
}

/** Zwinięty kwas nukleinowy wirusa. */
function genomeCurve() {
  const pts: Vector3[] = [];
  for (let i = 0; i <= 90; i++) {
    const t = i / 90;
    const a = t * Math.PI * 2 * 5;
    const y = lerp(-0.24, 0.24, t);
    const r = 0.2 * Math.sqrt(Math.max(0.05, 1 - (y / 0.3) ** 2));
    pts.push(new Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
  }
  return new CatmullRomCurve3(pts);
}

/** Jedna komórka bakterii. `main` = komórka, do której przypięte są znaczniki elementów. */
function Bacterium({ dead, main }: { dead: boolean; main: boolean }) {
  const curve = useMemo(nucleoidCurve, []);
  const ribo = useMemo<Placement[]>(() => pointsInEllipsoid(46, [BAC_L / 2 + BAC_R * 0.45, BAC_R - 0.11, BAC_R - 0.11], 5).map((position) => ({ position })), []);
  const cytosol = useMemo(() => pointsInEllipsoid(70, [BAC_L / 2 + BAC_R * 0.5, BAC_R - 0.08, BAC_R - 0.08], 9), []);
  const inside = useRef<Group>(null);
  // po rozpadzie ściany zawartość się rozlewa
  useFrame((_, dt) => {
    const g = inside.current;
    if (g) g.scale.setScalar(MathUtils.damp(g.scale.x, dead ? 1.28 : 1, 2.5, dt));
  });
  return (
    <group>
      <Part id="sciana" shell anchor={main ? [-0.35, BAC_R + 0.1, 0.1] : undefined}>
        <mesh rotation-z={Math.PI / 2}>
          <capsuleGeometry args={[BAC_R, BAC_L, 10, 28]} />
          <PartMaterial color={C_WALL} glass opacity={dead ? 0.1 : 0.32} baseGlow={0.1} iridescence={0} wireframe={dead} />
        </mesh>
      </Part>
      <Part id="blona" shell anchor={main ? [0.55, -BAC_R + 0.02, 0.22] : undefined}>
        <mesh rotation-z={Math.PI / 2}>
          <capsuleGeometry args={[BAC_R - 0.045, BAC_L, 10, 28]} />
          <PartMaterial color={C_MEMBRANE} glass opacity={dead ? 0.04 : 0.2} baseGlow={0.06} iridescence={0} />
        </mesh>
      </Part>
      <group ref={inside}>
        <Part id="rybosomy" anchor={main ? [0.42, 0.1, 0.3] : undefined}>
          <Beads items={ribo} radius={0.028} color={C_RIBO} opacity={dead ? 0.35 : 1} />
        </Part>
        <Part id="nukleoid" anchor={main ? [-0.2, 0.02, 0.2] : undefined}>
          <mesh>
            <tubeGeometry args={[curve, 260, 0.02, 6, true]} />
            <PartMaterial color={C_NUCLEIC} baseGlow={0.3} opacity={dead ? 0.4 : 1} />
          </mesh>
        </Part>
        <Drift points={cytosol} color="#c9fff0" size={0.022} opacity={dead ? 0.2 : 0.45} speed={dead ? 0 : 1} amplitude={0.035} />
      </group>
    </group>
  );
}

function Model() {
  const scene = useScene();
  const clock = useSceneClock();
  const reproduce = useSceneValue<unknown>("widok", "budowa") === "namnazanie";
  const drug = bool(useSceneValue<unknown>("antybiotyk", false));
  const hostOn = bool(useSceneValue<unknown>("gospodarz", false)) && reproduce;
  const trueScale = bool(useSceneValue<unknown>("skala", false)) && !reproduce;
  const still = scene.motion === 0;

  // kliknięcie elementu na liście „Odkrywaj” pokazuje go
  const { active, setValue } = scene;
  useEffect(() => {
    if (active === "antybiotyk" && !drug) setValue("antybiotyk", true);
    if (active === "gospodarz" && !hostOn) {
      setValue("widok", "namnazanie");
      setValue("gospodarz", true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const [dead, setDead] = useState(false);
  const drugT0 = useRef<number | null>(null);
  const drugAmt = useRef(0);
  const divT0 = useRef(0);
  const virT0 = useRef(0);
  const wasReproduce = useRef(reproduce);
  const wasHost = useRef(hostOn);

  const daughter = useRef<Group>(null);
  const virus = useRef<Group>(null);
  const capsid = useRef<Group>(null);
  const genome = useRef<Group>(null);
  const host = useRef<Group>(null);
  const kids = useRef<InstancedMesh>(null);
  const kidCores = useRef<InstancedMesh>(null);
  const drugs = useRef<InstancedMesh>(null);

  const gCurve = useMemo(genomeCurve, []);
  const tools = useMemo(() => ({ o: new Object3D(), a: new Vector3(), b: new Vector3() }), []);

  // cząsteczki leku: miejsce w otoczeniu + ewentualny cel (ściana, rybosom) albo „odbijanie się” od kapsydu
  const mol = useMemo(() => {
    const rnd = seeded(41);
    const riboPts = pointsInEllipsoid(46, [BAC_L / 2 + BAC_R * 0.45, BAC_R - 0.11, BAC_R - 0.11], 5);
    return Array.from({ length: N_DRUG }, (_, i) => {
      const home = new Vector3(lerp(-3.3, 3.1, rnd()), lerp(-0.35, 2.0, rnd()), lerp(-0.8, 0.9, rnd()));
      let target: Vector3 | null = null;
      let bounce: Vector3 | null = null;
      if (i < 14) {
        // na ścianie komórkowej (od strony widza)
        const x = lerp(-BAC_L / 2, BAC_L / 2, rnd());
        const th = lerp(-1.1, 1.1, rnd());
        target = new Vector3(BAC[0] + x, BAC[1] + (BAC_R + 0.03) * Math.sin(th), (BAC_R + 0.03) * Math.cos(th));
      } else if (i < 26) {
        target = riboPts[(i * 3) % riboPts.length]!.clone().add(new Vector3(...BAC));
      } else if (i < 36) {
        const th = rnd() * Math.PI * 2;
        const ph = lerp(0.5, 2.6, rnd());
        bounce = new Vector3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.abs(Math.sin(ph) * Math.sin(th)));
      }
      return { home, target, bounce, phase: rnd() * 6.28, delay: 0.3 + rnd() * 2.6 };
    });
  }, []);

  // potomne wiriony: gdzie powstają w komórce i dokąd wylatują
  const brood = useMemo(() => {
    const rnd = seeded(8);
    return Array.from({ length: N_KIDS }, (_, i) => {
      const a = lerp(-0.75, 0.75, (i + 0.5) / N_KIDS);
      const inside = new Vector3(HOST_C[0] + Math.sin(a) * 1.5, HOST_C[1] + Math.cos(a) * 1.5 + 0.25 * rnd(), lerp(-0.3, 0.4, rnd()));
      const out = new Vector3(HOST_C[0] + Math.sin(a * 1.5) * 3.5, HOST_C[1] + Math.cos(a * 1.5) * 3.5 + 0.2, lerp(-0.2, 0.5, rnd()));
      return { inside, out, delay: rnd() * 0.25 };
    });
  }, []);

  useFrame((_, dt) => {
    const now = clock.current;
    const { o, a } = tools;

    // ── przełączenia: nowy widok / nowy gospodarz zaczynają pętle od początku ──
    if (wasReproduce.current !== reproduce) {
      wasReproduce.current = reproduce;
      divT0.current = now;
      virT0.current = now;
    }
    if (wasHost.current !== hostOn) {
      wasHost.current = hostOn;
      virT0.current = now;
    }

    // ── antybiotyk ──
    if (drug && drugT0.current === null) drugT0.current = now;
    if (!drug && drugT0.current !== null) {
      drugT0.current = null;
      divT0.current = now;
      if (dead) setDead(false);
    }
    const tDrug = drug ? (still ? 99 : now - (drugT0.current ?? now)) : 0;
    if (drug && tDrug > KILL_AFTER && !dead) setDead(true);
    drugAmt.current = MathUtils.damp(drugAmt.current, drug ? 1 : 0, 4, dt);

    // ── podział bakterii: komórka potomna odsuwa się od macierzystej ──
    const d = daughter.current;
    if (d) {
      let split = 0;
      let size = 1;
      if (reproduce) {
        const u = still ? 0.7 : (((now - divT0.current) % T_DIV) + T_DIV) % T_DIV;
        const frozen = dead || (drug && tDrug > 1.5); // z lekiem podział staje
        const v = still ? 1 : frozen ? Math.min(u, 1) : u;
        split = smooth((v - 1) / 4.5);
        size = still ? 1 : 1 - smooth((v - (T_DIV - 0.8)) / 0.6); // koniec pętli: zaczynamy od jednej komórki
      }
      d.visible = reproduce && size > 0.01;
      d.position.set(BAC[0] + split * SPLIT, BAC[1], 0);
      d.scale.setScalar(Math.max(0.001, size));
    }

    // ── wirus ──
    const cyc = reproduce && hostOn ? (still ? 0.86 * T_VIR : (((now - virT0.current) % T_VIR) + T_VIR) % T_VIR) : 0;
    const dock = smooth(cyc / 2.6); // 0–2,6 s: dolot do błony
    const inject = smooth((cyc - 2.8) / 1.8); // genom wnika
    const build = smooth((cyc - 4.8) / 4.2); // nowe wiriony powstają w komórce
    const leave = smooth((cyc - 9.4) / 3.6); // wychodzą
    const reset = smooth((cyc - (T_VIR - 1)) / 0.8);
    const v = virus.current;
    if (v) {
      v.position.set(lerp(VIR[0], DOCK[0], dock), lerp(VIR[1], DOCK[1], dock), 0);
      const target = trueScale ? TRUE_SCALE : 1;
      v.scale.setScalar(still ? target : MathUtils.damp(v.scale.x, target, 4, dt));
      v.rotation.y = reproduce && hostOn ? 0 : now * 0.25;
    }
    if (capsid.current) capsid.current.scale.setScalar(Math.max(0.001, 1 - 0.55 * smooth((cyc - 4.6) / 3) + 0.55 * reset)); // pusty kapsyd maleje
    if (genome.current) {
      genome.current.position.y = -inject * (VIR_R + 0.75);
      genome.current.scale.setScalar(Math.max(0.001, 1 - 0.75 * smooth((cyc - 4.6) / 2) + 0.75 * reset));
    }
    if (host.current) {
      const s = MathUtils.damp(host.current.scale.x, hostOn ? 1 : 0, 5, dt);
      host.current.scale.setScalar(Math.max(0.001, still ? (hostOn ? 1 : 0.001) : s));
      host.current.visible = host.current.scale.x > 0.01;
    }
    const km = kids.current;
    const kc = kidCores.current;
    if (km && kc) {
      for (let i = 0; i < N_KIDS; i++) {
        const k = brood[i]!;
        const grow = smooth((build - k.delay) / 0.7) * (1 - reset);
        a.copy(k.inside).lerp(k.out, smooth((leave - k.delay) / 0.75));
        o.position.copy(a);
        o.rotation.set(i, now * 0.3 + i, 0);
        o.scale.setScalar(Math.max(0.0001, grow * 0.42));
        o.updateMatrix();
        km.setMatrixAt(i, o.matrix);
        kc.setMatrixAt(i, o.matrix);
      }
      km.instanceMatrix.needsUpdate = true;
      kc.instanceMatrix.needsUpdate = true;
      km.visible = kc.visible = build > 0.001 && reset < 0.999;
    }

    // ── cząsteczki leku ──
    const dm = drugs.current;
    if (dm) {
      dm.visible = drugAmt.current > 0.01;
      if (dm.visible) {
        const vx = v ? v.position.x : VIR[0];
        const vy = v ? v.position.y : VIR[1];
        const vs = v ? v.scale.x : 1;
        for (let i = 0; i < N_DRUG; i++) {
          const m = mol[i]!;
          const w = now * 0.45 + m.phase;
          a.set(m.home.x + 0.22 * Math.sin(w), m.home.y + 0.18 * Math.cos(w * 1.3), m.home.z + 0.15 * Math.sin(w * 0.8));
          if (m.target) a.lerp(m.target, smooth((tDrug - m.delay) / 1.6));
          else if (m.bounce) {
            // dolatuje do kapsydu, odbija się i odlatuje – w kółko
            const r = VIR_R * vs + 0.07 + 0.55 * Math.abs(Math.sin(now * 0.9 + m.phase));
            a.set(vx + m.bounce.x * r, vy + m.bounce.y * r, m.bounce.z * r);
          }
          o.position.copy(a);
          o.rotation.set(0, 0, 0);
          o.scale.setScalar(drugAmt.current);
          o.updateMatrix();
          dm.setMatrixAt(i, o.matrix);
        }
        dm.instanceMatrix.needsUpdate = true;
      }
    }
  });

  const virusLabel = reproduce ? (hostOn ? "komórka buduje wirusy" : "sam wirus tylko czeka") : trueScale ? "wirus w prawdziwej skali" : "wirus (w powiększeniu)";
  const bacLabel = dead ? "bakteria ginie" : reproduce ? (drug ? "z lekiem podział staje" : "bakteria dzieli się sama") : "bakteria";

  return (
    <>
      {/* ───── bakteria (i komórka potomna przy podziale) ───── */}
      <group position={BAC}>
        <Bacterium dead={dead} main />
      </group>
      <group ref={daughter} position={BAC} visible={false}>
        <Bacterium dead={dead} main={false} />
      </group>
      <Label position={[BAC[0] + 0.4, BAC[1] + BAC_R + 0.42, 0]}>{bacLabel}</Label>

      {/* ───── wirus: kapsyd z kwasem nukleinowym ───── */}
      <group ref={virus} position={VIR}>
        <group ref={capsid}>
          <Part id="kapsyd" shell anchor={[-0.2, VIR_R * 0.85, 0.25]}>
            <mesh>
              <icosahedronGeometry args={[VIR_R, 0]} />
              <PartMaterial color={C_CAPSID} opacity={0.5} baseGlow={0.1} flatShading />
            </mesh>
          </Part>
        </group>
        <group ref={genome}>
          <Part id="genom" anchor={[0.12, 0, 0.3]}>
            <mesh>
              <tubeGeometry args={[gCurve, 160, 0.03, 6, false]} />
              <PartMaterial color={C_NUCLEIC} baseGlow={0.3} />
            </mesh>
          </Part>
        </group>
      </group>
      <Label position={[VIR[0] - 0.6, VIR[1] + VIR_R + 0.42, 0]}>{virusLabel}</Label>
      {trueScale && (
        <mesh position={VIR} raycast={noRaycast}>
          <torusGeometry args={[0.2, 0.006, 6, 48]} />
          <meshBasicMaterial color="#aeacc4" transparent opacity={0.7} />
        </mesh>
      )}
      {drug && !reproduce && <Label position={[VIR[0] - 0.6, VIR[1] - VIR_R - 0.42, 0]}>lek nie ma w co uderzyć</Label>}

      {/* potomne wiriony */}
      <Part id="kapsyd">
        <instancedMesh ref={kids} args={[undefined, undefined, N_KIDS]} frustumCulled={false} visible={false}>
          <icosahedronGeometry args={[VIR_R, 0]} />
          <PartMaterial color={C_CAPSID} opacity={0.55} baseGlow={0.1} flatShading />
        </instancedMesh>
      </Part>
      <Part id="genom">
        <instancedMesh ref={kidCores} args={[undefined, undefined, N_KIDS]} frustumCulled={false} visible={false} raycast={noRaycast}>
          <sphereGeometry args={[VIR_R * 0.45, 12, 8]} />
          <PartMaterial color={C_NUCLEIC} baseGlow={0.3} />
        </instancedMesh>
      </Part>

      {/* ───── komórka gospodarza (wycinek dużej komórki) ───── */}
      <group ref={host} position={HOST_C} scale={0.001} visible={false}>
        <Part id="gospodarz" shell anchor={[-0.9, HOST_R * 0.93, 0.5]}>
          <mesh>
            <sphereGeometry args={[HOST_R, 64, 40]} />
            <PartMaterial color={C_MEMBRANE} glass opacity={0.2} baseGlow={0.05} iridescence={0} />
          </mesh>
        </Part>
        <HostInside />
      </group>

      {/* ───── antybiotyk ───── */}
      <Part id="antybiotyk" anchor={[-0.2, 1.95, 0.3]}>
        <instancedMesh ref={drugs} args={[undefined, undefined, N_DRUG]} frustumCulled={false} visible={false}>
          <octahedronGeometry args={[0.055, 0]} />
          <PartMaterial color={C_DRUG} baseGlow={0.45} flatShading />
        </instancedMesh>
      </Part>
    </>
  );
}

/** Wnętrze komórki gospodarza przy błonie: jej własne rybosomy (to one zbudują białka wirusa) i ziarnistości cytozolu. */
function HostInside() {
  const pts = useMemo(() => {
    const rnd = seeded(3);
    const out: Vector3[] = [];
    while (out.length < 110) {
      const a = lerp(-0.85, 0.85, rnd());
      const r = HOST_R * lerp(0.55, 0.95, rnd());
      out.push(new Vector3(Math.sin(a) * r, Math.cos(a) * r, lerp(-0.6, 0.6, rnd())));
    }
    return out;
  }, []);
  const ribo = useMemo<Placement[]>(() => pts.slice(0, 40).map((position) => ({ position })), [pts]);
  return (
    <>
      <Beads items={ribo} radius={0.034} color={C_RIBO} baseGlow={0.15} opacity={0.8} />
      <Drift points={pts.slice(40)} color="#c9fff0" size={0.028} opacity={0.4} amplitude={0.05} />
    </>
  );
}

export default function BakteriaAWirusScene() {
  return (
    <SceneCanvas camera={[0, 0.6, 6.7]} target={[0, 0.5, 0]} fov={40} minDistance={2} maxDistance={15} autoRotate={0.12} swing={0.22} focusDistance={3}>
      <Model />
    </SceneCanvas>
  );
}
