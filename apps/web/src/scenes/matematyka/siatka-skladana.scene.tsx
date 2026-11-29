/**
 * Siatka składana – laboratorium modeli z kartonu (3D): siatka leży na stole i składa się suwakiem w bryłę.
 *
 *   ostrosłup prawidłowy czworokątny – kwadrat o boku a i cztery trójkąty równoramienne o wysokości h („gwiazda”).
 *     Trójkąty podnoszą się na zawiasach przy bokach kwadratu.
 *       h > a/2 – czubki spotykają się nad środkiem podstawy: powstaje ostrosłup,
 *       h = a/2 – trójkąty kładą się płasko i dokładnie przykrywają kwadrat: „płaska koperta”,
 *       h < a/2 – trójkąty są za krótkie: nawet położone płasko nie stykają się (różowe pole = nieprzykryta podstawa).
 *     Żółty odcinek na trójkącie to jego wysokość h, przerywany na kwadracie – połowa boku (od środka do boku).
 *     Po złożeniu na płasko wysokość trójkąta kładzie się dokładnie na połowie boku – widać, która jest dłuższa.
 *   graniastosłup prosty trójkątny – pasek trzech prostokątów a × H i dwa trójkąty równoboczne o boku a
 *     doklejone nad i pod środkowym prostokątem. Środkowy prostokąt leży na stole, boczne podnoszą się o 120°
 *     i spotykają nad nim, potem trójkąty zamykają oba końce.
 *
 * Elementy (id → YAML `parts`): podstawy, sciany-boczne, wysokosc, polowa-boku, szczelina, zakladki.
 * Stan (`controls` / `state` / `params`):
 *   bryla     – "ostroslup" | "graniastoslup" (domyślnie ostroslup)
 *   a         – bok podstawy w cm (ostrosłup: 2–8, domyślnie 6; graniastosłup: 2–8, domyślnie 5)
 *   h         – ostrosłup: wysokość trójkątnej ściany bocznej w cm, 1–9 (domyślnie 7)
 *   wysokosc  – graniastosłup: wysokość bryły (długość prostokątów paska) w cm, 2–12 (domyślnie 8)
 *   zloz      – 0–100 (% złożenia)
 *   etap      – "glowna" (tylko część główna: kwadrat albo pasek prostokątów) | "siatka" (cała siatka; domyślnie)
 *   zakladki  – true: na płaskiej siatce zakładki do klejenia o szerokości 0,7 cm (ostrosłup: po prawej stronie
 *               każdego trójkąta; graniastosłup: na wolnym brzegu paska i na wolnych bokach obu trójkątów)
 *   wymiary   – podpisy wymiarów na płaskiej siatce (domyślnie true)
 *   tabelka   – panel z wymiarami i werdyktem (domyślnie true)
 *
 * Skala: bryła i siatka zachowują prawdziwe proporcje; rozłożona siatka jest pokazana mniejsza niż złożona bryła.
 */
import { useMemo, useRef, useState, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BufferGeometry, DoubleSide, Float32BufferAttribute, type Group, type Mesh } from "three";
import { Part, PartMaterial, SceneCanvas, damp, smooth, useFitScale, useScene, useSceneValue } from "../kit";
import { KOLOR, Label, noRaycast } from "./wspolne";

const C_BASE = "#38e8ff"; // podstawy – jak w scenie „graniastosłup czy ostrosłup”
const G_BASE = "#0a6f88";
const C_SIDE = "#8b6cff"; // ściany boczne
const G_SIDE = "#4630b4";
const C_TAB = "#cfd3ff";
const C_H = KOLOR.sun; // wysokość ściany i połowa boku
const C_BAD = KOLOR.pink;
const BODY = "var(--font-body, 'Inter', system-ui, sans-serif)";
const INSET = 0.965; // ściany odrobinę mniejsze – widać linie zgięcia
const LIFT = 0.08; // trójkąty nad kwadratem (cm) – bez migotania, gdy leżą płasko
const TAB = 0.7; // szerokość zakładki (cm)
const H_MAX = 9;
const SQ3 = Math.sqrt(3);

