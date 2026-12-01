/**
 * Pizza – ułamek jako część całości (3D).
 *
 * Pizzę kroimy na `d` równych kawałków (mianownik), `n` kawałków bierzemy (licznik) – wysuwają się do przodu.
 * Pizza sama obraca się tak, żeby wzięte kawałki były zawsze z przodu.
 *
 * Elementy (id → YAML `parts`): wziete (wzięte kawałki), reszta (kawałki, które zostały), calosc (deska – cała pizza).
 * Stan: d (1–12), n (0–d), slownie (podpis słowny ułamka, domyślnie tak), ulamek (czy pokazywać zapis ułamka,
 * domyślnie tak), akcent („licznik” albo „mianownik” – która liczba w zapisie ma się wyróżnić).
 *
 * Kadr: w tej scenie zawsze ma być widać całą pizzę i zapis ułamka naraz – o tym jest ułamek. Dlatego kroki
 * przewodnika nie powinny używać `focus` (kamera leciałaby do elementu, a reszta modelu by przygasła): liczbę,
 * o której mówi krok, wyróżnia `akcent` w `state`, a kamera zostaje w kadrze początkowym. Gdyby ktoś jednak użył
 * `focus`, kamera odsunie się (`focusDistance`), zamiast uciąć pizzę.
 */
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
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

const BOARD = R + 0.36; // promień deski

/**
 * Jak daleko do tyłu (od środka) sięga model: zwykle to brzeg deski, ale gdy wzięte kawałki rozchodzą się także
 * do tyłu (ponad połowa pizzy), wysuwają się poza deskę. Kąt liczymy od kierunku „do widza”, bo pizza zawsze
 * obraca się środkiem wziętych kawałków do przodu.
 */
function backReach(n: number, d: number): number {
  let reach = BOARD;
  for (let i = 0; i < n; i++) {
    const t = Math.abs(((i + 0.5) * 2 * Math.PI) / d - (n * Math.PI) / d); // 0 = z przodu, π = z tyłu
    const edge = t + Math.PI / d >= Math.PI ? 1 : -Math.cos(t + Math.PI / d);
    reach = Math.max(reach, R * edge - OUT * Math.cos(t));
  }
  return reach;
}

/**
 * Zapis ułamka nad pizzą. Stoi za modelem: dół podpisu jest przypięty do punktu tuż nad tylnym brzegiem deski
 * (albo nad kawałkami, które wysunęły się do tyłu), więc podpis nie zachodzi na pizzę – także na telefonie, gdzie
 * model jest mniejszy, a napis nie maleje razem z nim. Na wąskim płótnie cyfry są trochę mniejsze, żeby zapis
 * zmieścił się nad modelem.
 */
function Fraction({ n, d, slownie, hiN, hiD }: { n: number; d: number; slownie: boolean; hiN: boolean; hiD: boolean }) {
  const scene = useScene();
  const narrow = useThree((s) => s.size.width < 420 || s.size.height < 360);
  const size = narrow ? 34 : 44;
  const glow = (c: string, on: boolean) => (on ? `0 0 18px ${c}, 0 2px 14px rgba(0,0,0,.9)` : undefined);
  const reach = backReach(n, d);
  const y = reach > BOARD ? 0.66 : 0.42; // wysunięte kawałki są też uniesione
  const pin = useRef<Group>(null);
  useFrame((_, dt) => {
    const g = pin.current;
    if (!g) return;
    // podpis odsuwa się razem z kawałkami, nie skokiem
    g.position.z = scene.motion ? MathUtils.damp(g.position.z, -reach, 5, dt) : -reach;
    g.position.y = scene.motion ? MathUtils.damp(g.position.y, y, 5, dt) : y;
  });
  return (
    <group ref={pin} position={[0, 0.42, -BOARD]}>
      <Label position={[0, 0, 0]} style={{ transform: "translateY(-50%)" }}>
        <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", fontSize: size, fontWeight: 700, lineHeight: 1 }}>
          <span style={{ color: KOLOR.lime, textShadow: glow(KOLOR.lime, hiN), transform: hiN ? "scale(1.2)" : undefined, transition: "transform .3s" }}>{n}</span>
          <span style={{ width: size * 1.4, height: narrow ? 4 : 5, borderRadius: 3, background: "#f4f2ff", margin: narrow ? "5px 0" : "6px 0" }} />
          <span style={{ color: KOLOR.cyan, textShadow: glow(KOLOR.cyan, hiD), transform: hiD ? "scale(1.2)" : undefined, transition: "transform .3s" }}>{d}</span>
        </div>
        {slownie && <div style={{ fontSize: narrow ? 14 : 15, marginTop: narrow ? 6 : 8, fontFamily: "var(--font-body)", fontWeight: 700, color: KOLOR.text }}>{ulamekSlownie(n, d)}</div>}
      </Label>
    </group>
  );
}

