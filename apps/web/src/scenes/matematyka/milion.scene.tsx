/**
 * Jak wielki jest milion? – „potęgi dziesięciu” w 3D.
 *
 * Każdy krok to dziesięć klocków poprzedniego rodzaju: kostka → słupek (10) → płytka (100) → sześcian (1000)
 * → wielki słupek (10 000) → wielka płytka (100 000) → wielki sześcian (1 000 000). Model sam się oddala,
 * żeby zmieścić się w kadrze – jak kamera, która odlatuje coraz dalej.
 *
 * Bez elementów do klikania (scena przewodnika i suwaka).
 * Stan: poziom (0–6), centymetry (podpisy: kostka = 1 cm), uczen (sylwetka ucznia dla porównania, od poziomu 4).
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace, type Group, type Texture } from "three";
import { PartMaterial, SceneCanvas, useScene, useSceneValue, type Vec3 } from "../kit";
import { KOLOR, Label, easeInOut, fmt, gridBox, gridTexture, noRaycast } from "./wspolne";

/** wymiary klocka na poziomie k (w kostkach) */
const DIMS: Vec3[] = [
  [1, 1, 1],
  [10, 1, 1],
  [10, 1, 10],
  [10, 10, 10],
  [100, 10, 10],
  [100, 10, 100],
  [100, 100, 100],
];
/** wzdłuż której osi układamy 10 klocków, żeby powstał poziom k (x → z → y) */
const AXIS = (k: number) => [0, 2, 1][(k - 1) % 3]!;

const NAZWY = ["jeden", "dziesięć", "sto", "tysiąc", "dziesięć tysięcy", "sto tysięcy", "milion"];
const KSZTALT = ["kostka", "słupek", "płytka", "sześcian", "wielki słupek", "wielka płytka", "wielki sześcian"];
const CM = [
  "kostka 1 cm × 1 cm × 1 cm",
  "słupek długości 10 cm",
  "płytka 10 cm × 10 cm",
  "sześcian o krawędzi 10 cm – zmieściłby 1 litr wody",
  "słupek długości 1 metra",
  "płytka 1 m × 1 m",
  "sześcian o krawędzi 1 metra",
];
const KOLORY = [KOLOR.sun, KOLOR.cyan, KOLOR.pink, "#b48cff", KOLOR.mint, KOLOR.lime, "#ff9f43"];

let tex10: Texture | null = null;
/** Kafelek 10 × 10 kratek z grubszą obwódką – ściana sześcianu-tysiąca. */
function gridTexture10(): Texture {
  if (tex10) return tex10;
  const S = 256;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  g.fillStyle = "#f4f2ff";
  g.fillRect(0, 0, S, S);
  g.strokeStyle = "rgba(25,12,45,0.45)";
  g.lineWidth = 2;
  for (let i = 1; i < 10; i++) {
    const p = (i * S) / 10;
    g.beginPath();
    g.moveTo(p, 0);
    g.lineTo(p, S);
    g.moveTo(0, p);
    g.lineTo(S, p);
    g.stroke();
  }
  g.strokeStyle = "rgba(20,8,40,0.85)";
  g.lineWidth = 10;
  g.strokeRect(0, 0, S, S);
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  tex10 = t;
  return t;
}

const TARGET = 3.2; // największy wymiar modelu po dopasowaniu (jednostki sceny)

/** wymiary „pomiędzy” poziomami (interpolacja logarytmiczna) – do płynnego oddalania */
function dimsAt(v: number): Vec3 {
  const a = Math.max(0, Math.min(6, Math.floor(v)));
  const b = Math.min(6, a + 1);
  const f = Math.min(1, Math.max(0, v - a));
  return [0, 1, 2].map((i) => Math.exp(Math.log(DIMS[a]![i]!) * (1 - f) + Math.log(DIMS[b]![i]!) * f)) as Vec3;
}

function Piece({ level, index, instant, color }: { level: number; index: number; instant: boolean; color: string }) {
  // klocek poziomu `level` (np. słupek), który jest `index`-tym z dziesięciu tworzących poziom level + 1
  const ref = useRef<Group>(null);
  const [w, h, d] = DIMS[level]!;
  const geo = useMemo(() => {
    const g = gridBox(w, h, d, level >= 3 ? 10 : 1);
    g.translate(w / 2, h / 2, d / 2); // początek w rogu klocka
    return g;
  }, [w, h, d, level]);
  const tex = level >= 3 ? gridTexture10() : gridTexture();
  const clock = useRef(0);
  const axis = AXIS(level + 1);
  const len = DIMS[level]![axis]!;
  useFrame((_, dt) => {
    clock.current += dt;
    const g = ref.current;
    if (!g) return;
    const p = instant || index === 0 ? 1 : easeInOut((clock.current - index * 0.09) / 0.75);
    const pos: Vec3 = [0, 0, 0];
    // klocek przylatuje z daleka wzdłuż osi, na której się ustawia
    pos[axis] = index * len + (1 - p) * (4 + index * 0.6) * len;
    pos[(axis + 1) % 3] = (1 - p) * len * 0.8 * Math.sin(index);
    g.position.set(...pos);
    g.scale.setScalar(Math.max(0.001, 0.3 + 0.7 * p));
    g.visible = p > 0.001;
  });
  return (
    <group ref={ref}>
      <mesh geometry={geo}>
        <PartMaterial color={color} map={tex} baseGlow={0.12} roughness={0.4} />
      </mesh>
    </group>
  );
}

