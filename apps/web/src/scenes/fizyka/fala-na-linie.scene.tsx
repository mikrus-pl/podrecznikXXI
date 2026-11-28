/**
 * Fala mechaniczna na długiej sprężynie – poprzeczna albo podłużna.
 * Elementy (id → YAML `parts`): zrodlo, sprezyna, zwoj, dlugosc-fali, kierunek.
 * Wartości z `controls`/`state`:
 *   rodzaj        – poprzeczna | podluzna (domyślnie poprzeczna)
 *   czestotliwosc – częstotliwość drgań ręki [Hz], 0,5–2, domyślnie 1
 *   amplituda     – wychylenie ręki [cm], 10–50, domyślnie 30 (w fali podłużnej przesunięcia są mniejsze,
 *                   żeby zwoje się nie przenikały)
 *   osrodek       – czy jest sprężyna (ośrodek); false = ręka drga w pustce i fali nie ma, domyślnie true
 *   zwolnij       – zwolniony ruch (×0,35), domyślnie false
 *   liczby        – klamra długości fali i odczyt prędkości (domyślnie true; false = wersja bez liczb, np. dla kl. VII)
 *
 * Fizyka: scena pamięta, jak ręka poruszała końcem sprężyny w każdej chwili (bufor historii). Zwój w odległości u
 * od ręki powtarza ruch ręki sprzed u/v sekund – fala ma czoło, a po zmianie częstotliwości stare i nowe fale biegną
 * obok siebie z tą samą prędkością v = 2 m/s. Długość fali λ = v/f. Każdy zwój drga wokół własnego miejsca.
 * Uproszczenia: brak tłumienia i odbicia od końca (sprężyna ciągnie się dalej poza kadrem), sprężyna bez ciężaru.
 */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type { Group, Mesh, MeshBasicMaterial } from "three";
import { Arrow, Part, PartMaterial, SceneCanvas, damp, useScene, useSceneValue } from "../kit";
import { EM, useFatSegments } from "./em";
import { C, GlowFloor, LiveReadout, Readout, Settled, bool, fmt, noRaycast, num } from "./lab";

const X0 = -3.8; // koniec trzymany w ręce
const L = 7.8; // widoczna długość sprężyny
const V = 2.0; // prędkość fali [m/s] (1 jednostka sceny = 1 m)
const R = 0.17; // promień zwoju
const COILS = 60;
const PER = 14; // odcinków na zwój
const NSEG = COILS * PER;
const PITCH = L / COILS;
const MARK = 25; // wyróżniony zwój
const H = 1 / 120;
const NBUF = 1024;
const FLOOR_Y = -1.45;
const RULER_Y = -0.78;

/** Pamięć ręki: wychylenie końca sprężyny w kolejnych chwilach. */
class Source {
  buf = new Float32Array(NBUF);
  head = 0;
  acc = 0;
  phase = 0;
  amp = 0;
  /** bieżące wychylenie ręki (m) */
  now = 0;
  /** obraz nieruchomy (ograniczenie ruchu): fala ustalona */
  still = false;
  stillA = 0.3;
  stillF = 1;

  advance(dt: number, f: number, a: number) {
    let rem = dt;
    const tick = (h: number) => {
      this.phase += 2 * Math.PI * f * h;
      this.amp = damp(this.amp, a, h, 8);
    };
    while (this.acc + rem >= H) {
      const h = H - this.acc;
      tick(h);
      this.head += 1;
      this.buf[this.head % NBUF] = this.amp * Math.sin(this.phase);
      rem -= h;
      this.acc = 0;
    }
    tick(rem);
    this.acc += rem;
    this.now = this.amp * Math.sin(this.phase);
  }