function Pizza() {
  const scene = useScene();
  const d = Math.min(12, Math.max(1, Math.round(Number(useSceneValue("d", 4)) || 1)));
  const n = Math.min(d, Math.max(0, Math.round(Number(useSceneValue("n", 1)) || 0)));
  const slownie = useSceneValue<boolean>("slownie", true) !== false;
  const zapis = useSceneValue<boolean>("ulamek", true) !== false;
  const akcent = useSceneValue<string>("akcent", "");
  const toppings = useMemo(() => makeToppings(7, R), []);
  const offs = useRef<number[]>([]);
  const lastD = useRef(d);
  if (lastD.current !== d) {
    offs.current = [];
    lastD.current = d;
  }

  // Obracamy pizzę tak, żeby środek wziętych kawałków był z przodu (kierunek +z). Wzięte i pozostałe kawałki mają
  // osobne grupy (każda w swoim <Part>), które kręcą się razem – o ten sam kąt.
  const spinTaken = useRef<Group>(null);
  const spinRest = useRef<Group>(null);
  const goal = useRef(-Math.PI / 2 - (Math.max(n, 1) * Math.PI) / d);
  if (n > 0) goal.current = -Math.PI / 2 - (n * Math.PI) / d;
  const angle = useRef(goal.current);
  useFrame((_, dt) => {
    let diff = goal.current - angle.current;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    angle.current += scene.motion ? diff * Math.min(1, dt * 3) : diff;
    if (spinTaken.current) spinTaken.current.rotation.y = angle.current;
    if (spinRest.current) spinRest.current.rotation.y = angle.current;
  });

  // Kotwice (znacznik i punkt dla kamery) stoją w miejscu, a nie kręcą się z pizzą: wzięte kawałki są zawsze
  // z przodu, pozostałe z tyłu. Kotwica w obracanej grupie wskazywałaby kamerze miejsce sprzed obrotu.
  const TAKEN_ANCHOR: Vec3 = [0, 0.45, R * 0.55 + OUT];
  const REST_ANCHOR: Vec3 = [0, 0.14, -R * 0.56];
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
      <Part id="wziete" anchor={TAKEN_ANCHOR}>
        <group ref={spinTaken} rotation={[0, angle.current, 0]}>
          {Array.from({ length: n }, (_, i) => (
            <Slice key={`${d}-${i}-w`} i={i} d={d} taken toppings={toppings} offs={offs} />
          ))}
        </group>
      </Part>
      <Part id="reszta" anchor={REST_ANCHOR}>
        <group ref={spinRest} rotation={[0, angle.current, 0]}>
          {Array.from({ length: d - n }, (_, k) => (
            <Slice key={`${d}-${n + k}-r`} i={n + k} d={d} taken={false} toppings={toppings} offs={offs} />
          ))}
        </group>
      </Part>
      {zapis && (
        <Fraction
          n={n}
          d={d}
          slownie={slownie}
          hiN={selected === "wziete" || akcent === "licznik"}
          hiD={selected === "calosc" || selected === "reszta" || akcent === "mianownik"}
        />
      )}
    </group>
  );
}

export default function PizzaScene() {
  return (
    <SceneCanvas camera={[0, 4.6, 5.6]} target={[0, 0.75, 0.2]} fov={40} minDistance={2.2} maxDistance={14} autoRotate={0.2} swing={0.35} focusDistance={9} maxPolarAngle={1.42}>
      <Pizza />
    </SceneCanvas>
  );
}