const num = (v: unknown, d: number) => {
  const x = typeof v === "number" ? v : Number(v);
  return Number.isFinite(x) ? x : d;
};
const bool = (v: unknown, d: boolean) => (v === undefined || v === null ? d : v === true || v === "true" || v === 1);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
/** Liczba po polsku: przecinek dziesiętny, bez zbędnych zer. */
function pl(n: number) {
  const r = Math.round(n * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1).replace(".", ",");
}

type P2 = [number, number]; // punkt w płaszczyźnie ściany: (x, z), y = 0

/** Płaski wielokąt w płaszczyźnie XZ (wachlarz trójkątów), zmniejszony względem środka o INSET. */
function polygon(points: P2[], inset = INSET): BufferGeometry {
  const cx = points.reduce((s, p) => s + p[0], 0) / points.length;
  const cz = points.reduce((s, p) => s + p[1], 0) / points.length;
  const q = points.map(([x, z]) => [cx + (x - cx) * inset, cz + (z - cz) * inset] as P2);
  const pos: number[] = [];
  for (let i = 1; i < q.length - 1; i++) pos.push(q[0]![0], 0, q[0]![1], q[i]![0], 0, q[i]![1], q[i + 1]![0], 0, q[i + 1]![1]);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

/** Zakładka do klejenia: trapez przy krawędzi P → Q, po stronie przeciwnej do punktu `inside`. */
function tabGeometry(p: P2, q: P2, inside: P2): BufferGeometry {
  const dx = q[0] - p[0];
  const dz = q[1] - p[1];
  const len = Math.hypot(dx, dz);
  const ux = dx / len;
  const uz = dz / len;
  let nx = -uz;
  let nz = ux;
  const mx = (p[0] + q[0]) / 2;
  const mz = (p[1] + q[1]) / 2;
  if (nx * (inside[0] - mx) + nz * (inside[1] - mz) > 0) {
    nx = -nx;
    nz = -nz;
  }
  const cut = Math.min(TAB * 0.9, len * 0.3);
  return polygon(
    [
      [p[0] + nx * 0.05, p[1] + nz * 0.05],
      [q[0] + nx * 0.05, q[1] + nz * 0.05],
      [q[0] + nx * TAB - ux * cut, q[1] + nz * TAB - uz * cut],
      [p[0] + nx * TAB + ux * cut, p[1] + nz * TAB + uz * cut],
    ],
    1,
  );
}

function Sheet({ geo, color, glow }: { geo: BufferGeometry; color: string; glow: string }) {
  return (
    <mesh geometry={geo}>
      <PartMaterial color={color} glow={glow} baseGlow={0.12} roughness={0.5} side={DoubleSide} />
    </mesh>
  );
}

function Tab({ geo }: { geo: BufferGeometry }) {
  return (
    <mesh geometry={geo}>
      <PartMaterial color={C_TAB} baseGlow={0.06} roughness={0.6} side={DoubleSide} opacity={0.55} />
    </mesh>
  );
}

function Dim({ position, children, color }: { position: [number, number, number]; children: ReactNode; color?: string }) {
  return (
    <Label position={position} size={13} color={color} style={{ fontFamily: BODY, fontWeight: 700 }}>
      {children}
    </Label>
  );
}

type Anim = { current: { t: number; h: number } };

/* ───────────────────────── ostrosłup prawidłowy czworokątny ───────────────────────── */

/** Kąt obrotu trójkąta wokół boku podstawy: 0 = płasko na zewnątrz, −π = płasko na podstawie. */
function pyramidAngle(a: number, h: number) {
  const r = a / 2;
  return h > r ? -(Math.PI - Math.acos(r / h)) : -Math.PI;
}

function Pyramid({ a, h, anim, flat, showSides, tabs, dims }: { a: number; h: number; anim: Anim; flat: boolean; showSides: boolean; tabs: boolean; dims: boolean }) {
  const r = a / 2;
  const hinges = useRef<(Group | null)[]>([]);
  const hBar = useRef<Mesh>(null);
  const gap = useRef<Mesh>(null);
  const lastH = useRef(-1);
  const base = useMemo(() => polygon([[-r, -r], [r, -r], [r, r], [-r, r]]), [r]);
  // jeden trójkąt (wspólny dla czterech ścian) – wierzchołki przeliczane, gdy zmienia się h
  const tri = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(new Float32Array(9), 3));
    return g;
  }, []);
  const tabGeo = useMemo(() => tabGeometry([r, 0], [0, h], [-r, 0]), [r, h]);
  // różowe pole: część kwadratu, której nie przykryły położone płasko trójkąty (wachlarz z 8 trójkątów)
  const gapGeo = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(new Float32Array(8 * 9), 3));
    return g;
  }, []);

  useFrame(() => {
    const cur = anim.current;
    const t = smooth(cur.t);
    const hh = cur.h;
    if (Math.abs(hh - lastH.current) > 1e-5) {
      lastH.current = hh;
      const cz = hh / 3;
      const s = INSET;
      const arr = tri.attributes.position!.array as Float32Array;
      const v: P2[] = [
        [-r, 0],
        [r, 0],
        [0, hh],
      ];
      v.forEach(([x, z], i) => {
        arr[i * 3] = x * s;
        arr[i * 3 + 1] = 0;
        arr[i * 3 + 2] = cz + (z - cz) * s;
      });
      tri.attributes.position!.needsUpdate = true;
      tri.computeVertexNormals();
      tri.computeBoundingSphere();
      // wachlarz: na przemian czubek trójkąta (odległość r − h od środka) i róg kwadratu
      const g = gapGeo.attributes.position!.array as Float32Array;
      const ring: P2[] = [];
      const dirs: P2[] = [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0],
      ];
      for (let i = 0; i < 4; i++) {
        const [nx, nz] = dirs[i]!;
        const [mx, mz] = dirs[(i + 1) % 4]!;
        const d = Math.max(0, r - hh);
        ring.push([nx * d, nz * d], [(nx + mx) * r, (nz + mz) * r]);
      }
      for (let j = 0; j < 8; j++) {
        const p = ring[j]!;
        const q = ring[(j + 1) % 8]!;
        g.set([0, 0, 0, p[0], 0, p[1], q[0], 0, q[1]], j * 9);
      }
      gapGeo.attributes.position!.needsUpdate = true;
      gapGeo.computeBoundingSphere();
    }
    // odcinek wysokości – co klatkę (trójkąty mogą się pojawić później niż zmiana h, np. po etapie „glowna”)
    if (hBar.current) {
      hBar.current.scale.set(1, 1, Math.max(0.01, hh * INSET));
      hBar.current.position.set(0, 0, (hh * INSET) / 2 + (hh * (1 - INSET)) / 3);
    }
    const ang = pyramidAngle(a, hh) * t;
    for (const g of hinges.current) if (g) g.rotation.x = ang;
    if (gap.current) gap.current.visible = showSides && hh < r - 1e-3 && cur.t > 0.97;
  });

  return (
    <>
      <Part id="podstawy" anchor={[-r * 0.55, 0.05, -r * 0.55]}>
        <Sheet geo={base} color={C_BASE} glow={G_BASE} />
      </Part>
      <Part id="polowa-boku" anchor={[0.35, 0.05, r * 0.5]}>
        {/* przerywany odcinek od środka kwadratu do środka przedniego boku */}
        {Array.from({ length: 5 }, (_, i) => (
          <mesh key={i} position={[0, 0.02, (r * (i + 0.5)) / 5]} raycast={noRaycast}>
            <boxGeometry args={[0.2, 0.02, (r / 5) * 0.55]} />
            <PartMaterial color={C_H} baseGlow={0.3} />
          </mesh>
        ))}
      </Part>
      <Part id="szczelina" anchor={[0, 0.05, 0]}>
        <mesh ref={gap} geometry={gapGeo} position={[0, 0.005, 0]} visible={false} raycast={noRaycast}>
          <PartMaterial color={C_BAD} baseGlow={0.5} side={DoubleSide} opacity={0.85} polygonOffset polygonOffsetFactor={-1} polygonOffsetUnits={-1} />
        </mesh>
      </Part>
      {showSides &&
        [0, 1, 2, 3].map((i) => (
          <group key={i} rotation={[0, (Math.PI / 2) * i, 0]}>
            <group
              ref={(g) => {
                hinges.current[i] = g;
              }}
              position={[0, LIFT, r]}
            >
              <Part id="sciany-boczne" anchor={i === 0 ? [0, 0.05, h * 0.62] : undefined}>
                <Sheet geo={tri} color={C_SIDE} glow={G_SIDE} />
              </Part>
              {i === 0 && (
                <Part id="wysokosc" anchor={[0.3, 0.05, h * 0.35]}>
                  <mesh ref={hBar} raycast={noRaycast}>
                    {/* gruby na obie strony trójkąta – widać go także, gdy trójkąt leży odwrócony na podstawie */}
                    <boxGeometry args={[0.22, 0.26, 1]} />
                    <PartMaterial color={C_H} baseGlow={0.35} />
                  </mesh>
                </Part>
              )}
              {tabs && flat && (
                <Part id="zakladki">
                  <Tab geo={tabGeo} />
                </Part>
              )}
              {dims && flat && i === 0 && (
                <Dim position={[0.75 + Math.min(1.2, h * 0.12), 0.1, h * 0.5]} color={C_H}>
                  h = {pl(h)} cm
                </Dim>
              )}
            </group>
          </group>
        ))}
      {dims && flat && (
        <>
          <Dim position={[r * 0.5, 0.1, r - 0.55]}>{pl(a)} cm</Dim>
          <Dim position={[-1.05, 0.1, r * 0.5]} color={C_H}>
            {pl(r)} cm
          </Dim>
        </>
      )}
    </>
  );
}

