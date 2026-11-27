/**
 * Fala elektromagnetyczna z bliska — antena nadaje, antena odbiera.
 * Elementy (id → YAML `parts`): nadajnik, elektrony, pole-e, pole-b, dlugosc-fali, kierunek, odbiornik.
 * Wartości z `controls`/`state`:
 *   czestotliwosc — częstotliwość drgań elektronów w nadajniku (jednostki sceny, 0,4–1,6), domyślnie 0,8
 *   pokazE        — czy rysować pole elektryczne (żółte, pionowe), domyślnie true
 *   pokazB        — czy rysować pole magnetyczne (fioletowe, poziome), domyślnie true
 *   nadajnik      — czy nadajnik pracuje, domyślnie true
 *   zwolnij       — zwolniony ruch (×0,3), domyślnie false
 *   klamra        — (tylko `state` kroku) pokaż klamrę długości fali; przy swobodnym odkrywaniu widać ją zawsze
 *
 * Fizyka: scena pamięta, co nadajnik wysłał w każdej chwili (bufor historii), a pole w punkcie x to sygnał
 * sprzed czasu (x − x₀)/c. Dzięki temu fala ma czoło, po zmianie częstotliwości stare i nowe fale biegną
 * obok siebie z tą samą prędkością, a po wyłączeniu nadajnika wysłana fala odjeżdża sama.
 * E i B są w fazie, prostopadłe do siebie i do kierunku biegu (E × B wskazuje kierunek biegu).
 * Uproszczenia: fala płaska wzdłuż jednej prostej (prawdziwa rozchodzi się na wszystkie strony i słabnie),
 * pominięte pole tuż przy antenie, długości strzałek E i B w umownej, wspólnej skali.
 */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, DoubleSide, type Group, type Mesh, type MeshBasicMaterial, type MeshStandardMaterial, type PointLight } from "three";
import { Arrow, Part, PartMaterial, SceneCanvas, damp, useScene, useSceneClock, useSceneValue } from "../kit";
import { ArrowField, EM, Glyph, type ArrowWriter } from "./em";
import { GlowFloor, Readout, Settled, bool, noRaycast, num } from "./lab";

const X_TX = -3.7; // nadajnik
const X_RX = 3.7; // odbiornik
const SPEED = 1.8; // prędkość fali w jednostkach sceny na sekundę („c” sceny)
const AMP = 1.0; // największa długość strzałki pola
const ROD = 2.1; // wysokość pręta anteny
const FLOOR_Y = -1.78;
const H = 1 / 120; // krok próbkowania historii [s]
const NBUF = 1024; // 8,5 s historii — fala przebywa scenę w ok. 4 s

/** Pamięć nadajnika: co wysłał w kolejnych chwilach. */
class WaveSim {
  private buf = new Float32Array(NBUF);
  private head = 0;
  private acc = 0;
  private phase = 0;
  private env = 0;
  /** bieżąca wartość sygnału przy samej antenie (−1…1) */
  now = 0;
  /** obraz nieruchomy (ograniczenie ruchu): fala ustalona zamiast historii */
  still = false;
  stillOn = true;
  stillF = 0.8;

  advance(dt: number, f: number, on: boolean) {
    const target = on ? 1 : 0;
    const tick = (h: number) => {
      this.phase += 2 * Math.PI * f * h;
      const d = h / 0.35;
      this.env = this.env < target ? Math.min(target, this.env + d) : Math.max(target, this.env - d);
    };
    let rem = dt;
    while (this.acc + rem >= H) {
      const h = H - this.acc;
      tick(h);
      this.head += 1;
      this.buf[this.head % NBUF] = this.env * Math.sin(this.phase);
      rem -= h;
      this.acc = 0;
    }
    tick(rem);
    this.acc += rem;
    if (this.phase > 1e4) this.phase -= 2 * Math.PI * Math.floor(this.phase / (2 * Math.PI));
    this.now = this.env * Math.sin(this.phase);
  }