  /** wychylenie ręki sprzed `delay` sekund */
  at(delay: number) {
    if (this.still) return this.stillA * Math.sin(-2 * Math.PI * this.stillF * delay);
    if (delay <= this.acc) return this.now;
    const pos = this.head - (delay - this.acc) / H;
    const i0 = Math.floor(pos);
    if (this.head - i0 >= NBUF - 2 || i0 < 0) return 0;
    const fr = pos - i0;
    const a = this.buf[i0 % NBUF]!;
    const b = i0 + 1 > this.head ? this.now : this.buf[(i0 + 1) % NBUF]!;
    return a + (b - a) * fr;
  }

  clear() {
    this.buf.fill(0);
    this.phase = 0;
    this.amp = 0;
    this.now = 0;
  }
}

function Model() {
  const scene = useScene();
  const rodzaj = String(useSceneValue<unknown>("rodzaj", "poprzeczna"));
  const f = num(useSceneValue<unknown>("czestotliwosc", 1), 1);
  const ampCm = num(useSceneValue<unknown>("amplituda", 30), 30);
  const osrodek = bool(useSceneValue<unknown>("osrodek", true));
  const slow = bool(useSceneValue<unknown>("zwolnij", false));
  const numbers = bool(useSceneValue<unknown>("liczby", true));
  const longitudinal = rodzaj === "podluzna";
  const A = ampCm / 100;
  // w fali podłużnej przesunięcia mniejsze, żeby zwoje się nie przenikały (najgęściej ok. 12% odstępu)
  const amp = longitudinal ? Math.min(0.6 * A, 0.14 * (V / f)) : A;
  const lambda = V / f;
  const selected = scene.active ?? scene.focus;

  const src = useMemo(() => new Source(), []);
  // nowa sprężyna albo nowy rodzaj drgań → sprężyna w spoczynku, fala startuje od ręki
  useEffect(() => {
    if (osrodek) src.clear();
  }, [longitudinal, osrodek, src]);

  const spring = useFatSegments(NSEG, {
    color: EM.metal,
    width: 1.9,
    opacity: 0.99,
    fade: (i) => (i < NSEG * 0.82 ? 1 : Math.max(0.08, 1 - ((i - NSEG * 0.82) / (NSEG * 0.18)) * 0.92)),
  });
  const mark = useFatSegments(PER, {
    color: C.cyan,
    width: 3.4,
    opacity: 0.99,
  });
  const springAlpha = useRef(1);
  const hand = useRef<Group>(null);
  const bracket = useRef<Group>(null);
  const bracketBar = useRef<Mesh>(null);
  const tickA = useRef<Mesh>(null);
  const tickB = useRef<Mesh>(null);
  const bracketMats = useRef<MeshBasicMaterial[]>([]);
  const bracketAlpha = useRef(0);
  const lambdaText = useRef<HTMLSpanElement>(null);
  const label = useRef<Group>(null);

  const disp = (u: number) => src.at(u / V);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    src.still = scene.motion === 0;
    src.stillA = amp;
    src.stillF = f;
    src.advance(dt * scene.motion * (slow ? 0.35 : 1), f, amp);

    springAlpha.current = damp(
      springAlpha.current,
      osrodek ? (selected && selected !== "sprezyna" && selected !== "zwoj" && selected !== "dlugosc-fali" ? 0.35 : 1) : 0,
      dt,
      6,
    );
    const sa = springAlpha.current;

    // ── sprężyna ──
    const arr = spring.array;
    let o = 0;
    let px = 0;
    let py = 0;
    let pz = 0;
    for (let k = 0; k <= NSEG; k++) {
      const u = (k / NSEG) * L;
      const th = (2 * Math.PI * k) / PER;
      const d = sa > 0.01 ? disp(u) : 0;
      const x = X0 + u + (longitudinal ? d : 0);
      const y = R * Math.cos(th) + (longitudinal ? 0 : d);
      const z = R * Math.sin(th);
      if (k > 0) {
        arr[o++] = px;
        arr[o++] = py;
        arr[o++] = pz;
        arr[o++] = x;
        arr[o++] = y;
        arr[o++] = z;
      }
      px = x;
      py = y;
      pz = z;
    }
    spring.commit();
    spring.object.material.opacity = 0.95 * sa;

    // ── wyróżniony zwój ──
    const marr = mark.array;
    o = 0;
    for (let k = 0; k <= PER; k++) {
      const kk = MARK * PER + k;
      const u = (kk / NSEG) * L;
      const th = (2 * Math.PI * kk) / PER;
      const d = sa > 0.01 ? disp(u) : 0;
      const x = X0 + u + (longitudinal ? d : 0);
      const y = R * 1.08 * Math.cos(th) + (longitudinal ? 0 : d);
      const z = R * 1.08 * Math.sin(th);
      if (k > 0) {
        marr[o++] = px;
        marr[o++] = py;
        marr[o++] = pz;
        marr[o++] = x;
        marr[o++] = y;
        marr[o++] = z;
      }
      px = x;
      py = y;
      pz = z;
    }
    mark.commit();
    mark.object.material.opacity = Math.min(1, sa * 1.2);

    // ── ręka ──
    if (hand.current) {
      hand.current.position.set(X0 - 0.22 + (longitudinal ? src.now : 0), longitudinal ? 0 : src.now, 0);
    }

    // ── klamra długości fali: od grzbietu do grzbietu (w fali podłużnej – od zagęszczenia do zagęszczenia) ──
    const value = (u: number) => (longitudinal ? -(disp(u + 0.03) - disp(u - 0.03)) / 0.06 : disp(u));
    const peak = longitudinal ? (2 * Math.PI * amp) / lambda : amp;
    let x1 = NaN;
    let x2 = NaN;
    if (sa > 0.3) {
      const step = 0.04;
      let prev = value(0.5 - step);
      let cur = value(0.5);
      for (let u = 0.5; u < L * 0.8; u += step) {
        const next = value(u + step);
        if (cur > 0.6 * peak && cur >= prev && cur > next) {
          const den = prev - 2 * cur + next;
          const up = u + (den !== 0 ? (0.5 * step * (prev - next)) / den : 0);
          if (Number.isNaN(x1)) x1 = up;
          else {
            x2 = up;
            break;
          }
        }
        prev = cur;
        cur = next;
      }
    }
    let target = 0;
    if (!Number.isNaN(x2)) {
      const len = x2 - x1;
      const y = (longitudinal ? R : amp) + 0.42;
      const xa = X0 + x1;
      const xb = X0 + x2;
      bracketBar.current?.position.set((xa + xb) / 2, y, 0);
      bracketBar.current?.scale.set(len, 1, 1);
      tickA.current?.position.set(xa, y - 0.08, 0);
      tickB.current?.position.set(xb, y - 0.08, 0);
      label.current?.position.set((xa + xb) / 2, y + 0.28, 0);
      // klamra jedzie z falą; po przejechaniu jednej długości wraca – na chwilę przygasa
      const ph = (x1 - 0.5) / len;
      target = src.still ? 1 : Math.max(0, Math.min(1, ph / 0.12, (1 - ph) / 0.12));
      const s = `λ = ${fmt(len, 2)} m`;
      if (lambdaText.current && lambdaText.current.textContent !== s) lambdaText.current.textContent = s;
    }
    bracketAlpha.current = damp(bracketAlpha.current, target * (selected && selected !== "dlugosc-fali" ? 0.3 : 1), dt, 14);
    for (const m of bracketMats.current) m.opacity = bracketAlpha.current * 0.95;
    const box = lambdaText.current?.parentElement?.parentElement;
    if (box) box.style.opacity = String(Math.min(1, bracketAlpha.current * 1.2));
  });

  const setMat = (i: number) => (m: MeshBasicMaterial | null) => {
    if (m) bracketMats.current[i] = m;
  };
  const restX = X0 + (MARK + 0.5) * PITCH;

  return (
    <>
      {/* ───── ręka (źródło drgań) ───── */}
      <group ref={hand}>
        <Part id="zrodlo" anchor={[-0.1, 0.55, 0.2]}>
          <RoundedBox args={[0.34, 0.62, 0.5]} radius={0.12} smoothness={4}>
            <PartMaterial color="#5a6096" roughness={0.45} />
          </RoundedBox>
          <mesh position={[0.24, 0, 0]} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.07, 0.07, 0.2, 20]} />
            <PartMaterial color={EM.metal} metalness={0.6} roughness={0.3} />
          </mesh>
        </Part>
      </group>

      {/* ───── sprężyna ───── */}
      <Part id="sprezyna" layer={1} anchor={[1.2, 0.25, 0.2]}>
        <mesh position={[X0 + L / 2, 0, 0]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.55, 0.55, L, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <primitive object={spring.object} />
      </Part>

      <Part id="zwoj" anchor={[restX, 0.3, 0.2]}>
        <mesh position={[restX, 0, 0]}>
          <sphereGeometry args={[0.32, 12, 8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <primitive object={mark.object} />
      </Part>

      {/* linijka pod sprężyną: kreska = miejsce, wokół którego drga wyróżniony zwój */}
      <mesh position={[X0 + L / 2 - 0.3, RULER_Y, 0]} rotation-z={Math.PI / 2} raycast={noRaycast}>
        <cylinderGeometry args={[0.007, 0.007, L - 0.6, 6]} />
        <meshBasicMaterial color="#4e5078" toneMapped={false} />
      </mesh>
      <mesh position={[restX, RULER_Y, 0]} raycast={noRaycast}>
        <boxGeometry args={[0.03, 0.26, 0.03]} />
        <meshBasicMaterial color={C.cyan} toneMapped={false} />
      </mesh>

      {/* ───── klamra długości fali ───── */}
      <Part id="dlugosc-fali" anchor={[-1.6, 0.95, 0]}>
        <group ref={bracket} visible={numbers}>
          <mesh ref={bracketBar}>
            <boxGeometry args={[1, 0.026, 0.026]} />
            <meshBasicMaterial ref={setMat(0)} color={EM.text} transparent opacity={0} toneMapped={false} />
          </mesh>
          <mesh ref={tickA}>
            <boxGeometry args={[0.026, 0.18, 0.026]} />
            <meshBasicMaterial ref={setMat(1)} color={EM.text} transparent opacity={0} toneMapped={false} />
          </mesh>
          <mesh ref={tickB}>
            <boxGeometry args={[0.026, 0.18, 0.026]} />
            <meshBasicMaterial ref={setMat(2)} color={EM.text} transparent opacity={0} toneMapped={false} />
          </mesh>
          <group ref={label}>{numbers && <Readout position={[0, 0, 0]} value={<span ref={lambdaText}>λ</span>} color={EM.text} small />}</group>
        </group>
      </Part>

      {/* ───── kierunek biegu fali (energii) ───── */}
      <Part id="kierunek" anchor={[0.1, -1.08, 0.12]}>
        <Arrow from={[-1.2, -1.08, 0]} to={[1.3, -1.08, 0]} color={EM.energy} width={0.032} head={0.26} />
      </Part>

      {numbers && (
        <LiveReadout
          position={[0.1, 1.55, 0]}
          label="prędkość fali"
          get={() => `${fmt(lambda, 2)} m · ${fmt(f, 2)} Hz = ${fmt(V, 1)} m/s`}
          color={EM.energy}
          small
        />
      )}
      {!osrodek && <Readout position={[0.0, 0.35, 0]} value="brak ośrodka – fala nie ma czym biec" color={C.cyan} small />}
    </>
  );
}

export default function FalaNaLinieScene() {
  return (
    <SceneCanvas
      camera={[-2.0, 1.8, 9.9]}
      target={[-0.4, -0.12, 0]}
      fov={40}
      minDistance={3}
      maxDistance={20}
      autoRotate={0.14}
      swing={0.22}
      focusDistance={4.6}
      maxPolarAngle={Math.PI * 0.56}
    >
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={6} y={FLOOR_Y} color="#5b6699" />
    </SceneCanvas>
  );
}