/* ───────────────────────── graniastosłup prosty trójkątny ───────────────────────── */

function Prism({ a, L, anim, flat, showSides, tabs, dims }: { a: number; L: number; anim: Anim; flat: boolean; showSides: boolean; tabs: boolean; dims: boolean }) {
  const ha = (a * SQ3) / 2; // wysokość trójkąta równobocznego
  const left = useRef<Group>(null);
  const right = useRef<Group>(null);
  const front = useRef<Group>(null);
  const back = useRef<Group>(null);
  const geo = useMemo(() => {
    const z = L / 2;
    return {
      mid: polygon([[-a / 2, -z], [a / 2, -z], [a / 2, z], [-a / 2, z]]),
      left: polygon([[-a, -z], [0, -z], [0, z], [-a, z]]),
      right: polygon([[0, -z], [a, -z], [a, z], [0, z]]),
      front: polygon([[-a / 2, 0], [a / 2, 0], [0, ha]]),
      back: polygon([[-a / 2, 0], [a / 2, 0], [0, -ha]]),
      tabRight: tabGeometry([a, -z], [a, z], [0, 0]),
      tabF1: tabGeometry([a / 2, 0], [0, ha], [-a / 2, 0]),
      tabF2: tabGeometry([-a / 2, 0], [0, ha], [a / 2, 0]),
      tabB1: tabGeometry([a / 2, 0], [0, -ha], [-a / 2, 0]),
      tabB2: tabGeometry([-a / 2, 0], [0, -ha], [a / 2, 0]),
    };
  }, [a, L, ha]);

  useFrame(() => {
    const t = anim.current.t;
    const e1 = smooth(clamp(t / 0.6, 0, 1)); // najpierw pasek
    const e2 = smooth(clamp((t - 0.5) / 0.5, 0, 1)); // potem podstawy
    const ext = (2 * Math.PI) / 3; // kąt zewnętrzny trójkąta równobocznego
    if (left.current) left.current.rotation.z = -ext * e1;
    if (right.current) right.current.rotation.z = ext * e1;
    if (front.current) front.current.rotation.x = (-Math.PI / 2) * e2;
    if (back.current) back.current.rotation.x = (Math.PI / 2) * e2;
  });

  return (
    <>
      <Part id="sciany-boczne" anchor={[0, 0.05, L * 0.2]}>
        <Sheet geo={geo.mid} color={C_SIDE} glow={G_SIDE} />
      </Part>
      <group ref={left} position={[-a / 2, 0, 0]}>
        <Part id="sciany-boczne">
          <Sheet geo={geo.left} color={C_SIDE} glow={G_SIDE} />
        </Part>
      </group>
      <group ref={right} position={[a / 2, 0, 0]}>
        <Part id="sciany-boczne">
          <Sheet geo={geo.right} color={C_SIDE} glow={G_SIDE} />
        </Part>
        {tabs && flat && (
          <Part id="zakladki" anchor={[a + TAB / 2, 0.05, 0]}>
            <Tab geo={geo.tabRight} />
          </Part>
        )}
      </group>
      {showSides && (
        <>
          <group ref={front} position={[0, 0, L / 2]}>
            <Part id="podstawy" anchor={[0, 0.05, ha * 0.4]}>
              <Sheet geo={geo.front} color={C_BASE} glow={G_BASE} />
            </Part>
            {tabs && flat && (
              <Part id="zakladki">
                <Tab geo={geo.tabF1} />
                <Tab geo={geo.tabF2} />
              </Part>
            )}
          </group>
          <group ref={back} position={[0, 0, -L / 2]}>
            <Part id="podstawy">
              <Sheet geo={geo.back} color={C_BASE} glow={G_BASE} />
            </Part>
            {tabs && flat && (
              <Part id="zakladki">
                <Tab geo={geo.tabB1} />
                <Tab geo={geo.tabB2} />
              </Part>
            )}
          </group>
        </>
      )}
      {dims && flat && (
        <>
          <Dim position={[-a, 0.1, -L / 2 + 0.8]}>{pl(a)} cm</Dim>
          <Dim position={[0, 0.1, -L / 2 + 0.8]}>{pl(a)} cm</Dim>
          <Dim position={[a, 0.1, -L / 2 + 0.8]}>{pl(a)} cm</Dim>
          <Dim position={[-1.5 * a - 1.25, 0.1, 0]}>{pl(L)} cm</Dim>
        </>
      )}
    </>
  );
}

