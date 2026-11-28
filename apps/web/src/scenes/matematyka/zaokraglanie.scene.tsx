/**
 * Zaokrąglanie jako „toczenie się” kulki.
 *
 * Tor ma dołki (doliny) przy pełnych dziesiątkach (albo setkach, tysiącach), a górki – dokładnie w połowie,
 * np. przy 345. Kulka położona przy danej liczbie stacza się do najbliższej doliny – to jest zaokrąglenie.
 * Z samego szczytu (…5) kulka mogłaby stoczyć się w obie strony; umawiamy się, że wtedy toczy się w prawo (w górę).
 *
 * Elementy (id → YAML `parts`): kulka, dolina, szczyt.
 * Stan: liczba, do (10 | 100 | 1000 – do czego zaokrąglamy), pusc (kulka się toczy).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { ExtrudeGeometry, InstancedMesh, Object3D, Shape, type Group } from "three";
import { Part, PartMaterial, SceneCanvas, useFitScale, useScene, useSceneValue } from "../kit";
import { KOLOR, Label, fmt, noRaycast } from "./wspolne";

const P = 3.2; // długość jednego „okresu” toru (od doliny do doliny) w jednostkach sceny
const A = 1.15; // wysokość górki
const DEPTH = 1.5; // szerokość toru (z)
const R_BALL = 0.3;
const PERIODS = 10; // tor obejmuje 10 okresów: 0 … 10 · R

const heightAt = (x: number) => (A * (1 - Math.cos((2 * Math.PI * x) / P))) / 2;
const slopeAt = (x: number) => ((A * Math.PI) / P) * Math.sin((2 * Math.PI * x) / P);

function Track() {
  const geo = useMemo(() => {
    const s = new Shape();
    const N = PERIODS * 64;
    const L = PERIODS * P;
    s.moveTo(0, -0.45);
    s.lineTo(0, heightAt(0));
    for (let i = 1; i <= N; i++) {
      const x = (i / N) * L;
      s.lineTo(x, heightAt(x));
    }
    s.lineTo(L, -0.45);
    s.lineTo(0, -0.45);
    const g = new ExtrudeGeometry(s, { depth: DEPTH, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 4 });
    g.translate(0, 0, -DEPTH / 2);
    return g;
  }, []);
  const edge = useMemo(() => {
    const pts: [number, number, number][] = [];
    const N = PERIODS * 64;
    for (let i = 0; i <= N; i++) {
      const x = (i / N) * PERIODS * P;
      pts.push([x, heightAt(x) + 0.055, DEPTH / 2 + 0.03]);
    }
    return pts;
  }, []);
  return (
    <group>
      <mesh geometry={geo} raycast={noRaycast}>
        <meshPhysicalMaterial color="#231a5c" roughness={0.32} metalness={0.15} clearcoat={0.8} clearcoatRoughness={0.25} />
      </mesh>
      <Line points={edge} color={KOLOR.lime} lineWidth={2.5} transparent opacity={0.9} />
      <Line points={edge.map(([x, y]) => [x, y, -DEPTH / 2 - 0.03] as [number, number, number])} color={KOLOR.violet} lineWidth={1.5} transparent opacity={0.6} />
    </group>
  );
}

/** Kreski podziałki na przedniej krawędzi toru: co 1/10 okresu, dłuższe przy górkach i dolinach. */
function Ticks() {
  const ref = useRef<InstancedMesh>(null);
  const n = PERIODS * 10 + 1;
  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new Object3D();
    for (let i = 0; i < n; i++) {
      const x = (i / 10) * P;
      const big = i % 10 === 0 ? 2.2 : i % 5 === 0 ? 1.6 : 1;
      o.position.set(x, heightAt(x) - 0.12 * big + 0.04, DEPTH / 2 + 0.06);
      o.scale.set(1, big, 1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  }, [n]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, n]} raycast={noRaycast}>
      <boxGeometry args={[0.035, 0.24, 0.02]} />
      <meshBasicMaterial color="#f4f2ff" transparent opacity={0.75} />
    </instancedMesh>
  );
}

