/**
 * Pizza – ułamek jako część całości (3D).
 *
 * Pizzę kroimy na `d` równych kawałków (mianownik), `n` kawałków bierzemy (licznik) – wysuwają się do przodu.
 * Pizza sama obraca się tak, żeby wzięte kawałki były zawsze z przodu.
 *
 * Elementy (id → YAML `parts`): wziete (wzięte kawałki), reszta (kawałki, które zostały), calosc (deska – cała pizza).
 * Stan: d (1–12), n (0–d), slownie (podpis słowny ułamka, domyślnie tak).
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils, type Group } from "three";
import { Part, PartMaterial, SceneCanvas, useFitScale, useScene, useSceneValue, type Vec3 } from "../kit";
import { KOLOR, Label } from "./wspolne";
import { PizzaSlice, makeToppings, ulamekSlownie, type Topping } from "./pizza-wspolne";

const R = 1.5;
const OUT = 0.8; // jak daleko wysuwa się wzięty kawałek

function Slice({ i, d, taken, toppings, offs }: { i: number; d: number; taken: boolean; toppings: Topping[]; offs: { current: number[] } }) {
  const ref = useRef<Group>(null);
  const scene = useScene();
  const a0 = (i * 2 * Math.PI) / d;
  const a1 = a0 + (2 * Math.PI) / d;
  const mid = (a0 + a1) / 2;
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const o = offs.current;
    const target = taken ? OUT : 0;
    o[i] = scene.motion ? MathUtils.damp(o[i] ?? 0, target, 5, dt) : target;
    const k = o[i]! + (d > 1 ? 0.035 : 0); // szczelina po cięciu
    g.position.set(Math.cos(mid) * k, o[i]! * 0.28, -Math.sin(mid) * k);
  });
  return (
    <group ref={ref}>
      <PizzaSlice R={R} a0={a0} a1={a1} toppings={toppings} />
    </group>
  );
}

function Fraction({ n, d, slownie, hiN, hiD }: { n: number; d: number; slownie: boolean; hiN: boolean; hiD: boolean }) {
  const glow = (c: string, on: boolean) => (on ? `0 0 18px ${c}, 0 2px 14px rgba(0,0,0,.9)` : undefined);
  return (
    <Label position={[0, 1.85, -0.3]}>
      <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", fontSize: 44, fontWeight: 700, lineHeight: 1 }}>
        <span style={{ color: KOLOR.lime, textShadow: glow(KOLOR.lime, hiN), transform: hiN ? "scale(1.2)" : undefined, transition: "transform .3s" }}>{n}</span>
        <span style={{ width: 62, height: 5, borderRadius: 3, background: "#f4f2ff", margin: "6px 0" }} />
        <span style={{ color: KOLOR.cyan, textShadow: glow(KOLOR.cyan, hiD), transform: hiD ? "scale(1.2)" : undefined, transition: "transform .3s" }}>{d}</span>
      </div>
      {slownie && <div style={{ fontSize: 15, marginTop: 8, fontFamily: "var(--font-body)", fontWeight: 700, color: KOLOR.text }}>{ulamekSlownie(n, d)}</div>}
    </Label>
  );
}

function Pizza() {
  const scene = useScene();
  const d = Math.min(12, Math.max(1, Math.round(Number(useSceneValue("d", 4)) || 1)));
  const n = Math.min(d, Math.max(0, Math.round(Number(useSceneValue("n", 1)) || 0)));
  const slownie = useSceneValue<boolean>("slownie", true) !== false;
  const toppings = useMemo(() => makeToppings(7, R), []);
  const offs = useRef<number[]>([]);
  const lastD = useRef(d);
  if (lastD.current !== d) {
    offs.current = [];
    lastD.current = d;
  }

  // obracamy pizzę tak, żeby środek wziętych kawałków był z przodu (kierunek +z)
  const spin = useRef<Group>(null);
  const goal = useRef(-Math.PI / 2 - (Math.max(n, 1) * Math.PI) / d);
  if (n > 0) goal.current = -Math.PI / 2 - (n * Math.PI) / d;
  useFrame((_, dt) => {
    const g = spin.current;
    if (!g) return;
    let diff = goal.current - g.rotation.y;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    g.rotation.y += scene.motion ? diff * Math.min(1, dt * 3) : diff;
  });

  const mTaken = (n * Math.PI) / d;
  const mRest = ((n + d) * Math.PI) / d;
  const dir = (a: number, r: number, y: number): Vec3 => [Math.cos(a) * r, y, -Math.sin(a) * r];
  const selected = scene.active ?? scene.focus;
  const fit = useFitScale(5.4, 6.6);

  return (
    <group scale={fit}>
      <Part id="calosc" anchor={[R + 0.45, 0.05, -0.4]}>
        <mesh position={[0, -0.07, 0]}>
          <cylinderGeometry args={[R + 0.32, R + 0.36, 0.1, 72]} />
          <PartMaterial color="#7a4b2a" roughness={0.75} clearcoat={0.2} baseGlow={0.03} />
        </mesh>
        <mesh position={[R + 0.55, -0.07, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.7, 0.1, 0.32]} />
          <PartMaterial color="#7a4b2a" roughness={0.75} clearcoat={0.2} baseGlow={0.03} />
        </mesh>
      </Part>
      <group ref={spin} rotation={[0, goal.current, 0]}>
        <Part id="wziete" anchor={dir(mTaken, R * 0.55 + OUT, 0.6)}>
          {Array.from({ length: n }, (_, i) => (
            <Slice key={`${d}-${i}-w`} i={i} d={d} taken toppings={toppings} offs={offs} />
          ))}
        </Part>
        <Part id="reszta" anchor={dir(mRest, R * 0.5, 0.45)}>
          {Array.from({ length: d - n }, (_, k) => (
            <Slice key={`${d}-${n + k}-r`} i={n + k} d={d} taken={false} toppings={toppings} offs={offs} />
          ))}
        </Part>
      </group>
      <Fraction n={n} d={d} slownie={slownie} hiN={selected === "wziete"} hiD={selected === "calosc" || selected === "reszta"} />
    </group>
  );
}

export default function PizzaScene() {
  return (
    <SceneCanvas camera={[0, 4.6, 5.6]} target={[0, 0.75, 0.2]} fov={40} minDistance={2.2} maxDistance={14} autoRotate={0.2} swing={0.35} focusDistance={3.4} maxPolarAngle={1.42}>
      <Pizza />
    </SceneCanvas>
  );
}