  /** Wartość pola (−1…1) w punkcie x: sygnał nadajnika sprzed (x − x₀)/c sekund. */
  at(x: number): number {
    const tau = Math.max(0, (x - X_TX) / SPEED);
    if (this.still) return this.stillOn ? Math.sin(Math.PI / 2 - 2 * Math.PI * this.stillF * tau) : 0;
    if (tau <= this.acc) {
      const a = this.buf[this.head % NBUF]!;
      return this.acc > 1e-6 ? a + (this.now - a) * (1 - tau / this.acc) : this.now;
    }
    const back = (tau - this.acc) / H;
    const k = Math.floor(back);
    if (k + 1 > this.head || k + 1 >= NBUF) return 0; // tam fala jeszcze nie dotarła
    const a = this.buf[(this.head - k) % NBUF]!;
    const b = this.buf[(this.head - k - 1) % NBUF]!;
    return a + (b - a) * (back - k);
  }
}

/** Napędza symulację — pierwszy w drzewie, żeby reszta czytała już bieżącą klatkę. */
function WaveDriver({ sim }: { sim: WaveSim }) {
  const clock = useSceneClock();
  const scene = useScene();
  const f = num(useSceneValue<unknown>("czestotliwosc", 0.8), 0.8);
  const on = bool(useSceneValue<unknown>("nadajnik", true));
  const slow = bool(useSceneValue<unknown>("zwolnij", false));
  const last = useRef(0);
  useFrame(() => {
    const t = clock.current;
    const dt = Math.min(0.1, Math.max(0, t - last.current));
    last.current = t;
    sim.still = scene.motion === 0;
    sim.stillOn = on;
    sim.stillF = f;
    if (sim.still) sim.now = on ? 1 : 0;
    else sim.advance(dt * (slow ? 0.3 : 1), f, on);
  });
  return null;
}

const NA = 45; // strzałek każdego pola
const ARROW_X0 = X_TX + 0.34;
const ARROW_DX = (X_RX - 0.34 - ARROW_X0) / (NA - 1);
const NR = 150; // próbek wstęgi

