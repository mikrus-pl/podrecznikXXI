/**
 * Liczydło pozycyjne – siedem prętów od jedności do milionów, pogrupowanych w klasy po trzy.
 *
 * Uczeń klika pręt, żeby dołożyć koralik, a koralik – żeby go zdjąć. Dziesiąty koralik na pręcie
 * zamienia się w jeden koralik na sąsiednim pręcie po lewej (wymiana 10 → 1).
 *
 * Elementy (id → YAML `parts`): jednosci, dziesiatki, setki, tysiace, dziesiatki-tysiecy, setki-tysiecy, miliony
 *   (pręty) oraz klasa-jednosci, klasa-tysiecy, klasa-milionow (podstawy klas).
 * Stan: liczba (liczba ułożona na starcie i w każdym kroku przewodnika), klasy (podpisy klas),
 *   slownie (zapis słowny), licz (co chwilę dodawaj 1) oraz opcjonalne suwaki prętów o id takich jak elementy
 *   (jednosci … miliony) – ustawiają pręty, a po kliknięciu koralików same się przesuwają (setValue).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { LatheGeometry, Vector2, type Group } from "three";
import { Part, PartMaterial, SceneCanvas, partLook, useFitScale, useScene, useSceneValue, type Vec3 } from "../kit";
import { KOLOR, Label, fmt, noRaycast, slownie } from "./wspolne";

const PLACES = [
  { id: "jednosci", skrot: "J" },
  { id: "dziesiatki", skrot: "D" },
  { id: "setki", skrot: "S" },
  { id: "tysiace", skrot: "T" },
  { id: "dziesiatki-tysiecy", skrot: "DT" },
  { id: "setki-tysiecy", skrot: "ST" },
  { id: "miliony", skrot: "M" },
] as const;

const CLASSES = [
  { id: "klasa-jednosci", nazwa: "klasa jedności", kolor: KOLOR.lime },
  { id: "klasa-tysiecy", nazwa: "klasa tysięcy", kolor: KOLOR.cyan },
  { id: "klasa-milionow", nazwa: "klasa milionów", kolor: KOLOR.pink },
] as const;

const MAX = 9_999_999;
const BEAD_H = 0.27;
const BASE_Y = 0.16;
const ROD_H = 3.1;

const rodX = (p: number) => 2.89 - p * 0.78 - Math.floor(p / 3) * 0.55;
const beadY = (k: number) => BASE_Y + 0.15 + k * BEAD_H;
const classColor = (p: number) => CLASSES[Math.floor(p / 3)]!.kolor;

function toCounts(n: number) {
  const v = Math.min(MAX, Math.max(0, Math.round(n)));
  return PLACES.map((_, p) => Math.floor(v / 10 ** p) % 10);
}
const valueOf = (c: number[]) => c.reduce((s, d, p) => s + d * 10 ** p, 0);

interface Anim {
  time: number;
  /** pręt, z którego 10 koralików właśnie „odlatuje” (wymiana na 1 koralik po lewej) */
  carry: { place: number; start: number } | null;
  lastTick: number;
  fast: boolean;
}

const CARRY_WAIT = 0.45;
const CARRY_FLY = 0.55;

function Bead({ place, index, geo, anim }: { place: number; index: number; geo: LatheGeometry; anim: { current: Anim } }) {
  const ref = useRef<Group>(null);
  const y = useRef(ROD_H + 0.9 + index * 0.05);
  const v = useRef(0);
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const a = anim.current;
    const c = a.carry;
    const step = Math.min(dt, 1 / 30);
    let target = beadY(index);
    let scale = 1;
    if (c && c.place === place) {
      const p = Math.min(1, Math.max(0, (a.time - c.start - CARRY_WAIT) / CARRY_FLY));
      if (p > 0) {
        // dziesięć koralików wzlatuje i znika – w zamian jeden pojawi się na pręcie po lewej
        target = beadY(index) + p * (1.2 + index * 0.08);
        scale = 1 - p;
        y.current = target;
        v.current = 0;
      }
    }
    if (a.fast) {
      y.current = target;
      v.current = 0;
    } else {
      // sprężynka: koralik spada na stos i lekko się odbija
      v.current += ((target - y.current) * 140 - v.current * 11) * step;
      y.current += v.current * step;
      if (y.current < target - 0.02 && v.current < 0) {
        y.current = target - 0.02;
        v.current = -v.current * 0.35;
      }
    }
    g.position.set(rodX(place), y.current, 0);
    g.scale.setScalar(Math.max(0.001, scale));
  });
  return (
    <group ref={ref}>
      <mesh geometry={geo}>
        <PartMaterial color={classColor(place)} baseGlow={0.14} roughness={0.25} clearcoat={1} />
      </mesh>
    </group>
  );
}

