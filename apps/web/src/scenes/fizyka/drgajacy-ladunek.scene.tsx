/**
 * Drgający ładunek i jego linie pola — skąd się bierze fala elektromagnetyczna.
 * Elementy (id → YAML `parts`): ladunek, linie, odbiornik, czolo.
 * Wartości z `controls`/`state`:
 *   przesun       — true: ładunek przesuwa się wyżej, false: wraca (każda zmiana to jedno „szarpnięcie”)
 *   drgania       — ładunek drga sam, rytmicznie
 *   czestotliwosc — częstotliwość drgań [Hz, w czasie sceny], 0,5–1,6
 *   odbiornik     — czy pokazać daleki ładunek-odbiornik
 *   zwolnij       — zwolnione tempo (×0,4)
 * Ładunek można też złapać i poruszać nim w pionie (palcem albo myszą).
 *
 * Fizyka: linia pola to ślad punktów wysyłanych z ładunku w stałym kierunku z prędkością c (w scenie C jednostek/s),
 * z których każdy „pamięta” położenie i prędkość ładunku z chwili wysłania. Punkt w odległości r opuścił ładunek
 * w chwili t − r/c, więc wysokość linii to h(r) = y(t − r/c) + v(t − r/c)·r/c. Daleko linia wskazuje miejsce,
 * w którym ładunek BYŁBY, gdyby dalej poruszał się po staremu — wiadomość o zmianie ruchu jeszcze tam nie dotarła.
 * Załamanie linii to pole poprzeczne fali; jego nachylenie wynosi −a(t − r/c)·r/c², zgodnie ze wzorem na pole
 * promieniowania ładunku (przybliżenie v ≪ c). Odbiornik jest popychany polem poprzecznym ∝ −a(t − r/c)/r.
 */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group, Mesh, MeshBasicMaterial } from "three";
import { Part, SceneCanvas, damp, useScene, useSceneClock, useSceneValue } from "../kit";
import { ArrowField, ChargeBall, EM, useDrag, useFatSegments } from "./em";
import { GlowFloor, Settled, bool, noRaycast, num } from "./lab";

const C = 3.6; // prędkość „światła” w scenie [jedn./s]
const R = 4.4; // promień rysowanego pola
const R0 = 0.34; // linie zaczynają się na powierzchni ładunku
const SPOKES = 20;
const M = 150; // odcinków na linię
const HIST = 900; // próbek historii ruchu
const UP = 0.5; // o ile przesuwa się ładunek po „szarpnięciu”
const R_ODB = 3.5; // odległość odbiornika
const V_MAX = 0.28 * C;

interface Charge {
  y: number;
  v: number;
  a: number;
  /** cel ruchu swobodnego (przeciąganie, szarpnięcie) i jego wygładzona wersja */
  target: number;
  soft: number;
  /** drgania: faza, bieżąca amplituda, środek drgań */
  phase: number;
  amp: number;
  mid: number;
}

/** Historia ruchu ładunku (bufor kołowy, chronologicznie). */
function makeHistory() {
  return { t: new Float64Array(HIST), y: new Float32Array(HIST), v: new Float32Array(HIST), a: new Float32Array(HIST), head: -1, count: 0 };
}