/** Półprzezroczysta wstęga między osią a grotami strzałek — „żagiel” pola. */
function Ribbon({ sim, axis, color, shown }: { sim: WaveSim; axis: "y" | "z"; color: string; shown: () => number }) {
  const mat = useRef<MeshBasicMaterial>(null);
  const geo = useMemo(() => {
    const g = new BufferGeometry();
    const pos = new Float32Array(NR * 2 * 3);
    const idx: number[] = [];
    for (let i = 0; i < NR; i++) {
      const x = ARROW_X0 + ((X_RX - 0.34 - ARROW_X0) * i) / (NR - 1);
      pos[i * 6] = x;
      pos[i * 6 + 3] = x;
      if (i < NR - 1) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    g.setAttribute("position", new BufferAttribute(pos, 3));
    g.setIndex(idx);
    return g;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame(() => {
    const attr = geo.attributes.position as BufferAttribute;
    const pos = attr.array as Float32Array;
    const o = axis === "y" ? 1 : 2;
    for (let i = 0; i < NR; i++) pos[i * 6 + 3 + o] = sim.at(pos[i * 6]!) * AMP;
    attr.needsUpdate = true;
    if (mat.current) mat.current.opacity = 0.16 * shown();
  });
  return (
    <mesh geometry={geo} frustumCulled={false} raycast={noRaycast}>
      <meshBasicMaterial ref={mat} color={color} transparent opacity={0.16} side={DoubleSide} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/** Pręt anteny: szklista rurka, w której widać elektrony. */
function Rod() {
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.1, 0.1, ROD, 32, 1, true]} />
        <PartMaterial color={EM.metal} glass opacity={0.3} />
      </mesh>
      {[1, -1].map((s) => (
        <mesh key={s} position={[0, (s * ROD) / 2, 0]}>
          <sphereGeometry args={[0.12, 24, 16]} />
          <PartMaterial color={EM.metal} metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

const ELECTRON_YS = [-0.84, -0.6, -0.36, -0.12, 0.12, 0.36, 0.6, 0.84];

function Electrons({ shift }: { shift: () => number }) {
  const g = useRef<Group>(null);
  useFrame(() => {
    if (g.current) g.current.position.y = shift();
  });
  return (
    <group ref={g}>
      {ELECTRON_YS.map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <sphereGeometry args={[0.062, 20, 14]} />
          <PartMaterial color={EM.minus} baseGlow={0.55} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

/** Klamra „od grzbietu do grzbietu” — jedzie razem z falą i wraca o jedną długość fali. */
function Wavelength({ sim, shown }: { sim: WaveSim; shown: () => number }) {
  const bar = useRef<Mesh>(null);
  const tickA = useRef<Mesh>(null);
  const tickB = useRef<Mesh>(null);
  const label = useRef<Group>(null);
  const text = useRef<HTMLSpanElement>(null);
  const mats = useRef<MeshBasicMaterial[]>([]);
  const alpha = useRef(0);
  useFrame((_, dt) => {
    // dwa pierwsze grzbiety pola E na prawo od X_MIN
    const X_MIN = -2.75;
    let x1 = NaN;
    let x2 = NaN;
    let prev = sim.at(X_MIN - 0.04);
    let cur = sim.at(X_MIN);
    for (let x = X_MIN; x < X_RX - 0.3; x += 0.04) {
      const next = sim.at(x + 0.04);
      if (cur > 0.55 && cur >= prev && cur > next) {
        // dokładniejsze położenie szczytu (parabola przez trzy punkty)
        const den = prev - 2 * cur + next;
        const xp = x + (den !== 0 ? (0.02 * (prev - next)) / den : 0);
        if (Number.isNaN(x1)) x1 = xp;
        else {
          x2 = xp;
          break;
        }
      }
      prev = cur;
      cur = next;
    }
    const ok = !Number.isNaN(x2);
    let target = 0;
    if (ok) {
      const lambda = x2 - x1;
      const u = (x1 - X_MIN) / lambda; // 0…1: jak daleko klamra odjechała od startu
      target = sim.still ? 1 : Math.min(1, u / 0.12, (1 - u) / 0.12);
      const y = AMP + 0.2;
      bar.current?.position.set((x1 + x2) / 2, y, 0);
      bar.current?.scale.set(lambda, 1, 1);
      tickA.current?.position.set(x1, y - 0.09, 0);
      tickB.current?.position.set(x2, y - 0.09, 0);
      label.current?.position.set((x1 + x2) / 2, y + 0.3, 0);
    }
    alpha.current = damp(alpha.current, Math.max(0, target) * shown(), dt, 14);
    for (const m of mats.current) m.opacity = alpha.current * 0.95;
    const box = text.current?.parentElement?.parentElement;
    if (box) box.style.opacity = String(Math.min(1, alpha.current * 1.2));
  });
  const setMat = (i: number) => (m: MeshBasicMaterial | null) => {
    if (m) mats.current[i] = m;
  };
  return (
    <>
      <mesh ref={bar}>
        <boxGeometry args={[1, 0.028, 0.028]} />
        <meshBasicMaterial ref={setMat(0)} color={EM.text} transparent opacity={0} toneMapped={false} />
      </mesh>
      <mesh ref={tickA}>
        <boxGeometry args={[0.028, 0.2, 0.028]} />
        <meshBasicMaterial ref={setMat(1)} color={EM.text} transparent opacity={0} toneMapped={false} />
      </mesh>
      <mesh ref={tickB}>
        <boxGeometry args={[0.028, 0.2, 0.028]} />
        <meshBasicMaterial ref={setMat(2)} color={EM.text} transparent opacity={0} toneMapped={false} />
      </mesh>
      <group ref={label}>
        <Readout position={[0, 0, 0]} value={<span ref={text}>długość fali</span>} color={EM.text} small />
      </group>
    </>
  );
}

function Model() {
  const scene = useScene();
  const sim = useMemo(() => new WaveSim(), []);
  const showE = bool(useSceneValue<unknown>("pokazE", true));
  const showB = bool(useSceneValue<unknown>("pokazB", true));
  const selected = scene.active ?? scene.focus;
  // klamra długości fali: zawsze przy odkrywaniu, w przewodniku tylko w krokach, które o niej mówią
  const bracketOn = bool(useSceneValue<unknown>("klamra", false));
  // Kroki przewodnika chowają pola przełącznikami. Kto przechodzi do „Odkrywaj”, dostaje z powrotem całą falę.
  const explore = scene.step < 0;
  useEffect(() => {
    if (!explore) return;
    scene.setValue("pokazE", true);
    scene.setValue("pokazB", true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [explore]);
  const bracket = scene.step < 0 || bracketOn || selected === "dlugosc-fali";
  const dimE = selected === "pole-b" ? 0.22 : 1;
  const dimB = selected === "pole-e" || selected === "dlugosc-fali" ? 0.22 : 1;

  // płynne pojawianie się i znikanie pól
  const fadeE = useRef(showE ? 1 : 0);
  const fadeB = useRef(showB ? 1 : 0);
  const rx = useRef({ shift: 0, level: 0 });
  const lamp = useRef<MeshStandardMaterial>(null);
  const lampLight = useRef<PointLight>(null);

  useFrame((_, dt) => {
    fadeE.current = damp(fadeE.current, showE ? dimE : 0, dt, 7);
    fadeB.current = damp(fadeB.current, showB ? dimB : 0, dt, 7);
    // odbiornik: pole fali popycha elektrony; lampka świeci, gdy drgają
    const e = sim.at(X_RX);
    rx.current.shift = damp(rx.current.shift, -0.17 * e, dt, 18);
    rx.current.level = sim.still ? Math.abs(e) : damp(rx.current.level, Math.min(1, 2 * e * e), dt, 2.2);
    if (lamp.current) lamp.current.emissiveIntensity = 0.04 + 2.4 * rx.current.level;
    if (lampLight.current) lampLight.current.intensity = 7 * rx.current.level;
  });

  const updateE = (w: ArrowWriter) => {
    const k = fadeE.current;
    for (let i = 0; i < NA; i++) {
      const x = ARROW_X0 + i * ARROW_DX;
      const v = sim.at(x);
      const a = Math.abs(v);
      if (k < 0.01 || a < 0.03) w.hide(i);
      else w.set(i, x, 0, 0, 0, v, 0, a * AMP, (0.35 + 0.65 * a) * k);
    }
  };
  const updateB = (w: ArrowWriter) => {
    const k = fadeB.current;
    for (let i = 0; i < NA; i++) {
      const x = ARROW_X0 + i * ARROW_DX;
      const v = sim.at(x);
      const a = Math.abs(v);
      if (k < 0.01 || a < 0.03) w.hide(i);
      else w.set(i, x, 0, 0, 0, 0, v, a * AMP, (0.35 + 0.65 * a) * k);
    }
  };

  return (
    <>
      <WaveDriver sim={sim} />

      {/* oś, wzdłuż której biegnie fala */}
      <mesh position={[0, 0, 0]} rotation-z={Math.PI / 2} raycast={noRaycast}>
        <cylinderGeometry args={[0.008, 0.008, X_RX - X_TX, 8]} />
        <meshBasicMaterial color="#5a5a80" toneMapped={false} />
      </mesh>

      {/* ───── nadajnik ───── */}
      <group position={[X_TX, 0, 0]}>
        <Part id="nadajnik" shell anchor={[0.02, -0.55, 0.14]}>
          <Rod />
          {/* generator, który rytmicznie przepycha elektrony */}
          <mesh position={[0, -ROD / 2 - 0.3, 0]}>
            <boxGeometry args={[0.62, 0.44, 0.5]} />
            <PartMaterial color="#3a3f6b" metalness={0.35} roughness={0.45} />
          </mesh>
          <Glyph text="~" color={EM.text} size={0.34} position={[0, -ROD / 2 - 0.3, 0.27]} />
        </Part>
        <Part id="elektrony" anchor={[0.08, 0.5, 0.12]}>
          <Electrons shift={() => -0.17 * sim.now} />
        </Part>
      </group>
      <Readout position={[X_TX + 0.3, FLOOR_Y + 0.05, 0.5]} value="nadajnik" color={EM.metal} small />

      {/* ───── fala ───── */}
      {showE && (
        <Part id="pole-e" layer={5} anchor={[-1.95, 0.72, 0]}>
          <mesh>
            <planeGeometry args={[X_RX - X_TX - 0.7, 2 * AMP]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} side={DoubleSide} />
          </mesh>
        </Part>
      )}
      {showB && (
        <Part id="pole-b" layer={5} anchor={[0.35, 0, 0.72]}>
          <mesh rotation-x={Math.PI / 2}>
            <planeGeometry args={[X_RX - X_TX - 0.7, 2 * AMP]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} side={DoubleSide} />
          </mesh>
        </Part>
      )}
      <Ribbon sim={sim} axis="y" color={EM.E} shown={() => fadeE.current} />
      <Ribbon sim={sim} axis="z" color={EM.B} shown={() => fadeB.current} />
      <ArrowField count={NA} color={EM.E} width={0.024} head={0.15} update={updateE} />
      <ArrowField count={NA} color={EM.B} width={0.024} head={0.15} update={updateB} />

      <Part id="dlugosc-fali" anchor={[-1.6, AMP + 0.2, 0]}>
        <Wavelength sim={sim} shown={() => (bracket ? fadeE.current : 0)} />
      </Part>

      <Part id="kierunek" anchor={[0.1, -1.36, 0.12]}>
        <Arrow from={[-1.1, -1.36, 0]} to={[1.3, -1.36, 0]} color={EM.energy} width={0.035} head={0.3} />
      </Part>

      {/* ───── odbiornik ───── */}
      <group position={[X_RX, 0, 0]}>
        <Part id="odbiornik" anchor={[0.02, -0.55, 0.14]}>
          <Rod />
          <Electrons shift={() => rx.current.shift} />
          {/* oprawka i lampka */}
          <mesh position={[0, -ROD / 2 - 0.13, 0]}>
            <cylinderGeometry args={[0.11, 0.13, 0.16, 24]} />
            <PartMaterial color="#3a3f6b" metalness={0.35} roughness={0.45} />
          </mesh>
          <mesh position={[0, -ROD / 2 - 0.38, 0]}>
            <sphereGeometry args={[0.22, 32, 24]} />
            <meshStandardMaterial ref={lamp} color="#6f6d86" emissive="#ffe9b0" emissiveIntensity={0.04} roughness={0.3} toneMapped={false} />
          </mesh>
          <pointLight ref={lampLight} position={[0, -ROD / 2 - 0.38, 0.3]} color="#ffe9b0" intensity={0} distance={3.2} />
        </Part>
      </group>
      <Readout position={[X_RX - 0.3, FLOOR_Y + 0.05, 0.5]} value="odbiornik" color={EM.metal} small />
    </>
  );
}

export default function FalaElektromagnetycznaScene() {
  return (
    <SceneCanvas
      camera={[2.3, 2.7, 10.9]}
      target={[0, -0.4, 0]}
      fov={40}
      minDistance={3}
      maxDistance={20}
      autoRotate={0.18}
      swing={0.22}
      focusDistance={4.6}
      maxPolarAngle={Math.PI * 0.56}
    >
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={6.4} y={FLOOR_Y} color="#5b6699" />
    </SceneCanvas>
  );
}