function Rod({
  place,
  count,
  geo,
  anim,
  onAdd,
  onRemove,
}: {
  place: number;
  count: number;
  geo: LatheGeometry;
  anim: { current: Anim };
  onAdd(p: number): void;
  onRemove(p: number): void;
}) {
  const x = rodX(place);
  const sleeveBottom = BASE_Y + 0.03 + count * BEAD_H;
  const click = (fn: () => void) => (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.delta > 6) return;
    fn();
  };
  return (
    <Part id={PLACES[place]!.id} anchor={[x, ROD_H + 0.35, 0]}>
      {/* pręt */}
      <mesh position={[x, BASE_Y + ROD_H / 2, 0]} raycast={noRaycast}>
        <cylinderGeometry args={[0.04, 0.04, ROD_H, 16]} />
        <meshPhysicalMaterial color="#d8d4ff" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh position={[x, BASE_Y + ROD_H + 0.04, 0]} raycast={noRaycast}>
        <sphereGeometry args={[0.075, 20, 14]} />
        <meshPhysicalMaterial color="#d8d4ff" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* niewidoczny „rękaw” nad koralikami: klik w wolną część pręta dokłada koralik */}
      {count < 10 && (
        <mesh position={[x, (sleeveBottom + BASE_Y + ROD_H + 0.1) / 2, 0]} onClick={click(() => onAdd(place))}>
          <cylinderGeometry args={[0.34, 0.34, BASE_Y + ROD_H + 0.1 - sleeveBottom, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
        </mesh>
      )}
      <group onClick={click(() => onRemove(place))}>
        {Array.from({ length: count }, (_, k) => (
          <Bead key={k} place={place} index={k} geo={geo} anim={anim} />
        ))}
      </group>
    </Part>
  );
}

function DigitLabel({ place, count }: { place: number; count: number }) {
  const scene = useScene();
  const look = partLook(scene, PLACES[place]!.id);
  const color = classColor(place);
  return (
    <Label position={[rodX(place), -0.05, 0.75]} opacity={look.dimmed ? 0.3 : 1}>
      <div style={{ fontSize: 26, fontWeight: 700, color: count > 9 ? "#fff" : color, transform: look.active ? "scale(1.3)" : undefined, transition: "transform .3s" }}>
        {count}
      </div>
      <div style={{ fontSize: 11, marginTop: 3, fontFamily: "var(--font-mono)", color }}>{PLACES[place]!.skrot}</div>
    </Label>
  );
}

