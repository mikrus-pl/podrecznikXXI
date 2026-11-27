/**
 * Klocki scen o polach statycznych (`pole-ladunku`, `pole-magnesu`) — plik pomocniczy, nie scena.
 *   SegmentField — setki cienkich odcinków jednym wywołaniem (linie pola, opiłki żelaza),
 *   traceLine    — śledzenie linii pola na płaszczyźnie stołu,
 *   TableFloor   — stół z kratką o znanym boku (odległości liczymy w kratkach).
 */
import { useEffect, useMemo, useRef, useState, type ReactNode, type Ref } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Color, CylinderGeometry, Matrix4, Quaternion, Vector3, type InstancedMesh } from "three";
import { FONT, MONO, noRaycast, useCanvasTexture } from "./lab";

export interface SegmentWriter {
  /** odcinek `i` od punktu A do punktu B; jasność 0–1 (0 = niewidoczny), `thick` = mnożnik grubości */
  set(i: number, ax: number, ay: number, az: number, bx: number, by: number, bz: number, brightness?: number, thick?: number): void;
  hide(i: number): void;
}

const UP = new Vector3(0, 1, 0);

/**
 * Pole odcinków (instancedMesh z cienkich graniastosłupów). `update` jest wołane co klatkę;
 * gdy zwróci `false`, nic się nie zmieniło i bufory nie są wysyłane do karty graficznej.
 */
export function SegmentField({
  count,
  color,
  width = 0.014,
  sides = 5,
  update,
}: {
  count: number;
  color: string;
  /** promień odcinka */
  width?: number;
  sides?: number;
  update(w: SegmentWriter, dt: number): boolean | void;
}) {
  const ref = useRef<InstancedMesh>(null);
  const geo = useMemo(() => new CylinderGeometry(1, 1, 1, sides, 1, true).translate(0, 0.5, 0), [sides]);
  useEffect(() => () => geo.dispose(), [geo]);
  const tools = useMemo(
    () => ({
      base: new Color(color),
      c: new Color(),
      m: new Matrix4(),
      q: new Quaternion(),
      d: new Vector3(),
      p: new Vector3(),
      s: new Vector3(),
      zero: new Matrix4().makeScale(0, 0, 0),
    }),
    [color],
  );
  const writer = useMemo<SegmentWriter>(() => {
    const { base, c, m, q, d, p, s, zero } = tools;
    return {
      hide(i) {
        ref.current?.setMatrixAt(i, zero);
      },
      set(i, ax, ay, az, bx, by, bz, brightness = 1, thick = 1) {
        const mesh = ref.current;
        if (!mesh) return;
        d.set(bx - ax, by - ay, bz - az);
        const len = d.length();
        if (len < 1e-6 || brightness <= 0.002) {
          mesh.setMatrixAt(i, zero);
          return;
        }
        d.multiplyScalar(1 / len);
        q.setFromUnitVectors(UP, d);
        p.set(ax, ay, az);
        s.set(width * thick, len, width * thick);
        mesh.setMatrixAt(i, m.compose(p, q, s));
        mesh.setColorAt(i, c.copy(base).multiplyScalar(Math.min(1, brightness)));
      },
    };
  }, [tools, width]);

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    for (let i = 0; i < count; i++) {
      mesh.setMatrixAt(i, tools.zero);
      mesh.setColorAt(i, tools.base);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count, tools]);

  useFrame((_, dt) => {
    const mesh = ref.current;
    if (!mesh) return;
    if (update(writer, Math.min(dt, 0.05)) === false) return;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[geo, undefined, count]} frustumCulled={false} raycast={noRaycast}>
      <meshBasicMaterial color="#ffffff" toneMapped={false} />
    </instancedMesh>
  );
}

/** Pole na płaszczyźnie stołu: wpisuje składowe (x, z) do `out[0]`, `out[1]`. */
export type Field2 = (x: number, z: number, out: number[]) => void;

/** Wynik ostatniego wywołania `traceLine` (jeden wspólny obiekt — bez alokacji w pętli animacji). */
export const TRACE = { n: 0, end: 0 };

const f2 = [0, 0];

/**
 * Śledzi linię pola na płaszczyźnie (x, z) od punktu startu, krokiem `step` (metoda punktu środkowego),
 * zgodnie z polem (`dir` = 1) albo pod prąd (`dir` = −1). Punkty trafiają do `pts` od indeksu `offset`
 * jako x0, z0, x1, z1, … (najwyżej `max` punktów). `stop(x, z)` zwraca 0 = idź dalej albo kod końca.
 * Wynik w `TRACE`: n = liczba punktów, end = kod końca (0 = skończyły się kroki albo pole znikło).
 */
