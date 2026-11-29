/**
 * Pole powierzchni prostopadłościanu – pudełko rozkładane na płaską siatkę (3D).
 *
 * Pudełko a × b × c rozcinamy wzdłuż krawędzi: wieczko odchyla się na tylnej ścianie, cztery ściany boczne
 * kładą się na stole wokół dna. Sześć ścian to trzy pary jednakowych prostokątów – każda para ma swój kolor
 * (ten sam w rachunku pod modelem): dół i góra a × b, przód i tył a × c, lewy i prawy bok b × c.
 * Rachunek 2·a·b + 2·a·c + 2·b·c zmienia się razem z suwakami wymiarów; bez wieczka pierwsza para liczy się raz.
 *
 * Elementy (id → YAML `parts`): podstawy, przod-tyl, boki, wymiary; w trybie sześcianu wszystkie ściany to: sciany.
 * Stan (`controls` / `state` / `params`):
 *   a, b, c    – długość, szerokość, wysokość (w jednostkach z `jednostka`; domyślnie 30, 20, 5)
 *   rozloz     – 0–100: 0 = złożone pudełko, 100 = płaska siatka (pierwsza połowa otwiera wieczko, potem kładą się ściany)
 *   wieczko    – true/false: pudełko z wieczkiem albo bez (akwarium, otwarta skrzynka – 5 ścian)
 *   jednostka  – napis jednostki długości (domyślnie "cm")
 *   szescian   – true: b = c = a, sześć jednakowych kwadratów w jednym kolorze, rachunek 6 · a · a
 *
 * Model sam dopasowuje powiększenie do rozmiaru siatki (proporcje a : b : c zawsze prawdziwe).
 */
import { useRef, useState, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { Group } from "three";
import { Part, PartMaterial, SceneCanvas, damp, smooth, useFitScale, useScene, useSceneValue } from "../kit";
import { KOLOR, Label, noRaycast } from "./wspolne";

const TH = 0.05; // grubość kartonu
const GAP = 0.035; // szczelina między ścianami (widać krawędzie cięcia)
const SIZE_FLAT = 4.9; // tyle jednostek sceny zajmuje rozłożona siatka
const SIZE_BOX = 4.3; // …a tyle złożone pudełko

const C_AB = "#38e8ff"; // dół i góra
const C_AC = "#8b6cff"; // przód i tył
const C_BC = "#ffcc33"; // lewy i prawy bok
const BODY = "var(--font-body, 'Inter', system-ui, sans-serif)";

const num = (v: unknown, d: number) => {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : d;
};
const bool = (v: unknown) => v === true || v === "true" || v === 1;
/** Liczba po polsku: przecinek dziesiętny, bez zbędnych zer, odstęp co trzy cyfry od 10 000. */
function pl(n: number) {
  const r = Math.round(n * 100) / 100;
  let s = Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/0+$/, "").replace(".", ",");
  if (Math.abs(r) >= 10000) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return s;
}

/** Ciemniejszy odcień do świecenia – wybrana ściana nie bieleje i liczby na niej zostają czytelne. */
const GLOW: Record<string, string> = { [C_AB]: "#0a6f88", [C_AC]: "#4630b4", [C_BC]: "#8a6500" };

function Face({ color, opacity = 1 }: { color: string; opacity?: number }) {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <PartMaterial color={color} glow={GLOW[color]} baseGlow={0.12} roughness={0.5} opacity={opacity} />
    </mesh>
  );
}

function AreaTag({ show, children }: { show: boolean; children: ReactNode }) {
  if (!show) return null;
  return (
    <Label position={[0, 0, 0]} size={13} style={{ fontFamily: BODY, fontWeight: 700 }}>
      {children}
    </Label>
  );
}