function Abacus() {
  const scene = useScene();
  const liczba = Number(useSceneValue("liczba", 2026)) || 0;
  const klasy = !!useSceneValue("klasy", false);
  const slow = !!useSceneValue("slownie", false);
  const licz = !!useSceneValue("licz", false);
  const [counts, setCounts] = useState(() => toCounts(liczba));
  const anim = useRef<Anim>({ time: 0, carry: null, lastTick: 0, fast: false });
  anim.current.fast = scene.motion === 0;

  const geo = useMemo(() => {
    const pts = [
      [0.06, -0.125],
      [0.17, -0.12],
      [0.27, -0.07],
      [0.31, 0],
      [0.27, 0.07],
      [0.17, 0.12],
      [0.06, 0.125],
    ].map(([r, y]) => new Vector2(r, y));
    return new LatheGeometry(pts, 48);
  }, []);

  // Suwaki prętów (id jak elementy: jednosci … miliony) i model muszą się zgadzać:
  // – nowa liczba z przewodnika → układamy liczydło od nowa i przesuwamy suwaki,
  // – uczeń przesuwa suwak → zmieniamy jeden pręt,
  // – uczeń klika koraliki albo liczydło samo dodaje 1 → suwaki podążają za modelem (setValue).
  const countsRef = useRef(counts);
  countsRef.current = counts;
  // Wysyłamy tylko pręty, które naprawdę się zmieniły: każde setValue to render strony i płótna (dwa drzewa Reacta),
  // a siedem zbędnych wywołań po każdym kroku dawało w trybie deweloperskim ostrzeżenie o zbyt długim łańcuchu aktualizacji.
  const push = (c: number[]) =>
    PLACES.forEach((pl, i) => {
      if (scene.state[pl.id] !== c[i]) scene.setValue(pl.id, c[i]);
    });
  const sliders = PLACES.map((pl) => scene.state[pl.id]);
  const sliderKey = sliders.join(",");
  const prevSliders = useRef(sliderKey);

  useEffect(() => {
    anim.current.carry = null;
    const c = toCounts(liczba);
    countsRef.current = c;
    setCounts(c);
    push(c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liczba, scene.step]);

  useEffect(() => {
    if (prevSliders.current === sliderKey) return;
    prevSliders.current = sliderKey;
    if (sliders.some((v) => typeof v !== "number")) return;
    const c = sliders.map((v) => Math.min(9, Math.max(0, Math.round(v as number))));
    if (c.every((d, i) => d === countsRef.current[i])) return; // echo naszej synchronizacji
    anim.current.carry = null;
    setCounts(c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderKey]);

  useEffect(() => {
    if (counts.some((c) => c > 9) || anim.current.carry) return;
    push(counts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [counts]);

  useEffect(() => {
    anim.current.lastTick = anim.current.time;
  }, [licz]);

  // dziesięć koralików na pręcie → wymiana
  useEffect(() => {
    const a = anim.current;
    if (a.carry) return;
    const p = counts.findIndex((c) => c >= 10);
    if (p >= 0) a.carry = { place: p, start: a.time };
  }, [counts]);

  const add = (p: number) => {
    if (anim.current.carry) return;
    setCounts((c) => (valueOf(c) + 10 ** p > MAX ? c : c.map((d, i) => (i === p ? d + 1 : d))));
  };
  const remove = (p: number) => {
    if (anim.current.carry) return;
    setCounts((c) => c.map((d, i) => (i === p ? Math.max(0, d - 1) : d)));
  };

  useFrame((_, dt) => {
    const a = anim.current;
    a.time += Math.min(dt, 0.05);
    if (a.carry) {
      if (a.fast || a.time - a.carry.start > CARRY_WAIT + CARRY_FLY) {
        const p = a.carry.place;
        a.carry = null;
        setCounts((c) => c.map((d, i) => (i === p ? d - 10 : i === p + 1 ? d + 1 : d)));
      }
      return;
    }
    if (licz && a.time - a.lastTick > 0.8) {
      a.lastTick = a.time;
      add(0);
    }
  });

  const value = valueOf(counts);
  const selected = scene.active ?? scene.focus;
  const selPlace = PLACES.findIndex((p) => p.id === selected);
  const selClass = CLASSES.findIndex((c) => c.id === selected);
  const s = String(Math.min(value, MAX));
  const overflow = counts.some((c) => c > 9);
  const fit = useFitScale(7.8, 8.4);

  return (
    <group scale={fit}>
      {/* podstawa liczydła */}
      <RoundedBox args={[7.6, 0.3, 1.5]} radius={0.1} smoothness={4} position={[0.06, 0, 0]} raycast={noRaycast}>
        <meshPhysicalMaterial color="#1b1440" roughness={0.4} metalness={0.2} clearcoat={0.7} />
      </RoundedBox>
      {CLASSES.map((c, k) => {
        const places = [0, 1, 2].map((i) => k * 3 + i).filter((p) => p < PLACES.length);
        const x0 = rodX(places[places.length - 1]!);
        const x1 = rodX(places[0]!);
        const w = x1 - x0 + 0.7;
        return (
          <Part key={c.id} id={c.id} anchor={[(x0 + x1) / 2, 0.2, 0.8]}>
            <mesh position={[(x0 + x1) / 2, BASE_Y + 0.01, 0]}>
              <boxGeometry args={[w, 0.03, 1.2]} />
              <PartMaterial color={c.kolor} opacity={0.32} baseGlow={klasy ? 0.55 : 0.18} />
            </mesh>
          </Part>
        );
      })}
      {PLACES.map((_, p) => (
        <Rod key={p} place={p} count={counts[p]!} geo={geo} anim={anim} onAdd={add} onRemove={remove} />
      ))}
      {PLACES.map((_, p) => (
        <DigitLabel key={p} place={p} count={counts[p]!} />
      ))}
      {klasy &&
        CLASSES.map((c, k) => {
          const places = [0, 1, 2].map((i) => k * 3 + i).filter((p) => p < PLACES.length);
          const x = (rodX(places[0]!) + rodX(places[places.length - 1]!)) / 2;
          return (
            <Label key={c.id} position={[x, -0.62, 0.75]} size={12} color={c.kolor} opacity={selClass >= 0 && selClass !== k ? 0.35 : 1}>
              <span style={{ fontFamily: "var(--font-body)", fontWeight: 700, letterSpacing: 0.4 }}>{c.nazwa}</span>
            </Label>
          );
        })}
      <Label position={[0.06, ROD_H + 1.05, 0]}>
        <div style={{ fontSize: 42, fontWeight: 700, letterSpacing: 1 }}>
          {overflow
            ? fmt(value, true)
            : s.split("").map((ch, i) => {
                const p = s.length - 1 - i;
                const lit = (selPlace < 0 || selPlace === p) && (selClass < 0 || Math.floor(p / 3) === selClass);
                return (
                  <span key={i} style={{ color: classColor(p), opacity: lit ? 1 : 0.3, marginLeft: p % 3 === 2 && i > 0 ? "0.4em" : 0, transition: "opacity .3s" }}>
                    {ch}
                  </span>
                );
              })}
        </div>
        {slow && (
          <div style={{ fontSize: 15, marginTop: 8, fontFamily: "var(--font-body)", fontWeight: 600, color: KOLOR.muted, whiteSpace: "normal", width: 420 }}>
            {slownie(value)}
          </div>
        )}
      </Label>
    </group>
  );
}

export default function Liczydlo() {
  const target: Vec3 = [0, 1.5, 0];
  return (
    <SceneCanvas camera={[0, 2.9, 8.0]} target={target} fov={40} minDistance={2.5} maxDistance={16} autoRotate={0.18} swing={0.3} focusDistance={4.2} maxPolarAngle={1.6}>
      <Abacus />
    </SceneCanvas>
  );
}