export function traceLine(
  field: Field2,
  x0: number,
  z0: number,
  dir: 1 | -1,
  pts: Float32Array,
  offset: number,
  max: number,
  step: number,
  stop: (x: number, z: number) => number,
): void {
  let x = x0;
  let z = z0;
  let n = 1;
  pts[offset] = x;
  pts[offset + 1] = z;
  TRACE.end = 0;
  while (n < max) {
    field(x, z, f2);
    let m = Math.hypot(f2[0]!, f2[1]!);
    if (m < 1e-9) break;
    const hx = x + ((dir * f2[0]!) / m) * step * 0.5;
    const hz = z + ((dir * f2[1]!) / m) * step * 0.5;
    field(hx, hz, f2);
    m = Math.hypot(f2[0]!, f2[1]!);
    if (m < 1e-9) break;
    x += ((dir * f2[0]!) / m) * step;
    z += ((dir * f2[1]!) / m) * step;
    pts[offset + n * 2] = x;
    pts[offset + n * 2 + 1] = z;
    n++;
    const code = stop(x, z);
    if (code) {
      TRACE.end = code;
      break;
    }
  }
  TRACE.n = n;
}

/**
 * Okrągły stół: miękko wygaszony na brzegu, z kratką o boku `cell` (jednostki sceny).
 * `north` = napis „północ” ze strzałką przy dalszym brzegu (−z).
 */
export function TableFloor({
  radius = 5,
  y = 0,
  cell = 1,
  color = "#5b8cff",
  north = false,
}: {
  radius?: number;
  y?: number;
  cell?: number;
  color?: string;
  north?: boolean;
}) {
  const tex = useCanvasTexture(
    1024,
    1024,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, `${color}3d`);
      g.addColorStop(0.6, `${color}1c`);
      g.addColorStop(1, `${color}00`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-atop";
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 2;
      const px = (cell * w) / (2 * radius);
      for (let k = -Math.ceil(radius / cell); k <= Math.ceil(radius / cell); k++) {
        const q = w / 2 + k * px;
        ctx.beginPath();
        ctx.moveTo(q, 0);
        ctx.lineTo(q, h);
        ctx.moveTo(0, q);
        ctx.lineTo(w, q);
        ctx.stroke();
      }
      if (north) {
        ctx.globalCompositeOperation = "source-over";
        const cy = h * 0.058;
        ctx.fillStyle = "rgba(242,241,248,0.62)";
        ctx.strokeStyle = "rgba(242,241,248,0.62)";
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(w / 2 - 92, cy + 22);
        ctx.lineTo(w / 2 - 92, cy - 22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w / 2 - 92, cy - 34);
        ctx.lineTo(w / 2 - 106, cy - 12);
        ctx.lineTo(w / 2 - 78, cy - 12);
        ctx.closePath();
        ctx.fill();
        ctx.font = `600 34px ${FONT}`;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("północ", w / 2 - 64, cy);
      }
    },
    [radius, cell, color, north],
  );
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, y, 0]} raycast={noRaycast}>
      <circleGeometry args={[radius, 72]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/** Wywołuje `step(dt)` co klatkę. Wstaw jako PIERWSZE dziecko modelu — wtedy symulacja liczy się przed rysowaniem pól. */
export function Driver({ step }: { step(dt: number): void }) {
  useFrame((_, dt) => step(Math.min(dt, 0.05)));
  return null;
}

/**
 * Mała etykieta HTML przypięta do środka grupy, w której stoi (np. liczby przy przeciąganym elemencie).
 * `ref` wskazuje ramkę — scena może ją przesuwać stylem `transform` (np. pod albo nad element).
 * Powstaje dwie klatki po zamontowaniu (to samo obejście co w `Readout` z lab.tsx).
 */
export function Tag({ children, color, ref }: { children: ReactNode; color: string; ref?: Ref<HTMLDivElement> }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => setOk(true));
    });
    return () => cancelAnimationFrame(id);
  }, []);
  if (!ok) return null;
  return (
    <Html center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div
        ref={ref}
        style={{
          pointerEvents: "none",
          userSelect: "none",
          whiteSpace: "nowrap",
          fontFamily: MONO,
          fontSize: 11,
          lineHeight: 1.25,
          textAlign: "center",
          color: "#f4f2ff",
          background: "rgba(9, 8, 26, 0.78)",
          border: `1px solid ${color}66`,
          borderRadius: 8,
          padding: "2px 7px 3px",
          transform: "translate(0px, 36px)",
        }}
      >
        {children}
      </div>
    </Html>
  );
}
