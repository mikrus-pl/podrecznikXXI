/**
 * Podział pizzy – ułamek jako wynik dzielenia (3D).
 *
 * `pizze` pizz dzielimy sprawiedliwie między `osoby` osób: każdą pizzę kroimy na tyle kawałków, ile jest osób,
 * i każdej osobie dajemy po jednym kawałku z każdej pizzy. Na talerzu każdej osoby kawałki układają się
 * obok siebie – razem tworzą ułamek pizzy: 3 : 4 = 3/4.
 *
 * Elementy (id → YAML `parts`): pizze (deski z pizzami), talerze, porcja (porcja pierwszej osoby).
 * Stan: pizze (1–5), osoby (2–6), rozdaj (kawałki lecą na talerze).
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { type Group } from "three";
import { Part, PartMaterial, SceneCanvas, useFitScale, useScene, useSceneValue, type Vec3 } from "../kit";
import { KOLOR, Label, easeInOut } from "./wspolne";
import { PizzaSlice, makeToppings, ulamekSlownie, type Topping } from "./pizza-wspolne";

const R = 0.85;
const STEP = 2.1;
const Z_PIZZA = -1.55;
const Z_PLATE = 1.75;
const IMIONA = ["Ola", "Kuba", "Zosia", "Tymek", "Ania", "Staś"];

const pizzaPos = (p: number, a: number): Vec3 => [(p - (a - 1) / 2) * STEP, 0, Z_PIZZA];
const platePos = (k: number, b: number): Vec3 => [(k - (b - 1) / 2) * STEP, 0.06, Z_PLATE];

interface Flight {
  time: number;
  prog: number[];
}

function FlyingSlice({ p, k, a, b, rozdaj, toppings, flight }: { p: number; k: number; a: number; b: number; rozdaj: boolean; toppings: Topping[]; flight: { current: Flight } }) {
  const ref = useRef<Group>(null);
  const scene = useScene();
  const a0 = (k * 2 * Math.PI) / b;
  const a1 = a0 + (2 * Math.PI) / b;
  const mid = (a0 + a1) / 2;
  const idx = p * b + k;
  // na talerzu kawałek z p-tej pizzy zajmuje p-te miejsce; gdy kawałków jest więcej niż b – kładziemy je piętro wyżej
  const turn = ((p % b) - k) * ((2 * Math.PI) / b);
  const layer = Math.floor(p / b);
  const delay = p * 0.75 + k * 0.1;
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const f = flight.current;
    let pr = f.prog[idx] ?? 0;
    if (!scene.motion) pr = rozdaj ? 1 : 0;
    else if (rozdaj) pr = f.time > delay ? Math.min(1, pr + dt / 0.95) : pr;
    else pr = Math.max(0, pr - dt / 0.6);
    f.prog[idx] = pr;
    const e = easeInOut(pr);
    const from = pizzaPos(p, a);
    const to = platePos(k, b);
    const gapA = 0.035;
    const newMid = mid + turn;
    const sx = from[0] + Math.cos(mid) * gapA;
    const sz = from[2] - Math.sin(mid) * gapA;
    const tx = to[0] + Math.cos(newMid) * gapA;
    const tz = to[2] - Math.sin(newMid) * gapA;
    g.position.set(sx + (tx - sx) * e, from[1] + (to[1] + 0.04 + layer * 0.17 - from[1]) * e + Math.sin(Math.PI * e) * 1.3, sz + (tz - sz) * e);
    g.rotation.y = turn * e;
  });
  return (
    <group ref={ref}>
      <PizzaSlice R={R} a0={a0} a1={a1} toppings={toppings} h={0.1} />
    </group>
  );
}

function Sharing() {
  const scene = useScene();
  const a = Math.min(5, Math.max(1, Math.round(Number(useSceneValue("pizze", 3)) || 1)));
  const b = Math.min(6, Math.max(2, Math.round(Number(useSceneValue("osoby", 4)) || 2)));
  const rozdaj = !!useSceneValue("rozdaj", false);
  const tops = useMemo(() => Array.from({ length: 5 }, (_, i) => makeToppings(11 + i * 7, R, 14)), []);
  const flight = useRef<Flight>({ time: 0, prog: [] });
  const key = `${a}-${b}`;
  const lastKey = useRef(key);
  if (lastKey.current !== key) {
    flight.current = { time: 0, prog: [] };
    lastKey.current = key;
  }
  const lastRozdaj = useRef(rozdaj);
  if (lastRozdaj.current !== rozdaj) {
    if (rozdaj) flight.current.time = 0;
    lastRozdaj.current = rozdaj;
  }
  useFrame((_, dt) => {
    flight.current.time += dt;
  });

  const fit = useFitScale(Math.max(a, b) * STEP + 0.5, 9.3);
  const selected = scene.active ?? scene.focus;

  return (
    <group scale={fit}>
      <Part id="pizze" anchor={[pizzaPos(a - 1, a)[0] + R + 0.2, 0.3, Z_PIZZA]}>
        {Array.from({ length: a }, (_, p) => (
          <mesh key={p} position={[pizzaPos(p, a)[0], -0.06, Z_PIZZA]}>
            <cylinderGeometry args={[R + 0.2, R + 0.24, 0.08, 56]} />
            <PartMaterial color="#7a4b2a" roughness={0.75} clearcoat={0.2} baseGlow={0.03} />
          </mesh>
        ))}
      </Part>
      <Part id="talerze" anchor={[platePos(b - 1, b)[0] + R + 0.2, 0.25, Z_PLATE]}>
        {Array.from({ length: b }, (_, k) => (
          <group key={k} position={[platePos(k, b)[0], 0, Z_PLATE]}>
            <mesh>
              <cylinderGeometry args={[R + 0.22, R + 0.12, 0.06, 64]} />
              <PartMaterial color="#e9e6ff" roughness={0.25} clearcoat={1} baseGlow={0.05} />
            </mesh>
            <mesh position={[0, 0.035, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[R + 0.2, 0.03, 8, 64]} />
              <PartMaterial color="#c9c3f5" roughness={0.3} baseGlow={0.05} />
            </mesh>
          </group>
        ))}
      </Part>
      {Array.from({ length: a }, (_, p) =>
        Array.from({ length: b }, (_, k) => {
          const slice = <FlyingSlice key={`${key}-${p}-${k}`} p={p} k={k} a={a} b={b} rozdaj={rozdaj} toppings={tops[p]!} flight={flight} />;
          return k === 0 ? (
            <Part key={`${key}-${p}-${k}`} id="porcja" anchor={p === 0 ? [platePos(0, b)[0], 0.75, Z_PLATE + 0.3] : undefined}>
              {slice}
            </Part>
          ) : (
            slice
          );
        }),
      )}
      {Array.from({ length: b }, (_, k) => (
        <Label key={k} position={[platePos(k, b)[0], 0, Z_PLATE + R + 0.85]} size={14}>
          <div style={{ fontFamily: "var(--font-body)", fontWeight: 700, color: KOLOR.muted }}>{IMIONA[k]}</div>
          <div
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
              fontSize: 22,
              fontWeight: 700,
              marginTop: 4,
              opacity: rozdaj ? 1 : 0,
              transition: "opacity .5s",
              transitionDelay: rozdaj ? `${a * 0.75 + 0.6}s` : "0s",
              textShadow: k === 0 && selected === "porcja" ? `0 0 16px ${KOLOR.lime}` : undefined,
            }}
          >
            <span style={{ color: KOLOR.lime }}>{a}</span>
            <span style={{ width: 26, height: 3, background: "#f4f2ff", borderRadius: 2, margin: "3px 0" }} />
            <span style={{ color: KOLOR.cyan }}>{b}</span>
          </div>
        </Label>
      ))}
      <Label position={[0, 0.4, Z_PIZZA - 1.7]}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 700 }}>
          <span>
            <span style={{ color: KOLOR.lime }}>{a}</span>
            <span style={{ color: KOLOR.muted }}> : </span>
            <span style={{ color: KOLOR.cyan }}>{b}</span>
          </span>
          <span style={{ color: KOLOR.muted, opacity: rozdaj ? 1 : 0.25 }}>=</span>
          <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", fontSize: 30, lineHeight: 1, opacity: rozdaj ? 1 : 0.25, transition: "opacity .5s" }}>
            <span style={{ color: KOLOR.lime }}>{a}</span>
            <span style={{ width: 36, height: 4, background: "#f4f2ff", borderRadius: 2, margin: "4px 0" }} />
            <span style={{ color: KOLOR.cyan }}>{b}</span>
          </span>
        </div>
        <div style={{ fontSize: 14, marginTop: 8, fontFamily: "var(--font-body)", fontWeight: 600, color: KOLOR.muted }}>
          {a} {a === 1 ? "pizza" : a < 5 ? "pizze" : "pizz"} dla {b} osób – każda dostaje {ulamekSlownie(a, b)} pizzy
        </div>
      </Label>
    </group>
  );
}

export default function PodzialPizzy() {
  return (
    <SceneCanvas camera={[0, 7.4, 5.6]} target={[0, 0, 0.3]} fov={40} minDistance={2.5} maxDistance={18} autoRotate={0.15} swing={0.25} focusDistance={3.6} maxPolarAngle={1.35}>
      <Sharing />
    </SceneCanvas>
  );
}
