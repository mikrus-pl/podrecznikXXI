/**
 * Objętość jako liczba kostek jednostkowych (3D). Trzy tryby (`tryb`):
 *
 *  warstwy – przezroczyste pudełko a × b × c wypełniane kostkami 1 cm³: jeden rządek (a kostek), cała warstwa
 *            (a · b kostek), kolejne warstwy aż do c. Objętość = kostki w warstwie · liczba warstw = a · b · c.
 *  litr    – sześcian o krawędzi 1 dm = 10 cm: rządek 10 kostek, warstwa 100, dziesięć warstw 1000 cm³. Potem zamiast
 *            kostek wlewamy wodę z litrowego kartonu (10 × 5 × 20 cm): 1 dm³ = 1000 cm³ = 1 l, 1 cm³ = 1 ml.
 *  schodki – bryła złożona z lekcji: płyta 10 × 4 × 3 i stopień 5 × 4 × 3. Dwie metody (`metoda`): podział na dwa
 *            prostopadłościany (120 + 60) albo dopełnienie do bloku 10 × 4 × 6 i odjęcie wnęki (240 − 60).
 *            `stopien` zmienia szerokość górnego stopnia (np. 4: bryła w kształcie litery L, 120 + 48 = 240 − 72 = 168).
 *
 * Elementy (id → YAML `parts`): kostki, warstwa, pudelko (tryb warstwy); kostki, szescian, karton, woda (tryb litr);
 * plyta, stopien, wneka (tryb schodki).
 * Stan (`controls` / `state` / `params`):
 *   tryb     – "warstwy" | "litr" | "schodki" (domyślnie warstwy)
 *   a, b, c  – wymiary pudełka w cm (tryb warstwy; domyślnie 5, 3, 4; najwyżej 10 × 8 × 8)
 *   warstwy  – liczba ułożonych warstw (0…c; w trybie litr 0…10)
 *   czesc    – "rzad": przy warstwy = 0 pokazuje jeden rządek kostek (krok przewodnika)
 *   woda     – tryb litr: ile mililitrów wlano z kartonu (0–1000); gdy > 0, kostki ustępują wodzie
 *   metoda   – tryb schodki: "podzial" | "dopelnienie"
 *   rozsun   – tryb schodki: 0–100, odsunięcie stopnia (albo wyciętej wnęki) od reszty bryły
 *   stopien  – tryb schodki: szerokość górnego stopnia w cm (1–9, domyślnie 5); wnęka ma szerokość 10 − stopien
 *
 * Kostka jednostkowa jest żółta – jak jedność w klockach dziesiątkowych z klasy IV.
 */
import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BoxGeometry, Color, EdgesGeometry, Object3D, type Group, type InstancedMesh, type Mesh } from "three";
import { Part, PartMaterial, SceneCanvas, damp, smooth, useFitScale, useScene, useSceneValue } from "../kit";
import { KOLOR, Label, bounceOut, gridTexture, noRaycast } from "./wspolne";

const BODY = "var(--font-body, 'Inter', system-ui, sans-serif)";
const C_CUBE = "#ffcc33";
const C_CUBE2 = "#f5a623";
const C_STEP = "#38e8ff";
const C_WATER = "#4fa8ff";

const num = (v: unknown, d: number) => {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : d;
};
const int = (v: unknown, d: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(num(v, d))));

/* ───────────────────────── pole kostek (instancje) ───────────────────────── */

interface CubeFieldProps {
  /** środki kostek w jednostkach kostki: x, y, z, x, y, z, … */
  cells: Float32Array;
  /** ile pierwszych kostek widać */
  shown: number;
  /** zmiana klucza = nowy układ (kostki stają od razu, bez spadania) */
  resetKey: string;
  /** kolor kostki o numerze i */
  colorOf(i: number): string;
  opacity?: number;
}

