/**
 * Bryły wokół nas: siedem brył na stole i doświadczenie „popchnij”.
 *
 * Prostopadłościan, sześcian, graniastosłup (trójkątny), ostrosłup, walec, stożek i kula. Po popchnięciu bryły
 * o płaskich ścianach tylko się przesuwają, a okrągłe się toczą: walec (położony na boku) po prostej, stożek po łuku
 * wokół własnego czubka, kula tam, dokąd ją popchnięto. Wyróżnienie pokazuje dwie rodziny albo same podstawy
 * (graniastosłup i walec – dwie, ostrosłup i stożek – jedna i czubek, kula – żadnej).
 *
 * Elementy (id → YAML `parts`): prostopadloscian, szescian, graniastoslup, ostroslup, walec, stozek, kula.
 * Wartości z `controls` / `state` / `params`:
 *   pchnij   – true: bryły dostają pchnięcie (animacja biegnie raz i zatrzymuje się na końcu)
 *   wyroznij – "nic" | "rodziny" (płaskie ściany kontra okrągłe) | "podstawy"
 *   podpisy  – nazwy pod bryłami (domyślnie true)
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import type { Group } from "three";
import { Part, PartMaterial, SceneCanvas, damp, useScene, useSceneValue } from "../kit";
import { KOLOR, Label, noRaycast, smoothstep } from "./wspolne";

const PLAIN = "#dfe2fb";
const FLAT = KOLOR.cyan; // bryły o płaskich ścianach
const ROUND = KOLOR.sun; // bryły okrągłe
const BASE = KOLOR.lime;

const bool = (v: unknown) => v === true || v === "true" || v === 1;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeOut = (x: number) => 1 - (1 - clamp01(x)) ** 3;

// wymiary i miejsca brył (x, z) na stole
const BOX = { w: 1.15, h: 0.72, d: 0.62, at: [-2.5, -1.25] as const };
const CUBE = { a: 0.72, at: [-0.85, -1.25] as const };
const PRISM = { r: 0.46, h: 0.95, at: [0.8, -1.25] as const };
const PYR = { r: 0.56, h: 0.95, at: [2.45, -1.25] as const };
const CYL = { r: 0.34, h: 0.9, at: [-1.75, 0.35] as const };
const CONE = { r: 0.4, h: 0.95, at: [0.1, 0.45] as const };
const BALL = { r: 0.42, at: [1.55, 0.35] as const };

const CONE_L = Math.hypot(CONE.r, CONE.h); // tworząca stożka = promień koła, po którym się toczy
const CONE_A = Math.atan2(CONE.r, CONE.h); // kąt między osią a tworzącą
const CYL_RUN = 1.25; // jak daleko potoczy się walec
const CONE_TURN = Math.PI * 1.25; // o ile obróci się stożek wokół czubka

/** tor kuli: łagodny łuk w prawo i do przodu */
const ballPath = (u: number): [number, number] => [BALL.at[0] + 0.75 * u + 0.3 * Math.sin(u * Math.PI), BALL.at[1] + 1.1 * u * u + 0.2 * Math.sin(u * Math.PI * 2)];

/** Podstawa bryły – cienka zielona nakładka. */
function Cap({ r, y, seg, rot = 0 }: { r: number; y: number; seg: number; rot?: number }) {
  return (
    <mesh position={[0, y, 0]} rotation-y={rot} raycast={noRaycast}>
      <cylinderGeometry args={[r, r, 0.014, seg]} />
      <meshBasicMaterial color={BASE} toneMapped={false} />
    </mesh>
  );
}