function Model() {
  const scene = useScene();
  const cube = bool(useSceneValue<unknown>("szescian", false));
  const a = Math.max(0.5, num(useSceneValue<unknown>("a", 30), 30));
  const bIn = useSceneValue<unknown>("b", 20);
  const cIn = useSceneValue<unknown>("c", 5);
  const b = cube ? a : Math.max(0.5, num(bIn, 20));
  const c = cube ? a : Math.max(0.5, num(cIn, 5));
  const open = Math.min(1, Math.max(0, num(useSceneValue<unknown>("rozloz", 0), 0) / 100));
  const lidOn = bool(useSceneValue<unknown>("wieczko", true));
  const unit = String(useSceneValue<unknown>("jednostka", "cm"));
  // na wąskim płótnie (telefon) model jest odrobinę mniejszy, a tabelka drobniejsza – mieszczą się obok siebie
  const compact = useThree((s) => s.size.width < 400);
  const fit = useFitScale(7.4, 11.4) * (compact ? 0.86 : 1);

  const idAB = cube ? "sciany" : "podstawy";
  const idAC = cube ? "sciany" : "przod-tyl";
  const idBC = cube ? "sciany" : "boki";
  const cAB = C_AB;
  const cAC = cube ? C_AB : C_AC;
  const cBC = cube ? C_AB : C_BC;

  const cur = useRef({ a, b, c, t: open });
  const [flat, setFlat] = useState(open > 0.9);
  const [closed, setClosed] = useState(open < 0.5);

  const root = useRef<Group>(null);
  const bottom = useRef<Group>(null);
  const hFront = useRef<Group>(null);
  const hBack = useRef<Group>(null);
  const hLeft = useRef<Group>(null);
  const hRight = useRef<Group>(null);
  const hLid = useRef<Group>(null);
  const fFront = useRef<Group>(null);
  const fBack = useRef<Group>(null);
  const fLeft = useRef<Group>(null);
  const fRight = useRef<Group>(null);
  const fLid = useRef<Group>(null);
  const lFront = useRef<Group>(null);
  const lBack = useRef<Group>(null);
  const lLeft = useRef<Group>(null);
  const lRight = useRef<Group>(null);
  const lLid = useRef<Group>(null);
  const dA = useRef<Group>(null);
  const dB = useRef<Group>(null);
  const dC = useRef<Group>(null);
  const barA = useRef<Group>(null);
  const barB = useRef<Group>(null);
  const barC = useRef<Group>(null);
  const readout = useRef<Group>(null);

  useFrame((_, dt) => {
    const s = cur.current;
    const inst = scene.motion === 0;
    const go = (x: number, to: number, l: number) => (inst || Math.abs(x - to) < 1e-4 ? to : damp(x, to, dt, l));
    s.a = go(s.a, a, 8);
    s.b = go(s.b, b, 8);
    s.c = go(s.c, c, 8);
    s.t = go(s.t, open, 5);
    const tl = smooth(s.t / 0.5); // wieczko
    const tw = smooth((s.t - 0.3) / 0.7); // ściany boczne
    if (tw > 0.88 !== flat) setFlat(tw > 0.88);
    if (tw < 0.12 !== closed) setClosed(tw < 0.12);

    // powiększenie: złożone pudełko większe, rozłożona siatka cała w kadrze
    const kFlat = SIZE_FLAT / Math.max(s.a + 2 * s.c, (2 * s.b + 2 * s.c) * 0.82);
    const kBox = Math.min(SIZE_BOX / Math.max(s.a, s.b * 1.15, s.c * 1.5), kFlat * 1.55);
    const k = kBox + (kFlat - kBox) * Math.max(tw, tl * 0.35);
    const A = s.a * k;
    const B = s.b * k;
    const C = s.c * k;
    const H = Math.PI / 2;

    root.current?.position.set(0, 0, (B / 2) * tw);
    bottom.current?.scale.set(A - GAP, TH, B - GAP);
    hFront.current?.position.set(0, 0, B / 2);
    hFront.current?.rotation.set(tw * H, 0, 0);
    hBack.current?.position.set(0, 0, -B / 2);
    hBack.current?.rotation.set(-tw * H, 0, 0);
    hLeft.current?.position.set(-A / 2, 0, 0);
    hLeft.current?.rotation.set(0, 0, tw * H);
    hRight.current?.position.set(A / 2, 0, 0);
    hRight.current?.rotation.set(0, 0, -tw * H);
    hLid.current?.position.set(0, C, 0);
    hLid.current?.rotation.set(-tl * H, 0, 0);
    for (const f of [fFront, fBack]) {
      f.current?.position.set(0, C / 2, 0);
      f.current?.scale.set(A - GAP, C - GAP, TH);
    }
    for (const f of [fLeft, fRight]) {
      f.current?.position.set(0, C / 2, 0);
      f.current?.scale.set(TH, C - GAP, B - GAP);
    }
    fLid.current?.position.set(0, 0, B / 2);
    fLid.current?.scale.set(A - GAP, TH, B - GAP);
    // kotwice podpisów pól (tuż nad kartonem, po zewnętrznej stronie ściany)
    lFront.current?.position.set(0, C / 2, 0.06);
    lBack.current?.position.set(0, C / 2, -0.06);
    lLeft.current?.position.set(-0.06, C / 2, 0);
    lRight.current?.position.set(0.06, C / 2, 0);
    lLid.current?.position.set(0, 0.06, B / 2);
    // wymiary: przy krawędziach pudełka, a po rozłożeniu – przy tych samych krawędziach dna
    const m = 0.3;
    dA.current?.position.set(0, 0, B / 2 + tw * C + m);
    dB.current?.position.set(A / 2 + tw * C + m + 0.12, 0, 0);
    dC.current?.position.set(A / 2 + 0.34, (C / 2) * (1 - tw), B / 2 + 0.12 + tw * (C / 2 - 0.12));
    barA.current?.position.set(0, 0.01, B / 2 + tw * C + 0.07);
    barA.current?.scale.set(A, 1, 1);
    barB.current?.position.set(A / 2 + tw * C + 0.07, 0.01, 0);
    barB.current?.scale.set(1, 1, B);
    barC.current?.position.set(A / 2 + 0.07, (C / 2) * (1 - tw) + 0.01, B / 2 + 0.07 * (1 - tw) + tw * (C / 2));
    barC.current?.rotation.set(tw * H, 0, 0);
    barC.current?.scale.set(1, C, 1);
    readout.current?.position.set(0, 0, B / 2 + tw * C + 1.5 + (1 - tw) * 0.5 + (compact ? 0.45 : 0));
  });

  const sel = scene.active ?? scene.focus;
  const nAB = lidOn ? 2 : 1;
  const pAB = a * b;
  const pAC = a * c;
  const pBC = b * c;
  const total = nAB * pAB + 2 * pAC + 2 * pBC;
  const u2 = `${unit}²`;
  const row = (id: string, color: string, n: number, x: number, y: number, p: number) => (
    <div style={{ opacity: sel && sel !== id && sel !== "wymiary" ? 0.32 : 1, transition: "opacity 0.3s", display: "flex", gap: 6, justifyContent: "space-between" }}>
      <span style={{ color, fontWeight: 700 }}>
        {n} · {pl(x)} · {pl(y)}
      </span>
      <span>= {pl(n * p)}</span>
    </div>
  );
  const dimStyle = { fontFamily: BODY, fontWeight: 600, color: KOLOR.text } as const;
  const dimOp = sel && sel !== "wymiary" ? 0.35 : 1;

  return (
    <group scale={fit}>
      <group ref={root}>
        <Part id={idAB} anchor={[0, 0.05, 0]}>
          <group ref={bottom}>
            <Face color={cAB} />
          </group>
          <group position={[0, 0.06, 0]}>
            <AreaTag show={flat}>{pl(pAB)}</AreaTag>
          </group>
        </Part>

        <group ref={hFront}>
          <Part id={idAC}>
            <group ref={fFront}>
              <Face color={cAC} />
            </group>
            <group ref={lFront}>
              <AreaTag show={flat}>{pl(pAC)}</AreaTag>
            </group>
          </Part>
        </group>

        <group ref={hBack}>
          <Part id={idAC} anchor={[0, 0.2, -0.1]}>
            <group ref={fBack}>
              <Face color={cAC} />
            </group>
            <group ref={lBack}>
              <AreaTag show={flat}>{pl(pAC)}</AreaTag>
            </group>
          </Part>
          <group ref={hLid}>
            <Part id={idAB}>
              <group ref={fLid}>
                <Face color={cAB} opacity={lidOn ? 1 : 0.07} />
              </group>
              <group ref={lLid}>
                <AreaTag show={flat && lidOn}>{pl(pAB)}</AreaTag>
              </group>
            </Part>
          </group>
        </group>

        <group ref={hLeft}>
          <Part id={idBC}>
            <group ref={fLeft}>
              <Face color={cBC} />
            </group>
            <group ref={lLeft}>
              <AreaTag show={flat}>{pl(pBC)}</AreaTag>
            </group>
          </Part>
        </group>

        <group ref={hRight}>
          <Part id={idBC} anchor={[0.1, 0.2, 0]}>
            <group ref={fRight}>
              <Face color={cBC} />
            </group>
            <group ref={lRight}>
              <AreaTag show={flat}>{pl(pBC)}</AreaTag>
            </group>
          </Part>
        </group>

        {/* trzy krawędzie wychodzące z jednego wierzchołka: a, b, c */}
        <Part id="wymiary" anchor={[0, 0.1, 0]}>
          <group ref={barA}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.028, 0.028, 1, 10]} />
              <PartMaterial color={KOLOR.text} baseGlow={0.35} />
            </mesh>
          </group>
          <group ref={barB}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.028, 0.028, 1, 10]} />
              <PartMaterial color={KOLOR.text} baseGlow={0.35} />
            </mesh>
          </group>
          <group ref={barC}>
            <mesh>
              <cylinderGeometry args={[0.028, 0.028, 1, 10]} />
              <PartMaterial color={KOLOR.text} baseGlow={0.35} />
            </mesh>
          </group>
        </Part>
        <group ref={dA}>
          <Label position={[0, 0, 0]} size={13} opacity={dimOp} style={dimStyle}>
            {pl(a)} {unit}
          </Label>
        </group>
        <group ref={dB}>
          <Label position={[0, 0, 0]} size={13} opacity={dimOp} style={dimStyle}>
            {pl(b)} {unit}
          </Label>
        </group>
        <group ref={dC}>
          <Label position={[0, 0, 0]} size={13} opacity={dimOp} style={dimStyle}>
            {pl(c)} {unit}
          </Label>
        </group>

        {/* rachunek: trzy pary ścian w swoich kolorach */}
        <group ref={readout}>
          <Label position={[0, 0, 0]} size={13}>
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
                minWidth: compact ? 128 : 150,
              }}
            >
              {cube ? (
                <div style={{ display: "flex", gap: 6, justifyContent: "space-between" }}>
                  <span style={{ color: C_AB, fontWeight: 700 }}>
                    {lidOn ? 6 : 5} · {pl(a)} · {pl(a)}
                  </span>
                  <span>
                    = {lidOn ? 6 : 5} · {pl(pAB)}
                  </span>
                </div>
              ) : (
                <>
                  {row("podstawy", C_AB, nAB, a, b, pAB)}
                  {row("przod-tyl", C_AC, 2, a, c, pAC)}
                  {row("boki", C_BC, 2, b, c, pBC)}
                </>
              )}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.22)", marginTop: 4, paddingTop: 3, color: KOLOR.lime, fontWeight: 700, fontSize: "1.1em" }}>
                {closed ? "pole powierzchni" : "pole siatki"}: {pl(total)} {u2}
              </div>
            </div>
          </Label>
        </group>
      </group>

      {/* stół */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0.4]} raycast={noRaycast}>
        <circleGeometry args={[5.4, 64]} />
        <meshBasicMaterial color="#1b1646" transparent opacity={0.55} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function PudelkoPowierzchnia() {
  return (
    <SceneCanvas camera={[2.9, 8.6, 8.7]} target={[0, 0.2, 1.3]} fov={40} minDistance={4} maxDistance={22} autoRotate={0.14} swing={0.22} focusDistance={8} maxPolarAngle={1.42}>
      <Model />
    </SceneCanvas>
  );
}