/** Kostki rysowane jednym wywołaniem; nowo dołożone spadają na miejsce. W spoczynku nic nie przelicza. */
function CubeField({ cells, shown, resetKey, colorOf, opacity = 1 }: CubeFieldProps) {
  const scene = useScene();
  const mesh = useRef<InstancedMesh>(null);
  const n = cells.length / 3;
  const tex = useMemo(() => gridTexture(), []);
  const tools = useMemo(() => ({ o: new Object3D(), c: new Color() }), []);
  const st = useRef({ born: new Float32Array(0), shown: -1, key: "", now: 0, busy: true });

  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    for (let i = 0; i < n; i++) m.setColorAt(i, tools.c.set(colorOf(i)));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    st.current.busy = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, resetKey]);

  useFrame((_, dt) => {
    const m = mesh.current;
    if (!m) return;
    const s = st.current;
    s.now += Math.min(dt, 0.05);
    if (s.born.length !== n) {
      s.born = new Float32Array(n);
      s.key = "";
    }
    const B = s.born;
    if (s.key !== resetKey) {
      for (let i = 0; i < n; i++) B[i] = i < shown ? -100 : -1;
      s.key = resetKey;
      s.shown = shown;
      s.busy = true;
    } else if (s.shown !== shown) {
      if (shown > s.shown) {
        const batch = shown - s.shown;
        const stag = Math.min(0.035, 0.7 / batch);
        for (let i = s.shown; i < shown; i++) B[i] = scene.motion ? s.now + (i - s.shown) * stag : -100;
      } else for (let i = shown; i < s.shown; i++) B[i] = -1;
      s.shown = shown;
      s.busy = true;
    }
    if (!s.busy) return;
    let anim = false;
    const { o } = tools;
    for (let i = 0; i < n; i++) {
      const b = B[i]!;
      if (b === -1) o.scale.setScalar(0);
      else {
        const q = (s.now - b) / 0.45;
        if (q < 1) anim = true;
        const e = q >= 1 ? 1 : q <= 0 ? 0 : bounceOut(q);
        o.position.set(cells[i * 3]!, cells[i * 3 + 1]! + (1 - e) * 1.8, cells[i * 3 + 2]!);
        o.scale.setScalar(q <= 0 ? 0 : 0.94);
      }
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
    s.busy = anim;
  });

  return (
    <instancedMesh key={n} ref={mesh} args={[undefined, undefined, Math.max(1, n)]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <PartMaterial color="#ffffff" glow={C_CUBE} map={tex} baseGlow={0.08} roughness={0.4} opacity={opacity} />
    </instancedMesh>
  );
}

/** Kostki prostopadłościanu nx × ny × nz ułożone w kolejności: rządek (x), warstwa (z), kolejne warstwy (y). */
function boxCells(nx: number, ny: number, nz: number, x0 = 0, y0 = 0, z0 = 0) {
  const out = new Float32Array(nx * ny * nz * 3);
  let k = 0;
  for (let y = 0; y < ny; y++)
    for (let z = 0; z < nz; z++)
      for (let x = 0; x < nx; x++) {
        out[k++] = x0 + x + 0.5;
        out[k++] = y0 + y + 0.5;
        out[k++] = z0 + (nz - 1 - z) + 0.5; // pierwszy rządek od strony patrzącego
      }
  return out;
}

function BoxEdges({ w, h, d, color = "#e9e6ff", opacity = 0.55 }: { w: number; h: number; d: number; color?: string; opacity?: number }) {
  const geo = useMemo(() => new EdgesGeometry(new BoxGeometry(w, h, d)), [w, h, d]);
  return (
    <lineSegments geometry={geo} position={[w / 2, h / 2, d / 2]} raycast={noRaycast}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </lineSegments>
  );
}

/** Na wąskim płótnie (telefon) tabelka jest drobniejsza, żeby nie zasłaniała modelu. */
const useCompact = () => useThree((s) => s.size.width < 400);

/** Tabelka rachunku. Rysuje ją <Html> poza drzewem R3F, więc `compact` trzeba podać z zewnątrz (useCompact w modelu). */
function Panel({ children, compact }: { children: ReactNode; compact: boolean }) {
  return (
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
      }}
    >
      {children}
    </div>
  );
}
const Total = ({ children }: { children: ReactNode }) => (
  <div style={{ borderTop: "1px solid rgba(255,255,255,0.22)", marginTop: 4, paddingTop: 3, color: KOLOR.lime, fontWeight: 700, fontSize: "1.1em" }}>{children}</div>
);
const dimStyle = { fontFamily: BODY, fontWeight: 600 } as const;

