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
 *   sznur         – (opcjonalnie) zamiast sprężyny cienki sznur z wstążką w połowie widocznej długości, domyślnie false
 *   impuls        – (opcjonalnie) ręka nie drga bez przerwy, tylko raz szarpie (w górę i z powrotem, czas 1/(2f));
 *                   garb przebiega przez kadr i po chwili ręka szarpie znowu; domyślnie false
 *   predkosc      – (opcjonalnie) prędkość fali w ośrodku [m/s], 1–4, domyślnie 2 (zależy od ośrodka, nie od ręki)
 *   zdjecie       – (opcjonalnie) „błyskawiczne zdjęcie”: fala stoi nieruchomo (jak przy ograniczeniu ruchu), domyślnie false
 *   zapis         – (opcjonalnie) jak zapisać odczyt prędkości: "lf" – λ · f (domyślnie) albo "lT" – λ / T
 *
 * Fizyka: scena pamięta, jak ręka poruszała końcem sprężyny w każdej chwili (bufor historii). Zwój w odległości u
 * od ręki powtarza ruch ręki sprzed u/v sekund – fala ma czoło, a po zmianie częstotliwości stare i nowe fale biegną
 * obok siebie z tą samą prędkością v (domyślnie 2 m/s). Długość fali λ = v/f. Każdy zwój drga wokół własnego miejsca.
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
const V_DEFAULT = 2.0; // prędkość fali [m/s] (1 jednostka sceny = 1 m)
const R_SPRING = 0.17; // promień zwoju
const COILS = 60;
const PER = 14; // odcinków na zwój
const NSEG = COILS * PER;
const PITCH = L / COILS;
const MARK = 25; // wyróżniony zwój
const MARK_ROPE = COILS / 2; // wstążka na sznurze – w połowie widocznej długości
const ROPE_SEG = 260; // odcinków gładkiego sznura
const PULSE_LEAD = 0.4; // [s] spokoju przed pierwszym szarpnięciem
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
  /** tryb jednego szarpnięcia: czas od początku cyklu i długość cyklu (szarpnięcie + przebieg przez kadr) */
  pulse = false;
  pt = 0;
  rep = 5;
  /** prędkość fali – potrzebna do obrazu nieruchomego garbu */
  v = V_DEFAULT;
  /** w obrazie nieruchomym garb stoi w tym miejscu sprężyny [m od ręki] */
  stillAt = 3.9;

  /** wychylenie ręki w trybie szarpnięć: pół sinusa w górę, potem spokój */
  private pulseOut(f: number) {
    const d = 0.5 / f;
    const tau = (this.pt % this.rep) - PULSE_LEAD;
    return tau >= 0 && tau <= d ? this.amp * Math.sin((Math.PI * tau) / d) : 0;
  }

  advance(dt: number, f: number, a: number) {
    let rem = dt;
    const tick = (h: number) => {
      this.phase += 2 * Math.PI * f * h;
      this.pt += h;
      // przy szarpnięciach wychylenie od razu pełne (garb ma mieć stały kształt)
      this.amp = this.pulse ? a : damp(this.amp, a, h, 8);
    };
    const out = () => (this.pulse ? this.pulseOut(f) : this.amp * Math.sin(this.phase));
    while (this.acc + rem >= H) {
      const h = H - this.acc;
      tick(h);
      this.head += 1;
      this.buf[this.head % NBUF] = out();
      rem -= h;
      this.acc = 0;
    }
    tick(rem);
    this.acc += rem;
    this.now = out();
  }

  /** wychylenie ręki sprzed `delay` sekund */
  at(delay: number) {
    if (this.still && this.pulse) {
      // obraz nieruchomy: jeden garb ze środkiem w miejscu `stillAt`
      const d = 0.5 / this.stillF;
      const tau = this.stillAt / this.v + d / 2 - delay;
      return tau >= 0 && tau <= d ? this.stillA * Math.sin((Math.PI * tau) / d) : 0;
    }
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
    this.pt = 0;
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
  const rope = bool(useSceneValue<unknown>("sznur", false));
  const pulse = bool(useSceneValue<unknown>("impuls", false));
  const V = Math.min(4, Math.max(1, num(useSceneValue<unknown>("predkosc", V_DEFAULT), V_DEFAULT)));
  const zapis = String(useSceneValue<unknown>("zapis", "lf"));
  const photo = bool(useSceneValue<unknown>("zdjecie", false));
  const longitudinal = rodzaj === "podluzna";
  const R = R_SPRING;
  const markIdx = rope ? MARK_ROPE : MARK;
  const A = ampCm / 100;
  // w fali podłużnej przesunięcia mniejsze, żeby zwoje się nie przenikały (najgęściej ok. 12% odstępu)
  const amp = longitudinal ? Math.min(0.6 * A, 0.14 * (V / f)) : A;
  const lambda = V / f;
  const selected = scene.active ?? scene.focus;

  const src = useMemo(() => new Source(), []);
  // nowa sprężyna albo nowy rodzaj drgań → sprężyna w spoczynku, fala startuje od ręki
  useEffect(() => {
    if (osrodek) src.clear();
  }, [longitudinal, osrodek, pulse, rope, V, src]);

  const spring = useFatSegments(NSEG, {
    color: EM.metal,
    width: 1.9,
    opacity: 0.99,
    fade: (i) => (i < NSEG * 0.82 ? 1 : Math.max(0.08, 1 - ((i - NSEG * 0.82) / (NSEG * 0.18)) * 0.92)),
  });
  // sznur: gładka linia środkowa, grubsza niż drut sprężyny
  const ropeLine = useFatSegments(ROPE_SEG, {
    color: EM.metal,
    width: 4,
    opacity: 0.99,
    fade: (i) => (i < ROPE_SEG * 0.82 ? 1 : Math.max(0.08, 1 - ((i - ROPE_SEG * 0.82) / (ROPE_SEG * 0.18)) * 0.92)),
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
  const ribbon = useRef<Group>(null);

  const disp = (u: number) => src.at(u / V);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    src.still = scene.motion === 0 || photo;
    src.stillA = amp;
    src.stillF = f;
    src.pulse = pulse;
    src.v = V;
    src.stillAt = (markIdx + 0.5) * PITCH;
    // cykl szarpnięcia: spokój, szarpnięcie, przebieg garbu do miejsca, gdzie sprężyna znika w tle, krótka przerwa
    src.rep = PULSE_LEAD + 0.5 / f + (0.82 * L) / V + 0.2;
    src.advance(photo ? 0 : dt * scene.motion * (slow ? 0.35 : 1), f, amp);

    springAlpha.current = damp(
      springAlpha.current,
      osrodek ? (selected && selected !== "sprezyna" && selected !== "zwoj" && selected !== "dlugosc-fali" ? 0.35 : 1) : 0,
      dt,
      6,
    );
    const sa = springAlpha.current;

    // ── sznur (gładka linia) ──
    let px = 0;
    let py = 0;
    let pz = 0;
    let o = 0;
    spring.object.visible = !rope;
    ropeLine.object.visible = rope;
    if (rope) {
      const ra = ropeLine.array;
      for (let k = 0; k <= ROPE_SEG; k++) {
        const u = (k / ROPE_SEG) * L;
        const d = sa > 0.01 ? disp(u) : 0;
        const x = X0 + u + (longitudinal ? d : 0);
        const y = longitudinal ? 0 : d;
        if (k > 0) {
          ra[o++] = px;
          ra[o++] = py;
          ra[o++] = 0;
          ra[o++] = x;
          ra[o++] = y;
          ra[o++] = 0;
        }
        px = x;
        py = y;
      }
      ropeLine.commit();
      ropeLine.object.material.opacity = 0.95 * sa;
    }

    // ── sprężyna ──
    const arr = spring.array;
    o = 0;
    for (let k = 0; k <= NSEG && !rope; k++) {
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
      const kk = markIdx * PER + k;
      const u = (kk / NSEG) * L;
      const th = (2 * Math.PI * kk) / PER;
      const d = sa > 0.01 ? disp(u) : 0;
      const x = X0 + u + (longitudinal ? d : 0);
      const rr = rope ? 0 : R * 1.08; // na sznurze – prosty niebieski odcinek
      const y = rr * Math.cos(th) + (longitudinal ? 0 : d);
      const z = rr * Math.sin(th);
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
    // wstążka na sznurze: zwisa z wyróżnionego miejsca i porusza się razem z nim
    if (ribbon.current) {
      const u = (markIdx + 0.5) * PITCH;
      const d = sa > 0.01 ? disp(u) : 0;
      ribbon.current.position.set(X0 + u + (longitudinal ? d : 0), longitudinal ? 0 : d, 0);
      ribbon.current.visible = sa > 0.05;
    }

    // ── ręka ──
    if (hand.current) {
      const h0 = photo ? src.at(0) : src.now; // na „zdjęciu” ręka stoi tam, gdzie zaczyna się zamrożona fala
      hand.current.position.set(X0 - 0.22 + (longitudinal ? h0 : 0), longitudinal ? 0 : h0, 0);
    }
    // przy szarpnięciach nie ma szeregu grzbietów – klamry długości fali nie rysujemy

    // ── klamra długości fali: od grzbietu do grzbietu (w fali podłużnej – od zagęszczenia do zagęszczenia) ──
    const value = (u: number) => (longitudinal ? -(disp(u + 0.03) - disp(u - 0.03)) / 0.06 : disp(u));
    const peak = longitudinal ? (2 * Math.PI * amp) / lambda : amp;
    let x1 = NaN;
    let x2 = NaN;
    if (sa > 0.3 && !pulse) {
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
  const restX = X0 + (markIdx + 0.5) * PITCH;
  const T = 1 / f;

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
        <primitive object={ropeLine.object} />
      </Part>

      <Part id="zwoj" anchor={[restX, 0.3, 0.2]}>
        <mesh position={[restX, 0, 0]}>
          <sphereGeometry args={[0.32, 12, 8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <primitive object={mark.object} />
        {rope && (
          <group ref={ribbon}>
            {/* dwie wstęgi zawiązane na sznurze – czerwone, jak wstążka w tekście lekcji */}
            <mesh position={[-0.07, -0.17, 0.02]} rotation-z={0.22}>
              <boxGeometry args={[0.07, 0.3, 0.014]} />
              <PartMaterial color={C.pink} baseGlow={0.35} />
            </mesh>
            <mesh position={[0.07, -0.16, 0.02]} rotation-z={-0.22}>
              <boxGeometry args={[0.07, 0.27, 0.014]} />
              <PartMaterial color={C.pink} baseGlow={0.35} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.06, 16, 12]} />
              <PartMaterial color={C.pink} baseGlow={0.35} />
            </mesh>
          </group>
        )}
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

      {numbers && !pulse && (
        <LiveReadout
          position={[0.1, 1.55, 0]}
          label="prędkość fali"
          get={() =>
            zapis === "lT"
              ? `${fmt(lambda, 2)} m / ${fmt(T, 2)} s = ${fmt(V, 1)} m/s`
              : `${fmt(lambda, 2)} m · ${fmt(f, 2)} Hz = ${fmt(V, 1)} m/s`
          }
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