function Model() {
  const scene = useScene();
  const clock = useSceneClock();
  const przesun = bool(useSceneValue<unknown>("przesun", false));
  const drgania = bool(useSceneValue<unknown>("drgania", false));
  const f = num(useSceneValue<unknown>("czestotliwosc", 1), 1);
  const showOdb = bool(useSceneValue<unknown>("odbiornik", true));
  const slow = bool(useSceneValue<unknown>("zwolnij", false));

  const y0 = przesun ? UP : 0;
  const ch = useRef<Charge>({ y: y0, v: 0, a: 0, target: y0, soft: y0, phase: 0, amp: 0, mid: 0 });
  const hist = useMemo(makeHistory, []);
  const time = useRef(0); // czas sceny (uwzględnia zwolnione tempo)
  const last = useRef(0);
  const jerkAt = useRef(-99); // chwila ostatniego szarpnięcia (do pierścienia „czoła”)
  const wasOsc = useRef(false);
  const beadY = useRef(0);
  const ePerp = useRef(0);

  const lines = useFatSegments(SPOKES * M, {
    color: EM.E,
    width: 2.2,
    fade: (i) => {
      const u = (i % M) / M;
      return 0.92 * (u < 0.8 ? 1 : 1 - (u - 0.8) / 0.2);
    },
  });
  const dirs = useMemo(() => Array.from({ length: SPOKES }, (_, s) => [Math.cos((s / SPOKES) * Math.PI * 2), Math.sin((s / SPOKES) * Math.PI * 2)] as const), []);
  const profile = useMemo(() => new Float32Array(M + 1), []);

  const ballRef = useRef<Group>(null);
  const beadRef = useRef<Group>(null);
  const ringRef = useRef<Mesh>(null);
  const ringMat = useRef<MeshBasicMaterial>(null);

  // każda zmiana przełącznika to jedno szarpnięcie
  const prev = useRef(przesun);
  useEffect(() => {
    if (prev.current === przesun) return;
    prev.current = przesun;
    ch.current.target = przesun ? UP : 0;
    jerkAt.current = time.current;
  }, [przesun]);

  const drag = useDrag({
    normal: [0, 0, 1],
    onStart: () => {
      if (drgania) scene.setValue("drgania", false);
      jerkAt.current = -99;
    },
    onDrag: (p) => {
      ch.current.target = Math.max(-0.6, Math.min(0.6, p.y));
    },
  });

  /** stan ładunku w chwili `tr` (interpolacja historii); przed początkiem historii — najstarsza próbka */
  const sample = (tr: number, start: number, out: { y: number; v: number; a: number; i: number }) => {
    const n = hist.count;
    if (n === 0) {
      out.y = ch.current.y;
      out.v = 0;
      out.a = 0;
      out.i = start;
      return;
    }
    // `start` = ile próbek wstecz od najnowszej zaczynamy szukać (wołamy z malejącym tr → idziemy tylko wstecz)
    let k = start;
    while (k < n - 1 && hist.t[(hist.head - k + HIST) % HIST]! > tr) k++;
    const i1 = (hist.head - k + HIST) % HIST; // próbka nie późniejsza niż tr (albo najstarsza)
    out.i = k;
    if (k === 0 || hist.t[i1]! > tr) {
      out.y = hist.y[i1]!;
      out.v = k === 0 ? hist.v[i1]! : 0;
      out.a = k === 0 ? hist.a[i1]! : 0;
      return;
    }
    const i2 = (i1 + 1) % HIST;
    const span = hist.t[i2]! - hist.t[i1]!;
    const u = span > 1e-9 ? (tr - hist.t[i1]!) / span : 0;
    out.y = hist.y[i1]! + (hist.y[i2]! - hist.y[i1]!) * u;
    out.v = hist.v[i1]! + (hist.v[i2]! - hist.v[i1]!) * u;
    out.a = hist.a[i1]! + (hist.a[i2]! - hist.a[i1]!) * u;
  };
  const tmp = useMemo(() => ({ y: 0, v: 0, a: 0, i: 0 }), []);

  useFrame(() => {
    const raw = clock.current - last.current;
    last.current = clock.current;
    const dtAll = Math.max(0, Math.min(raw, 0.05)) * (slow ? 0.4 : 1);
    const c = ch.current;

    // ── ruch ładunku (małymi krokami, żeby przyspieszenie było gładkie) ──
    const steps = Math.max(1, Math.ceil(dtAll / (1 / 240)));
    const h = dtAll / steps;
    const w = 2 * Math.PI * f;
    for (let s = 0; s < steps && h > 0; s++) {
      if (drgania) {
        if (!wasOsc.current) {
          // start drgań od bieżącego położenia: środek drgań płynnie wraca do zera
          c.mid = c.y;
          c.amp = 0;
          c.phase = 0;
          wasOsc.current = true;
        }
        // amplituda dobrana do częstotliwości tak, żeby fala była czytelna w całym kadrze
        const ampGoal = Math.min(0.4, 5.9 / (w * w));
        c.amp = damp(c.amp, ampGoal, h, 2.5);
        c.mid = damp(c.mid, 0, h, 1.2);
        c.phase += w * h;
        c.y = c.mid + c.amp * Math.sin(c.phase);
        c.v = c.amp * w * Math.cos(c.phase);
        c.a = -c.amp * w * w * Math.sin(c.phase);
        c.target = c.soft = c.y;
      } else {
        wasOsc.current = false;
        // ruch swobodny: ładunek goni wygładzony cel (sprężyna krytycznie tłumiona) — bez skoków przyspieszenia
        c.soft = damp(c.soft, c.target, h, 6);
        const k = 6.5;
        c.a = k * k * (c.soft - c.y) - 2 * k * c.v;
        c.v = Math.max(-V_MAX, Math.min(V_MAX, c.v + c.a * h));
        c.y += c.v * h;
      }
      time.current += h;
      hist.head = (hist.head + 1) % HIST;
      hist.count = Math.min(HIST, hist.count + 1);
      hist.t[hist.head] = time.current;
      hist.y[hist.head] = c.y;
      hist.v[hist.head] = c.v;
      hist.a[hist.head] = c.a;
    }
    const now = time.current;

    // ── profil linii pola: h(r) = y(t − r/c) + v(t − r/c)·r/c ──
    let from = 0;
    for (let j = 0; j <= M; j++) {
      const r = R0 + ((R - R0) * j) / M;
      sample(now - r / C, from, tmp);
      from = tmp.i;
      profile[j] = tmp.y + (tmp.v * r) / C;
    }
    const arr = lines.array;
    let o = 0;
    for (let s = 0; s < SPOKES; s++) {
      const [cx, cz] = dirs[s]!;
      for (let j = 0; j < M; j++) {
        const r1 = R0 + ((R - R0) * j) / M;
        const r2 = R0 + ((R - R0) * (j + 1)) / M;
        arr[o++] = cx * r1;
        arr[o++] = profile[j]!;
        arr[o++] = cz * r1;
        arr[o++] = cx * r2;
        arr[o++] = profile[j + 1]!;
        arr[o++] = cz * r2;
      }
    }
    lines.commit();

    if (ballRef.current) ballRef.current.position.y = c.y;

    // ── odbiornik: pole poprzeczne ∝ −a(t − r/c)/r popycha ładunek ──
    sample(now - R_ODB / C, 0, tmp);
    ePerp.current = -tmp.a / R_ODB;
    beadY.current = damp(beadY.current, Math.max(-0.8, Math.min(0.8, 0.2 * ePerp.current)), Math.max(dtAll, 1e-4), 16);
    if (beadRef.current) beadRef.current.position.y = beadY.current;

    // ── czoło „wiadomości” po szarpnięciu ──
    const ring = ringRef.current;
    if (ring && ringMat.current) {
      const rr = C * (now - jerkAt.current);
      const on = rr > 0.05 && rr < R;
      ring.visible = on;
      if (on) {
        ring.scale.set(rr, rr, 1);
        ringMat.current.opacity = 0.75 * (1 - rr / R) + 0.1;
      }
    }
  });

  return (
    <>
      <GlowFloor radius={R + 0.8} y={-1.15} color={EM.dim} grid={false} />

      {/* oś, wzdłuż której porusza się ładunek */}
      <mesh raycast={noRaycast}>
        <cylinderGeometry args={[0.008, 0.008, 2.1, 6]} />
        <meshBasicMaterial color={EM.dim} transparent opacity={0.5} />
      </mesh>

      <Part id="linie" shell anchor={[-2.0, 0.05, 1.5]}>
        <primitive object={lines.object} />
        {/* niewidoczny krążek — żeby dało się kliknąć „linie pola” */}
        <mesh rotation-x={-Math.PI / 2}>
          <circleGeometry args={[R, 48]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </Part>

      <Part id="czolo">
        <mesh ref={ringRef} rotation-x={-Math.PI / 2} visible={false} raycast={noRaycast}>
          <torusGeometry args={[1, 0.009, 8, 128]} />
          <meshBasicMaterial ref={ringMat} color={EM.energy} transparent opacity={0.6} depthWrite={false} toneMapped={false} />
        </mesh>
      </Part>

      <group ref={ballRef}>
        <Part id="ladunek" anchor={[0, 0.55, 0]} layer={20}>
          <ChargeBall sign={1} radius={0.34} />
          {/* większy, niewidoczny uchwyt — łatwiej złapać palcem */}
          <mesh {...drag}>
            <sphereGeometry args={[0.8, 16, 12]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </Part>
      </group>

      {showOdb && (
        <group position={[R_ODB, 0, 0]}>
          {/* prowadnica: odbiornik może się ruszać tylko w górę i w dół */}
          <mesh raycast={noRaycast}>
            <cylinderGeometry args={[0.007, 0.007, 1.9, 6]} />
            <meshBasicMaterial color={EM.dim} transparent opacity={0.55} />
          </mesh>
          <group ref={beadRef}>
            <Part id="odbiornik" anchor={[0, 0.34, 0]}>
              <ChargeBall sign={1} radius={0.17} />
            </Part>
            <ArrowField
              count={1}
              color={EM.E}
              width={0.03}
              head={0.16}
              update={(wr) => {
                const e = ePerp.current;
                const len = Math.min(1.1, Math.abs(e) * 0.42);
                if (len < 0.06) wr.hide(0);
                else wr.set(0, 0, Math.sign(e) * 0.2, 0, 0, Math.sign(e), 0, len, 1);
              }}
            />
          </group>
        </group>
      )}
    </>
  );
}

export default function DrgajacyLadunekScene() {
  return (
    <SceneCanvas camera={[0, 6.2, 9.9]} target={[0, -0.1, 0]} fov={40} minDistance={4} maxDistance={20} autoRotate={0.16} swing={0.3} focusDistance={6.5} maxPolarAngle={Math.PI / 2 - 0.06}>
      <Settled>
        <Model />
      </Settled>
    </SceneCanvas>
  );
}