/* ───────────────────────── tryb: warstwy ───────────────────────── */

function Warstwy() {
  const scene = useScene();
  const compact = useCompact();
  const a = int(useSceneValue<unknown>("a", 5), 5, 1, 10);
  const b = int(useSceneValue<unknown>("b", 3), 3, 1, 8);
  const c = int(useSceneValue<unknown>("c", 4), 4, 1, 8);
  const layers = int(useSceneValue<unknown>("warstwy", 0), 0, 0, c);
  const part = useSceneValue<unknown>("czesc", "");
  const row = layers === 0 && part === "rzad";
  const shown = row ? a : layers * a * b;
  const cells = useMemo(() => boxCells(a, c, b), [a, b, c]);
  const fit = useFitScale(5.6, 9.6);
  const root = useRef<Group>(null);
  const slab = useRef<Mesh>(null);
  const zoom = useRef(0);

  useFrame((_, dt) => {
    const target = Math.min(0.62, Math.max(0.28, 3.3 / Math.max(a, b * 1.2, c * 1.35)));
    zoom.current = zoom.current === 0 || scene.motion === 0 ? target : damp(zoom.current, target, dt, 6);
    const g = root.current;
    if (g) {
      g.scale.setScalar(zoom.current);
      g.position.set((-a / 2) * zoom.current, 0, (-b / 2) * zoom.current);
    }
    if (slab.current) {
      const y = Math.max(0, layers - 1) + 0.5;
      slab.current.position.y = scene.motion === 0 ? y : damp(slab.current.position.y, y, dt, 9);
    }
  });

  const top = layers > 0 ? layers - 1 : 0;
  return (
    <group scale={fit}>
      <group ref={root}>
        <Part id="kostki" anchor={[0.5, 1.25, b - 0.5]}>
          <CubeField cells={cells} shown={shown} resetKey={`${a}x${b}x${c}`} colorOf={(i) => (Math.floor(i / (a * b)) % 2 === 0 ? C_CUBE : C_CUBE2)} />
        </Part>
        <Part id="warstwa" shell anchor={[a / 2, top + 1.05, b / 2]}>
          <mesh ref={slab} position={[a / 2, 0.5, b / 2]} visible={layers > 0 || row}>
            <boxGeometry args={[a + 0.12, 1.04, row ? 1.12 : b + 0.12]} />
            <PartMaterial color={C_STEP} opacity={0.1} baseGlow={0.25} depthWrite={false} />
          </mesh>
        </Part>
        <Part id="pudelko" shell anchor={[a, c, 0]}>
          <mesh position={[a / 2, c / 2, b / 2]}>
            <boxGeometry args={[a, c, b]} />
            <PartMaterial color="#cfd3ff" opacity={0.05} baseGlow={0.05} depthWrite={false} />
          </mesh>
          <BoxEdges w={a} h={c} d={b} />
        </Part>
        <Label position={[a / 2, -0.1, b + 0.55]} size={13} style={dimStyle}>
          {a} cm
        </Label>
        <Label position={[a + 0.6, -0.1, b / 2]} size={13} style={dimStyle}>
          {b} cm
        </Label>
        <Label position={[a + 0.95, c / 2, b + 0.1]} size={13} style={dimStyle}>
          {c} cm
        </Label>
        <Label position={[a / 2, -0.2, b + 5.3]} size={13}>
          <Panel compact={compact}>
            {row ? (
              <div>
                jeden rządek: <b style={{ color: C_CUBE }}>{a}</b> {a === 1 ? "kostka" : a < 5 ? "kostki" : "kostek"}
              </div>
            ) : (
              <>
                <div>
                  w warstwie: <b style={{ color: C_CUBE }}>{a} · {b} = {a * b}</b>
                </div>
                <div>
                  warstwy: <b style={{ color: C_STEP }}>{layers}</b> z {c}
                </div>
              </>
            )}
            <Total>
              {row
                ? `${a} cm³`
                : layers === c
                  ? `V = ${a} · ${b} · ${c} = ${a * b * c} cm³`
                  : `ułożone: ${a * b} · ${layers} = ${a * b * layers} cm³`}
            </Total>
          </Panel>
        </Label>
      </group>
    </group>
  );
}