/* ───────────────────────── model ───────────────────────── */

function Model() {
  const scene = useScene();
  const prism = useSceneValue<unknown>("bryla", "ostroslup") === "graniastoslup";
  const a = clamp(num(useSceneValue<unknown>("a", prism ? 5 : 6), prism ? 5 : 6), 2, 8);
  const h = clamp(num(useSceneValue<unknown>("h", 7), 7), 1, H_MAX);
  const L = clamp(num(useSceneValue<unknown>("wysokosc", 8), 8), 2, 12);
  const open = clamp(num(useSceneValue<unknown>("zloz", 0), 0) / 100, 0, 1);
  const showSides = useSceneValue<unknown>("etap", "siatka") !== "glowna";
  const tabs = bool(useSceneValue<unknown>("zakladki", false), false);
  const dims = bool(useSceneValue<unknown>("wymiary", true), true);
  const panel = bool(useSceneValue<unknown>("tabelka", true), true);
  const compact = useThree((st) => st.size.width < 400);
  const fit = useFitScale(6.4, 10.2);

  const anim = useRef({ t: open, h });
  const root = useRef<Group>(null);
  const [flat, setFlat] = useState(open < 0.04);
  const [closed, setClosed] = useState(open > 0.97);

  // skala: płaska siatka mieści się w kadrze przy największym h, złożona bryła jest większa
  const r = a / 2;
  const kFlat = prism ? 5.4 / Math.max(3 * a, L + a * SQ3) : 5.6 / (a + 2 * H_MAX);
  const kFold = prism ? 3.4 / Math.max(a, L) : 3.3 / Math.max(a, Math.sqrt(H_MAX * H_MAX - r * r));

  useFrame((_, dt) => {
    const s = anim.current;
    const inst = scene.motion === 0;
    s.t = inst || Math.abs(s.t - open) < 1e-4 ? open : damp(s.t, open, dt, 4);
    s.h = inst || Math.abs(s.h - h) < 1e-4 ? h : damp(s.h, h, dt, 6);
    const isFlat = s.t < 0.04;
    if (isFlat !== flat) setFlat(isFlat);
    const isClosed = s.t > 0.97;
    if (isClosed !== closed) setClosed(isClosed);
    const k = kFlat + (kFold - kFlat) * smooth(s.t);
    root.current?.scale.setScalar(k);
  });

  const verdict = (() => {
    if (prism) return null;
    if (h > r + 1e-6) return { color: KOLOR.lime, text: `${pl(h)} cm > ${pl(r)} cm – czubki się spotkają` };
    if (h > r - 1e-6) return { color: KOLOR.sun, text: `${pl(h)} cm = ${pl(r)} cm – płaska koperta` };
    return { color: C_BAD, text: `${pl(h)} cm < ${pl(r)} cm – trójkąty za krótkie` };
  })();

  return (
    <group scale={fit}>
      <group ref={root} position={[0, 0, -0.35]}>
        {prism ? (
          <Prism key={`g${a}x${L}`} a={a} L={L} anim={anim} flat={flat} showSides={showSides} tabs={tabs} dims={dims} />
        ) : (
          <Pyramid key={`o${a}`} a={a} h={h} anim={anim} flat={flat} showSides={showSides} tabs={tabs} dims={dims} />
        )}
      </group>

      {panel && (
        <Label position={[0, -0.1, compact ? 3.15 : 3.25]} size={13}>
          <div
            style={{
              fontFamily: BODY,
              fontWeight: 600,
              fontSize: compact ? 11.5 : 13,
              lineHeight: compact ? 1.3 : 1.4,
              textAlign: "left",
              padding: compact ? "4px 8px 5px" : "6px 11px 7px",
              borderRadius: 11,
              background: "rgba(10,8,30,0.82)",
              border: "1px solid rgba(255,255,255,0.16)",
              textShadow: "none",
              whiteSpace: "normal",
              width: compact ? 214 : 236,
            }}
          >
            {prism ? (
              <>
                <div>
                  pasek: <b style={{ color: "#b3a1ff" }}>3 · {pl(a)} cm = {pl(3 * a)} cm</b> na {pl(L)} cm
                </div>
                {showSides && (
                  <div>
                    podstawy: <b style={{ color: C_BASE }}>2 trójkąty równoboczne</b>, bok {pl(a)} cm
                  </div>
                )}
                {closed && showSides && <div style={{ color: KOLOR.lime, fontWeight: 700 }}>3 + 2 = 5 ścian – bryła zamknięta</div>}
              </>
            ) : (
              <>
                <div>
                  bok: <b style={{ color: C_BASE }}>{pl(a)} cm</b>, połowa boku: <b style={{ color: C_H }}>{pl(r)} cm</b>
                </div>
                {showSides && (
                  <>
                    <div>
                      wysokość trójkąta: <b style={{ color: C_H }}>h = {pl(h)} cm</b>
                    </div>
                    {verdict && <div style={{ color: verdict.color, fontWeight: 700 }}>{verdict.text}</div>}
                  </>
                )}
              </>
            )}
          </div>
        </Label>
      )}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0.3]} raycast={noRaycast}>
        <circleGeometry args={[4.4, 64]} />
        <meshBasicMaterial color="#1b1646" transparent opacity={0.55} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function SiatkaSkladana() {
  return (
    <SceneCanvas camera={[2.0, 7.3, 7.0]} target={[0, 0.5, 0.8]} fov={40} minDistance={3.5} maxDistance={22} autoRotate={0.14} swing={0.2} focusDistance={7.5} maxPolarAngle={1.45}>
      <Model />
    </SceneCanvas>
  );
}