function Rolling() {
  const scene = useScene();
  const R = [10, 100, 1000].includes(Number(useSceneValue("do", 10))) ? Number(useSceneValue("do", 10)) : 10;
  const max = R * PERIODS;
  const liczba = Math.min(max, Math.max(0, Math.round(Number(useSceneValue("liczba", 347 % max)) || 0)));
  const pusc = !!useSceneValue("pusc", false);

  const toX = (v: number) => (v / R) * P;

  const shift = useRef<Group>(null);
  const ball = useRef<Group>(null);
  const ballMesh = useRef<Group>(null);
  const phys = useRef({ x: toX(liczba), v: 0, wait: 0.5, settled: false, angle: 0 });
  const [settled, setSettled] = useState(false);

  const k = Math.min(PERIODS - 1, Math.floor(liczba / R)); // „dziesiątka”, w której leży liczba
  const nearest = Math.round(liczba / R) * R; // zaokrąglenie (…5 → w górę)
  const peak = (k + 0.5) * R;

  // nowa liczba albo nowy krok → kulka wraca na miejsce
  useEffect(() => {
    phys.current = { x: toX(liczba), v: 0, wait: 0.55, settled: false, angle: phys.current.angle };
    setSettled(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liczba, R, pusc, scene.step]);

  useFrame((_, dt) => {
    const st = phys.current;
    const step = Math.min(dt, 1 / 30);
    if (pusc && !st.settled) {
      if (scene.motion === 0) {
        st.x = toX(nearest);
        st.v = 0;
      } else if (st.wait > 0) st.wait -= step;
      else {
        // na samym szczycie kulka stoi w miejscu – umowa: popychamy ją w prawo
        const onPeak = Math.abs(((st.x / P) % 1) - 0.5) < 1e-6 && Math.abs(st.v) < 1e-6;
        if (onPeak) st.v = 0.12;
        for (let i = 0; i < 4; i++) {
          const h = step / 4;
          const s = slopeAt(st.x);
          const acc = (-16 * s) / (1 + s * s) - 3.2 * st.v;
          st.v += acc * h;
          st.x += st.v * h;
        }
        st.x = Math.min(PERIODS * P, Math.max(0, st.x));
      }
      const target = toX(nearest);
      if (Math.abs(st.x - target) < 0.02 && Math.abs(st.v) < 0.08) {
        st.x = target;
        st.v = 0;
        st.settled = true;
        setSettled(true);
      }
    }
    // kulka na powierzchni toru (przesunięta wzdłuż normalnej o promień)
    const s = slopeAt(st.x);
    const nlen = Math.sqrt(1 + s * s);
    const bx = st.x - (s / nlen) * R_BALL;
    const by = heightAt(st.x) + (1 / nlen) * R_BALL;
    ball.current?.position.set(bx, by, 0);
    st.angle -= (st.v * step) / R_BALL;
    if (ballMesh.current) ballMesh.current.rotation.z = st.angle;
    // tor przesuwa się tak, żeby bieżąca „dziesiątka” była na środku
    const g = shift.current;
    if (g) {
      const goal = -toX((k + 0.5) * R);
      g.position.x += (goal - g.position.x) * (scene.motion ? Math.min(1, dt * 3) : 1);
    }
  });

  const valleys = [k - 1, k, k + 1, k + 2].filter((i) => i >= 0 && i <= PERIODS);
  const fit = useFitScale(9.5, 8.2);

  return (
    <group scale={fit}>
      <group ref={shift} position={[-toX((k + 0.5) * R), -0.3, 0]}>
        <Track />
        <Ticks />
        <Part id="dolina" anchor={[toX(nearest), 0.15, DEPTH / 2 + 0.2]}>
          {Array.from({ length: PERIODS + 1 }, (_, i) => (
            <mesh key={i} position={[i * P, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.2, 0.05, 10, 40]} />
              <PartMaterial color={KOLOR.mint} baseGlow={0.5} />
            </mesh>
          ))}
        </Part>
        <Part id="szczyt" anchor={[toX(peak), A + 0.75, 0]}>
          {Array.from({ length: PERIODS }, (_, i) => (
            <group key={i} position={[(i + 0.5) * P, A, -DEPTH / 2 + 0.25]}>
              <mesh position={[0, 0.35, 0]}>
                <cylinderGeometry args={[0.018, 0.018, 0.7, 8]} />
                <PartMaterial color="#f4f2ff" baseGlow={0.2} />
              </mesh>
              <mesh position={[0.16, 0.6, 0]}>
                <boxGeometry args={[0.3, 0.18, 0.02]} />
                <PartMaterial color={KOLOR.pink} baseGlow={0.4} />
              </mesh>
            </group>
          ))}
        </Part>
        <group ref={ball} position={[toX(liczba), heightAt(toX(liczba)) + R_BALL, 0]}>
          <Part id="kulka" anchor={[0, 0.62, 0]}>
            <group ref={ballMesh}>
              <mesh>
                <sphereGeometry args={[R_BALL, 48, 32]} />
                <PartMaterial color={KOLOR.sun} baseGlow={0.3} roughness={0.15} clearcoat={1} />
              </mesh>
              {/* pasek na kulce – widać, że się toczy */}
              <mesh rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[R_BALL * 1.005, 0.035, 10, 48]} />
                <PartMaterial color={KOLOR.pink} baseGlow={0.35} />
              </mesh>
            </group>
          </Part>
        </group>
        {valleys.map((i) => (
          <Label key={`v${i}`} position={[i * P, -0.62, DEPTH / 2 + 0.3]} size={i * R === nearest && settled ? 26 : 19} color={i * R === nearest && settled ? KOLOR.mint : KOLOR.text}>
            {fmt(i * R)}
          </Label>
        ))}
        {valleys
          .filter((i) => i < PERIODS)
          .map((i) => (
            <Label key={`p${i}`} position={[(i + 0.5) * P, A + 1.05, -DEPTH / 2 + 0.25]} size={13} color={KOLOR.pink}>
              {fmt((i + 0.5) * R)}
            </Label>
          ))}
      </group>
      <Label position={[0, 2.75, 0]}>
        <div style={{ fontSize: 40, fontWeight: 700 }}>
          <span style={{ color: KOLOR.sun }}>{fmt(liczba)}</span>
          <span style={{ color: KOLOR.muted, opacity: settled ? 1 : 0.35, transition: "opacity .4s" }}> ≈ </span>
          <span style={{ color: KOLOR.mint, opacity: settled ? 1 : 0, transition: "opacity .4s" }}>{fmt(nearest)}</span>
        </div>
        <div style={{ fontSize: 13, marginTop: 6, fontFamily: "var(--font-body)", fontWeight: 600, color: KOLOR.muted }}>
          zaokrąglamy do {R === 10 ? "dziesiątek" : R === 100 ? "setek" : "tysięcy"}
          {liczba % R === R / 2 ? " · kulka na szczycie: umowa – w prawo" : ""}
        </div>
      </Label>
    </group>
  );
}

export default function Zaokraglanie() {
  return (
    <SceneCanvas camera={[0.4, 3.2, 7.6]} target={[0, 0.5, 0]} fov={40} minDistance={2.5} maxDistance={16} autoRotate={0.15} swing={0.3} focusDistance={3.6} maxPolarAngle={1.5}>
      <Rolling />
    </SceneCanvas>
  );
}