/* ───────────────────────── tryb: litr ───────────────────────── */

function Litr() {
  const scene = useScene();
  const compact = useCompact();
  const layers = int(useSceneValue<unknown>("warstwy", 0), 0, 0, 10);
  const part = useSceneValue<unknown>("czesc", "");
  const row = layers === 0 && part === "rzad";
  const ml = Math.min(1000, Math.max(0, num(useSceneValue<unknown>("woda", 0), 0)));
  const pouring = ml > 0;
  const showCarton = pouring || layers === 10;
  const shown = pouring ? 0 : row ? 10 : layers * 100;
  const cells = useMemo(() => boxCells(10, 10, 10), []);
  const fit = useFitScale(5.4, 10.6);
  const U = 0.19;
  const water = useRef<Mesh>(null);
  const rest = useRef<Mesh>(null);
  const level = useRef(ml / 1000);
  const tagIn = useRef<HTMLSpanElement>(null);
  const tagLeft = useRef<HTMLSpanElement>(null);

  useFrame((_, dt) => {
    const target = ml / 1000;
    level.current = scene.motion === 0 || Math.abs(level.current - target) < 5e-4 ? target : damp(level.current, target, dt, 2.6);
    const f = level.current;
    const w = water.current;
    if (w) {
      const h = Math.max(0.001, f * 10);
      w.visible = f > 0.002;
      w.scale.set(9.9, h, 9.9);
      w.position.set(5, h / 2, 5);
    }
    const r = rest.current;
    if (r) {
      const h = Math.max(0.001, (1 - f) * 20);
      r.visible = 1 - f > 0.002;
      r.scale.set(4.9, h, 9.9);
      r.position.set(0, h / 2, 0);
    }
    const inMl = Math.round(f * 1000);
    if (tagIn.current && tagIn.current.textContent !== `${inMl} ml`) tagIn.current.textContent = `${inMl} ml`;
    if (tagLeft.current && tagLeft.current.textContent !== `${1000 - inMl} ml`) tagLeft.current.textContent = `${1000 - inMl} ml`;
  });

  const shownMl = Math.round(ml);
  return (
    <group scale={fit}>
      <group scale={U} position={[-8.75 * U, 0, -5 * U]}>
        <Part id="kostki" anchor={[0.5, 1.3, 9.5]}>
          <CubeField cells={cells} shown={shown} resetKey="litr" colorOf={(i) => (Math.floor(i / 100) % 2 === 0 ? C_CUBE : C_CUBE2)} />
        </Part>
        <Part id="szescian" shell anchor={[0, 10, 10]}>
          <mesh position={[5, 5, 5]}>
            <boxGeometry args={[10, 10, 10]} />
            <PartMaterial color="#cfd3ff" opacity={0.05} baseGlow={0.05} depthWrite={false} />
          </mesh>
          <BoxEdges w={10} h={10} d={10} />
        </Part>
        <Part id="woda" anchor={[5, 5, 10]}>
          <mesh ref={water} visible={false}>
            <boxGeometry args={[1, 1, 1]} />
            <PartMaterial color={C_WATER} opacity={0.62} baseGlow={0.1} roughness={0.15} depthWrite={false} />
          </mesh>
        </Part>
        {/* litrowy karton 10 × 5 × 20 cm – ta sama objętość co sześcian; woda „przechodzi” z kartonu do sześcianu */}
        <group position={[15, 0, 5]} visible={showCarton}>
          <Part id="karton" anchor={[0, 20.6, 0]}>
            <mesh position={[0, 10, 0]}>
              <boxGeometry args={[5, 20, 10]} />
              <PartMaterial color="#e9e6ff" opacity={0.07} baseGlow={0.05} depthWrite={false} />
            </mesh>
            <group position={[-2.5, 0, -5]}>
              <BoxEdges w={5} h={20} d={10} />
            </group>
            <mesh ref={rest}>
              <boxGeometry args={[1, 1, 1]} />
              <PartMaterial color={C_WATER} opacity={0.62} baseGlow={0.1} roughness={0.15} depthWrite={false} />
            </mesh>
            <mesh position={[1.1, 20.4, 0]}>
              <cylinderGeometry args={[0.9, 0.9, 0.8, 20]} />
              <PartMaterial color="#e9e6ff" baseGlow={0.1} />
            </mesh>
          </Part>
        </group>
        <Label position={[5, -0.4, 11]} size={13} style={dimStyle}>
          10 × 10 × 10 cm
        </Label>
        {showCarton && (
          <>
            <Label position={[15, -0.4, 11]} size={12} style={dimStyle}>
              10 × 5 × 20 cm
            </Label>
            <Label position={[15, 21.3, 5]} size={12.5} style={dimStyle}>
              karton: <span ref={tagLeft}>{1000 - shownMl} ml</span>
            </Label>
          </>
        )}
        {pouring && (
          <Label position={[5, 11.6, 5]} size={12.5} style={dimStyle}>
            <span ref={tagIn}>{shownMl} ml</span>
          </Label>
        )}
        <Label position={[8.75, -0.6, 25]} size={13}>
          <Panel compact={compact}>
            {pouring ? (
              <>
                <div>
                  w sześcianie: <b style={{ color: C_WATER }}>{shownMl} ml</b> = {shownMl} cm³
                </div>
                <Total>{shownMl >= 1000 ? "1 l = 1 dm³ = 1000 cm³" : "1 ml = 1 cm³"}</Total>
              </>
            ) : row ? (
              <>
                <div>
                  jeden rządek: <b style={{ color: C_CUBE }}>10</b> kostek
                </div>
                <Total>10 cm³</Total>
              </>
            ) : (
              <>
                <div>
                  w warstwie: <b style={{ color: C_CUBE }}>10 · 10 = 100</b>
                </div>
                <div>
                  warstwy: <b style={{ color: C_STEP }}>{layers}</b> z 10
                </div>
                <Total>{layers === 10 ? "1 dm³ = 10 · 10 · 10 = 1000 cm³" : `ułożone: 100 · ${layers} = ${100 * layers} cm³`}</Total>
              </>
            )}
          </Panel>
        </Label>
      </group>
    </group>
  );
}