/** Umowna sylwetka ucznia (ok. 140 cm) do porównania z klockami – bez szczegółów, tylko skala. */
function Uczen() {
  return (
    <group>
      <mesh position={[0, 45, 0]} raycast={noRaycast}>
        <capsuleGeometry args={[14, 62, 8, 24]} />
        <meshPhysicalMaterial color="#8b6cff" roughness={0.3} transparent opacity={0.85} clearcoat={1} />
      </mesh>
      <mesh position={[0, 122, 0]} raycast={noRaycast}>
        <sphereGeometry args={[13, 32, 24]} />
        <meshPhysicalMaterial color="#b48cff" roughness={0.3} transparent opacity={0.9} clearcoat={1} />
      </mesh>
    </group>
  );
}

function Tower() {
  const scene = useScene();
  const level = Math.min(6, Math.max(0, Math.round(Number(useSceneValue("poziom", 0)) || 0)));
  const cm = !!useSceneValue("centymetry", false);
  const uczen = !!useSceneValue("uczen", false);
  const root = useRef<Group>(null);
  const view = useRef(level);
  const time = useRef(0);
  const fast = scene.motion === 0;

  // czas „urodzenia” bieżącego poziomu – od niego liczy się przylot dziewięciu nowych klocków;
  // przy cofaniu (mniejszy poziom) klocki pojawiają się od razu na miejscu
  const born = useRef({ level, t: 0, down: false });
  if (born.current.level !== level) born.current = { level, t: time.current, down: level < born.current.level };

  useFrame((_, dt) => {
    time.current += Math.min(dt, 0.05);
    const g = root.current;
    if (!g) return;
    // płynne oddalanie: najpierw klocki przylatują, potem model się zmniejsza
    const wait = time.current - born.current.t;
    const goal = level > view.current && wait < 0.5 && !fast ? view.current : level;
    view.current = fast ? level : view.current + (goal - view.current) * Math.min(1, dt * 2.2);
    const dims = dimsAt(view.current);
    // sylwetka ucznia stoi po lewej stronie klocka – poszerzamy kadr
    const kid = uczen && level >= 4;
    const left = kid ? 48 : 0;
    const box: Vec3 = [dims[0] + left, kid ? Math.max(dims[1], 135) : dims[1], dims[2]];
    const s = TARGET / Math.max(...box);
    g.scale.setScalar(s);
    g.position.set((left - box[0] / 2) * s, (-box[1] / 2) * s, (-box[2] / 2) * s);
  });

  const pieces = level === 0 ? 1 : 10;
  const pieceLevel = Math.max(0, level - 1);
  return (
    <>
      <group ref={root}>
        {Array.from({ length: pieces }, (_, i) => (
          <Piece key={`${pieceLevel}-${i}`} level={pieceLevel} index={i} instant={fast || born.current.down} color={KOLORY[level]!} />
        ))}
        {uczen && level >= 4 && (
          <group position={[-30, 0, DIMS[level]![2]! / 2]}>
            <Uczen />
          </group>
        )}
      </group>
      <Label position={[0, 2.55, 0]}>
        <div style={{ fontSize: 46, fontWeight: 700, color: KOLORY[level] }}>{fmt(10 ** level, true)}</div>
        <div style={{ fontSize: 15, marginTop: 6, fontFamily: "var(--font-body)", fontWeight: 700, color: KOLOR.text }}>
          {NAZWY[level]} · {KSZTALT[level]}
        </div>
        {level > 0 && (
          <div style={{ fontSize: 14, marginTop: 4, fontFamily: "var(--font-mono)", color: KOLOR.muted }}>
            10 × {fmt(10 ** (level - 1), true)} = {fmt(10 ** level, true)}
          </div>
        )}
      </Label>
      {cm && (
        <Label position={[0, -2.35, 0]} size={14}>
          <span style={{ fontFamily: "var(--font-body)", fontWeight: 600, padding: "5px 12px", borderRadius: 999, background: "rgba(10,8,30,0.7)", border: `1px solid ${KOLORY[level]}` }}>
            {CM[level]}
          </span>
        </Label>
      )}
    </>
  );
}

export default function Milion() {
  return (
    <SceneCanvas camera={[5.2, 3.6, 6.4]} target={[0, 0, 0]} fov={40} minDistance={2} maxDistance={20} autoRotate={0.2} swing={0.35}>
      <Tower />
    </SceneCanvas>
  );
}