function Model() {
  const scene = useScene();
  const pchnij = bool(useSceneValue<unknown>("pchnij", false));
  const wyroznij = String(useSceneValue<unknown>("wyroznij", "nic"));
  const podpisy = bool(useSceneValue<unknown>("podpisy", true));

  const flatColor = wyroznij === "rodziny" ? FLAT : PLAIN;
  const roundColor = wyroznij === "rodziny" ? ROUND : PLAIN;
  const caps = wyroznij === "podstawy";

  const t = useRef(pchnij ? 1 : 0);
  const gBox = useRef<Group>(null);
  const gCube = useRef<Group>(null);
  const gPrism = useRef<Group>(null);
  const gPyr = useRef<Group>(null);
  const gCyl = useRef<Group>(null);
  const gCylSpin = useRef<Group>(null);
  const gCone = useRef<Group>(null);
  const gConeTilt = useRef<Group>(null);
  const gConeSpin = useRef<Group>(null);
  const gBall = useRef<Group>(null);
  const gTrails = useRef<Group>(null);

  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05);
    // pchnięcie trwa ok. 3 s; cofnięcie – szybki powrót na miejsce
    if (!scene.motion) t.current = pchnij ? 1 : 0;
    else if (pchnij) t.current = Math.min(1, t.current + dt / 3.2);
    else t.current = t.current < 1e-3 ? 0 : damp(t.current, 0, dt, 5);
    const p = t.current;
    const lay = smoothstep(clamp01(p / 0.28)); // kładzenie walca i stożka na boku
    const roll = easeOut((p - 0.28) / 0.72); // toczenie
    const slide = easeOut(p / 0.22) * 0.32; // bryły o płaskich ścianach: krótkie szurnięcie i stop

    gBox.current?.position.set(BOX.at[0], BOX.h / 2, BOX.at[1] + slide);
    gCube.current?.position.set(CUBE.at[0], CUBE.a / 2, CUBE.at[1] + slide);
    gPrism.current?.position.set(PRISM.at[0], PRISM.h / 2, PRISM.at[1] + slide);
    gPyr.current?.position.set(PYR.at[0], PYR.h / 2, PYR.at[1] + slide);

    // walec: kładzie się na boku (oś wzdłuż x) i toczy do przodu po prostej
    if (gCyl.current && gCylSpin.current) {
      const z = CYL_RUN * roll;
      gCyl.current.position.set(CYL.at[0], CYL.h / 2 + (CYL.r - CYL.h / 2) * lay, CYL.at[1] + z);
      gCyl.current.rotation.z = (Math.PI / 2) * lay;
      gCylSpin.current.rotation.y = -z / CYL.r;
    }
    // stożek: kładzie się na tworzącej i toczy po łuku wokół czubka
    if (gCone.current && gConeTilt.current && gConeSpin.current) {
      const phi = CONE_TURN * roll;
      // czubek: w pozycji stojącej nad środkiem podstawy, po położeniu – na stole, w miejscu odsuniętym o wysokość
      gCone.current.position.set(CONE.at[0] - CONE.h * 0.5 * lay, CONE.h * (1 - lay) + 0.012 * lay, CONE.at[1]);
      gCone.current.rotation.y = -phi;
      gConeTilt.current.rotation.z = (Math.PI / 2 + CONE_A) * lay;
      // toczenie bez poślizgu: obrót wokół własnej osi jest przeciwny do obiegu wokół czubka i L/r razy szybszy
      gConeSpin.current.rotation.y = -(phi * CONE_L) / CONE.r;
    }
    // kula: toczy się po łuku
    if (gBall.current) {
      const [x, z] = ballPath(roll);
      gBall.current.position.set(x, BALL.r, z);
      gBall.current.rotation.set((z - BALL.at[1]) / BALL.r, 0, -(x - BALL.at[0]) / BALL.r);
    }
    if (gTrails.current) gTrails.current.visible = p > 0.3;
  });

  const trails = useMemo(() => {
    const cyl: [number, number, number][] = [
      [CYL.at[0], 0.012, CYL.at[1]],
      [CYL.at[0], 0.012, CYL.at[1] + CYL_RUN],
    ];
    const apex: [number, number] = [CONE.at[0] - CONE.h * 0.5, CONE.at[1]];
    const cone: [number, number, number][] = Array.from({ length: 41 }, (_, i) => {
      const a = (CONE_TURN * i) / 40;
      // brzeg podstawy zakreśla łuk o promieniu równym tworzącej, czubek stoi w miejscu
      return [apex[0] + Math.cos(a) * CONE_L, 0.012, apex[1] + Math.sin(a) * CONE_L];
    });
    const ball: [number, number, number][] = Array.from({ length: 31 }, (_, i) => {
      const [x, z] = ballPath(i / 30);
      return [x, 0.012, z];
    });
    return { cyl, cone, ball };
  }, []);

  return (
    <>
      <Part id="prostopadloscian" anchor={[BOX.at[0], BOX.h + 0.12, BOX.at[1]]}>
        <group ref={gBox} position={[BOX.at[0], BOX.h / 2, BOX.at[1]]}>
          <mesh>
            <boxGeometry args={[BOX.w, BOX.h, BOX.d]} />
            <PartMaterial color={flatColor} roughness={0.5} />
          </mesh>
          {caps &&
            [-1, 1].map((s) => (
              <mesh key={s} position={[0, s * (BOX.h / 2 + 0.008), 0]} raycast={noRaycast}>
                <boxGeometry args={[BOX.w, 0.014, BOX.d]} />
                <meshBasicMaterial color={BASE} toneMapped={false} />
              </mesh>
            ))}
        </group>
      </Part>
      <Part id="szescian" anchor={[CUBE.at[0], CUBE.a + 0.12, CUBE.at[1]]}>
        <group ref={gCube} position={[CUBE.at[0], CUBE.a / 2, CUBE.at[1]]}>
          <mesh>
            <boxGeometry args={[CUBE.a, CUBE.a, CUBE.a]} />
            <PartMaterial color={flatColor} roughness={0.5} />
          </mesh>
          {caps &&
            [-1, 1].map((s) => (
              <mesh key={s} position={[0, s * (CUBE.a / 2 + 0.008), 0]} raycast={noRaycast}>
                <boxGeometry args={[CUBE.a, 0.014, CUBE.a]} />
                <meshBasicMaterial color={BASE} toneMapped={false} />
              </mesh>
            ))}
        </group>
      </Part>
      <Part id="graniastoslup" anchor={[PRISM.at[0], PRISM.h + 0.12, PRISM.at[1]]}>
        <group ref={gPrism} position={[PRISM.at[0], PRISM.h / 2, PRISM.at[1]]}>
          <mesh rotation-y={Math.PI / 6}>
            <cylinderGeometry args={[PRISM.r, PRISM.r, PRISM.h, 3]} />
            <PartMaterial color={flatColor} roughness={0.5} flatShading />
          </mesh>
          {caps && (
            <>
              <Cap r={PRISM.r} y={PRISM.h / 2 + 0.008} seg={3} rot={Math.PI / 6} />
              <Cap r={PRISM.r} y={-PRISM.h / 2 - 0.008} seg={3} rot={Math.PI / 6} />
            </>
          )}
        </group>
      </Part>
      <Part id="ostroslup" anchor={[PYR.at[0], PYR.h + 0.12, PYR.at[1]]}>
        <group ref={gPyr} position={[PYR.at[0], PYR.h / 2, PYR.at[1]]}>
          <mesh rotation-y={Math.PI / 4}>
            <coneGeometry args={[PYR.r, PYR.h, 4]} />
            <PartMaterial color={flatColor} roughness={0.5} flatShading />
          </mesh>
          {caps && <Cap r={PYR.r * 1.09} y={-PYR.h / 2 + 0.004} seg={4} rot={Math.PI / 4} />}
        </group>
      </Part>

      <Part id="walec" anchor={[CYL.at[0], CYL.h + 0.12, CYL.at[1]]}>
        <group ref={gCyl} position={[CYL.at[0], CYL.h / 2, CYL.at[1]]}>
          <group ref={gCylSpin}>
            <mesh>
              <cylinderGeometry args={[CYL.r, CYL.r, CYL.h, 48]} />
              <PartMaterial color={roundColor} roughness={0.45} />
            </mesh>
            {/* pasek na boku – widać, że walec się obraca */}
            <mesh position={[CYL.r + 0.004, 0, 0]} raycast={noRaycast}>
              <boxGeometry args={[0.012, CYL.h * 0.86, 0.07]} />
              <meshBasicMaterial color="#2a2850" toneMapped={false} />
            </mesh>
            {caps && (
              <>
                <Cap r={CYL.r} y={CYL.h / 2 + 0.008} seg={48} />
                <Cap r={CYL.r} y={-CYL.h / 2 - 0.008} seg={48} />
              </>
            )}
          </group>
        </group>
      </Part>
      <Part id="stozek" anchor={[CONE.at[0], CONE.h + 0.12, CONE.at[1]]}>
        {/* początek grupy = czubek stożka */}
        <group ref={gCone} position={[CONE.at[0], CONE.h, CONE.at[1]]}>
          <group ref={gConeTilt}>
            <group ref={gConeSpin}>
              <mesh position={[0, -CONE.h / 2, 0]}>
                <coneGeometry args={[CONE.r, CONE.h, 48]} />
                <PartMaterial color={roundColor} roughness={0.45} />
              </mesh>
              <mesh position={[CONE.r * 0.5 + 0.004, -CONE.h / 2, 0]} rotation-z={CONE_A} raycast={noRaycast}>
                <boxGeometry args={[0.012, CONE.h * 0.8, 0.06]} />
                <meshBasicMaterial color="#2a2850" toneMapped={false} />
              </mesh>
              {caps && <Cap r={CONE.r * 1.09} y={-CONE.h + 0.004} seg={48} />}
            </group>
          </group>
        </group>
      </Part>
      <Part id="kula" anchor={[BALL.at[0], BALL.r * 2 + 0.12, BALL.at[1]]}>
        <group ref={gBall} position={[BALL.at[0], BALL.r, BALL.at[1]]}>
          <mesh>
            <sphereGeometry args={[BALL.r, 48, 32]} />
            <PartMaterial color={roundColor} roughness={0.45} />
          </mesh>
          {/* obręcz – widać, że kula się obraca */}
          <mesh rotation-x={Math.PI / 2} raycast={noRaycast}>
            <torusGeometry args={[BALL.r + 0.002, 0.012, 8, 48]} />
            <meshBasicMaterial color="#2a2850" toneMapped={false} />
          </mesh>
        </group>
      </Part>

      {/* ślady toczenia: prosta, łuk, dowolna krzywa */}
      <group ref={gTrails} visible={false}>
        <Line points={trails.cyl} color={ROUND} lineWidth={2} dashed dashSize={0.12} gapSize={0.08} transparent opacity={0.8} />
        <Line points={trails.cone} color={ROUND} lineWidth={2} dashed dashSize={0.12} gapSize={0.08} transparent opacity={0.8} />
        <Line points={trails.ball} color={ROUND} lineWidth={2} dashed dashSize={0.12} gapSize={0.08} transparent opacity={0.8} />
      </group>

      {/* podpisy tylnego rzędu stoją na dwóch wysokościach – na telefonie długie nazwy nie nachodzą na siebie */}
      {podpisy && !pchnij && (
        <>
          <Label position={[BOX.at[0], BOX.h + 0.28, BOX.at[1]]} size={11} color={KOLOR.muted}>
            prostopadłościan
          </Label>
          <Label position={[CUBE.at[0], CUBE.a + 0.62, CUBE.at[1]]} size={11} color={KOLOR.muted}>
            sześcian
          </Label>
          <Label position={[PRISM.at[0], PRISM.h + 0.28, PRISM.at[1]]} size={11} color={KOLOR.muted}>
            graniastosłup
          </Label>
          <Label position={[PYR.at[0], PYR.h + 0.5, PYR.at[1]]} size={11} color={KOLOR.muted}>
            ostrosłup
          </Label>
          <Label position={[CYL.at[0], 0.02, CYL.at[1] + CYL.r + 0.3]} size={11} color={KOLOR.muted}>
            walec
          </Label>
          <Label position={[CONE.at[0], 0.02, CONE.at[1] + CONE.r + 0.3]} size={11} color={KOLOR.muted}>
            stożek
          </Label>
          <Label position={[BALL.at[0], 0.02, BALL.at[1] + BALL.r + 0.3]} size={11} color={KOLOR.muted}>
            kula
          </Label>
        </>
      )}

      <mesh rotation-x={-Math.PI / 2} position={[0, -0.006, 0.4]} raycast={noRaycast}>
        <circleGeometry args={[5, 64]} />
        <meshBasicMaterial color="#5b8cff" transparent opacity={0.07} depthWrite={false} toneMapped={false} />
      </mesh>
    </>
  );
}

export default function RodzinyBrylScene() {
  return (
    <SceneCanvas camera={[0.5, 4.6, 7.4]} target={[0, 0.35, 0.2]} fov={40} minDistance={3} maxDistance={18} autoRotate={0.08} swing={0.22} focusDistance={4.2} maxPolarAngle={1.5}>
      <Model />
    </SceneCanvas>
  );
}