/* ───────────────────────── tryb: schodki (bryła złożona) ───────────────────────── */

function Schodki() {
  const scene = useScene();
  const compact = useCompact();
  const fill = useSceneValue<unknown>("metoda", "podzial") === "dopelnienie";
  const apart = Math.min(1, Math.max(0, num(useSceneValue<unknown>("rozsun", 0), 0) / 100));
  const sw = int(useSceneValue<unknown>("stopien", 5), 5, 1, 9); // szerokość górnego stopnia
  const nw = 10 - sw; // szerokość wnęki
  const plate = useMemo(() => boxCells(10, 3, 4), []);
  const step = useMemo(() => boxCells(sw, 3, 4, 0, 3, 0), [sw]);
  const notch = useMemo(() => boxCells(nw, 3, 4, sw, 3, 0), [sw, nw]);
  const fit = useFitScale(6.2, 10.4);
  const U = 0.34;
  const gStep = useRef<Group>(null);
  const gNotch = useRef<Group>(null);
  const cur = useRef(apart);

  useFrame((_, dt) => {
    cur.current = scene.motion === 0 ? apart : damp(cur.current, apart, dt, 6);
    const k = smooth(cur.current);
    gStep.current?.position.set(0, fill ? 0 : 2.2 * k, 0);
    gNotch.current?.position.set(fill ? 2.4 * k : 0, fill ? 1.6 * k : 0, 0);
  });

  const sel = scene.active ?? scene.focus;
  const dimRow = (id: string) => ({ opacity: sel && sel !== id ? 0.32 : 1, transition: "opacity 0.3s" }) as const;
  return (
    <group scale={fit}>
      <group scale={U} position={[-5 * U, 0, -2 * U]}>
        <Part id="plyta" anchor={[8.5, 3.2, 3.5]}>
          <CubeField cells={plate} shown={120} resetKey="plyta" colorOf={() => C_CUBE} />
        </Part>
        <group ref={gStep}>
          <Part id="stopien" anchor={[sw / 2, 6.25, 3.5]}>
            <CubeField cells={step} shown={sw * 12} resetKey={`${fill ? "stopien-d" : "stopien-p"}${sw === 5 ? "" : sw}`} colorOf={() => (fill ? C_CUBE : C_STEP)} />
          </Part>
          {/* szerokość stopnia podpisujemy tylko przy zmienionym stopniu (domyślne schodki z kl. V – bez zmian) */}
          {sw !== 5 && !fill && (
            <Label position={[sw / 2, 6.55, 4.6]} size={13} style={dimStyle}>
              {sw} cm
            </Label>
          )}
        </group>
        <group ref={gNotch} visible={fill}>
          <Part id="wneka" anchor={[sw + nw / 2, 6.25, 3.5]}>
            <CubeField cells={notch} shown={fill ? nw * 12 : 0} resetKey={sw === 5 ? "wneka" : `wneka${sw}`} colorOf={() => "#ff8fb4"} opacity={0.3} />
          </Part>
          {sw !== 5 && fill && (
            <Label position={[sw + nw / 2, 6.55, 4.6]} size={13} style={dimStyle}>
              {nw} cm
            </Label>
          )}
        </group>
        <Label position={[5, -0.4, 4.9]} size={13} style={dimStyle}>
          10 cm
        </Label>
        <Label position={[11.5, -0.4, 1.2]} size={13} style={dimStyle}>
          4 cm
        </Label>
        <Label position={[-0.9, 3, 4.2]} size={13} style={dimStyle}>
          6 cm
        </Label>
        <Label position={[10.9, 1.5, 4.6]} size={13} style={dimStyle}>
          3 cm
        </Label>
        <Label position={[5, -0.6, 13]} size={13}>
          <Panel compact={compact}>
            {fill ? (
              <>
                <div style={dimRow("plyta")}>
                  pełny blok: <b style={{ color: C_CUBE }}>10 · 4 · 6 = 240</b>
                </div>
                <div style={dimRow("wneka")}>
                  wnęka: <b style={{ color: "#ff8fb4" }}>− {nw} · 4 · 3 = {nw * 12}</b>
                </div>
                <Total>V = 240 − {nw * 12} = {240 - nw * 12} cm³</Total>
              </>
            ) : (
              <>
                <div style={dimRow("plyta")}>
                  płyta: <b style={{ color: C_CUBE }}>10 · 4 · 3 = 120</b>
                </div>
                <div style={dimRow("stopien")}>
                  stopień: <b style={{ color: C_STEP }}>{sw} · 4 · 3 = {sw * 12}</b>
                </div>
                <Total>V = 120 + {sw * 12} = {120 + sw * 12} cm³</Total>
              </>
            )}
          </Panel>
        </Label>
      </group>
    </group>
  );
}

function Model() {
  const tryb = String(useSceneValue<unknown>("tryb", "warstwy"));
  return (
    <>
      {tryb === "litr" ? <Litr /> : tryb === "schodki" ? <Schodki /> : <Warstwy />}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0.3]} raycast={noRaycast}>
        <circleGeometry args={[5, 64]} />
        <meshBasicMaterial color="#1b1646" transparent opacity={0.55} depthWrite={false} />
      </mesh>
    </>
  );
}

export default function KostkiObjetosci() {
  return (
    <SceneCanvas camera={[4.6, 5.0, 8.2]} target={[0.1, 1.0, 0.7]} fov={40} minDistance={3.5} maxDistance={22} autoRotate={0.14} swing={0.24} focusDistance={6.5} maxPolarAngle={1.45}>
      <Model />
    </SceneCanvas>
  );
}
