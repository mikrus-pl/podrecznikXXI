/**
 * Silnik prądu stałego: ramka z prądem między biegunami N–S i rola komutatora (scena 3D).
 * zespół: F3
 *
 * Pole B biegnie poziomo od N (z lewej) do S (z prawej). Ramka obraca się wokół osi skierowanej do patrzącego.
 * Na każdy z dwóch długich boków działa siła elektrodynamiczna F = B·I·l – zawsze pionowa (w górę albo w dół),
 * bo bok jest stale prostopadły do B. Zmienia się tylko ramię tej pary sił: największe, gdy ramka leży poziomo,
 * zerowe, gdy stoi pionowo. Z komutatorem prąd w ramce odwraca się przy przejściu przez pion, więc bok, który jest
 * akurat z lewej, zawsze jest pchany w górę. Bez komutatora (dwa pełne pierścienie) prąd nie zmienia kierunku
 * i po minięciu pionu siły zawracają ramkę: waha się wokół pionu i staje.
 *
 * Elementy (id → YAML `parts`): stojan, wirnik, komutator, szczotki, zrodlo, pole-b, sily.
 * Wartości z `controls`/`state`:
 *   komutator – true: przecięty pierścień (komutator), false: dwa pełne pierścienie (domyślnie true)
 *   graj      – ruch włączony / zatrzymany (domyślnie false)
 *   prad      – natężenie prądu w amperach, 0–5 (domyślnie 5)
 *   kat       – położenie startowe ramki w stopniach: 0 = pozioma, 90 = pionowa (domyślnie 0); zmiana ustawia ramkę
 *   wektory   – strzałki B, I, F (domyślnie true)
 *
 * Model: zwroty sił z F = I·l × B (to samo daje reguła lewej dłoni); B = 0,4 T i l = 0,2 m jak w przykładzie
 * z lekcji, więc przy 5 A siła na bok wynosi 0,4 N. Ruch: ε = K·(I/5 A)·s·cos θ − c·ω, gdzie θ to kąt obrotu od poziomu
 * (zgodnie z ruchem wskazówek zegara), s = ±1 to zwrot prądu w boku A. Tłumienie (tarcie w łożyskach) jest umowne –
 * dzięki niemu ramka bez komutatora po kilku wahnięciach staje. W przerwie komutatora (ok. ±3° od pionu) prąd nie płynie.
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type { Group } from "three";
import { Arrow, Part, PartMaterial, SceneCanvas, useScene, useSceneValue, type Vec3 } from "../kit";
import { EM, Glyph } from "./em";
import { C, GlowFloor, LiveReadout, Settled, bool, fmt, noRaycast, num } from "./lab";

const R = 1.0; // połowa szerokości ramki
const ZB = -0.9; // tył ramki
const ZF = 0.9; // przód ramki
const WIRE = 0.045;
const B_T = 0.4;
const L_M = 0.2;
const I_MAX = 5;
const K = 8; // przyspieszenie kątowe przy 5 A i poziomej ramce, rad/s²
const DAMP = 1.2; // 1/s
const GAP = 0.05; // |cos θ|, poniżej którego szczotki trafiają w przerwę komutatora
const F_COLOR = C.orange;
const A_COLOR = "#e9ecff";
const HALF = Math.PI / 2;

function Drut({ from, to, color = EM.copper, r = WIRE }: { from: Vec3; to: Vec3; color?: string; r?: number }) {
  const { pos, len, rot } = useMemo(() => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const dz = to[2] - from[2];
    const l = Math.hypot(dx, dy, dz);
    // walec stoi wzdłuż Y: obracamy go na oś X albo Z (druty biegną tylko wzdłuż osi)
    const rotation: Vec3 = Math.abs(dx) > 0.5 * l ? [0, 0, HALF] : Math.abs(dz) > 0.5 * l ? [HALF, 0, 0] : [0, 0, 0];
    return { pos: [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2] as Vec3, len: l, rot: rotation };
  }, [from, to]);
  return (
    <mesh position={pos} rotation={rot}>
      <cylinderGeometry args={[r, r, len + r, 16]} />
      <PartMaterial color={color} metalness={0.6} roughness={0.35} />
    </mesh>
  );
}

function Model() {
  const scene = useScene();
  const kom = bool(useSceneValue<unknown>("komutator", true));
  const graj = bool(useSceneValue<unknown>("graj", false));
  const prad = Math.min(I_MAX, Math.max(0, num(useSceneValue<unknown>("prad", 5), 5)));
  const kat = num(useSceneValue<unknown>("kat", 0), 0);
  const wektory = bool(useSceneValue<unknown>("wektory", true));

  const frame = useRef<Group>(null);
  const fA = useRef<Group>(null);
  const fB = useRef<Group>(null);
  const iA = useRef<Group>(null);
  const iB = useRef<Group>(null);
  const sim = useRef({ th: 0, om: 0, key: "", s: 1, moment: 0 });

  const key = `${kat}|${kom}|${scene.step}`;

  useFrame((_, delta) => {
    const st = sim.current;
    if (st.key !== key) {
      st.key = key;
      st.th = (kat * Math.PI) / 180;
      st.om = 0;
    }
    const zwrot = (th: number) => {
      const c = Math.cos(th);
      if (!kom) return 1;
      if (Math.abs(c) < GAP) return 0;
      return c > 0 ? 1 : -1;
    };
    if (graj) {
      if (scene.motion === 0) {
        // ograniczenie ruchu: od razu stan końcowy (bez komutatora ramka staje w pionie)
        if (!kom) st.th = HALF;
        st.om = 0;
      } else {
        let left = Math.min(delta, 0.05);
        while (left > 1e-6) {
          const h = Math.min(left, 1 / 240);
          const eps = K * (prad / I_MAX) * zwrot(st.th) * Math.cos(st.th) - DAMP * st.om;
          st.om += eps * h;
          st.th += st.om * h;
          left -= h;
        }
      }
    }
    const s = prad > 0 ? zwrot(st.th) : 0;
    st.s = s;
    st.moment = s === 0 ? 0 : Math.abs(Math.cos(st.th)) * (prad / I_MAX);
    if (frame.current) frame.current.rotation.z = -st.th;
    const ax = -R * Math.cos(st.th);
    const ay = R * Math.sin(st.th);
    const len = prad / I_MAX;
    const show = wektory && s !== 0 && len > 0.02;
    if (fA.current) {
      fA.current.visible = show;
      fA.current.position.set(ax, ay, 0);
      fA.current.scale.set(1, s * Math.max(0.2, len), 1);
    }
    if (fB.current) {
      fB.current.visible = show;
      fB.current.position.set(-ax, -ay, 0);
      fB.current.scale.set(1, -s * Math.max(0.2, len), 1);
    }
    if (iA.current) {
      iA.current.visible = show;
      iA.current.scale.set(1, 1, s || 1);
    }
    if (iB.current) {
      iB.current.visible = show;
      iB.current.scale.set(1, 1, -s || 1);
    }
  });

  const zL = kom ? 1.32 : 1.2; // szczotka lewa
  const zR = kom ? 1.32 : 1.48; // szczotka prawa

  return (
    <>
      {/* stojan: bieguny magnesu */}
      <Part id="stojan" anchor={[-2.15, 1.05, 0]}>
        <RoundedBox args={[0.9, 1.7, 2.2]} radius={0.08} position={[-2.15, 0, 0]}>
          <PartMaterial color={EM.B} roughness={0.45} metalness={0.25} />
        </RoundedBox>
        <RoundedBox args={[0.9, 1.7, 2.2]} radius={0.08} position={[2.15, 0, 0]}>
          <PartMaterial color="#8a8ea8" roughness={0.45} metalness={0.25} />
        </RoundedBox>
        <Glyph text="N" color="#ffffff" size={0.55} position={[-2.15, 0, 1.2]} onTop />
        <Glyph text="S" color="#ffffff" size={0.55} position={[2.15, 0, 1.2]} onTop />
      </Part>

      {/* pole B: od N do S */}
      {wektory && (
        <Part id="pole-b" anchor={[0, 0.62, -1.25]}>
          {(
            [
              [0.55, -1.25],
              [-0.55, -1.25],
              [0.55, 0],
              [-0.55, 0],
            ] as const
          ).map(([y, z], i) => (
            <Arrow key={i} from={[-1.6, y, z]} to={[1.6, y, z]} color={EM.B} width={0.018} head={0.16} opacity={0.75} />
          ))}
          <Glyph text="B" color={EM.B} size={0.36} position={[0.3, 0.82, -1.25]} />
        </Part>
      )}

      {/* oś */}
      <mesh position={[0, 0, 0.3]} rotation={[HALF, 0, 0]} raycast={noRaycast}>
        <cylinderGeometry args={[0.05, 0.05, 3.2, 16]} />
        <meshStandardMaterial color="#3a3a55" roughness={0.6} />
      </mesh>

      {/* wirnik: ramka + to, co obraca się razem z nią */}
      <group ref={frame}>
        <Part id="wirnik" anchor={[-R, 0.25, 0]}>
          <Drut from={[-R, 0, ZB]} to={[-R, 0, ZF]} />
          <Drut from={[R, 0, ZB]} to={[R, 0, ZF]} />
          <Drut from={[-R, 0, ZB]} to={[R, 0, ZB]} />
          <Drut from={[-R, 0, ZF]} to={[-0.14, 0, ZF]} />
          <Drut from={[R, 0, ZF]} to={[0.14, 0, ZF]} />
          <Drut from={[-0.14, 0, ZF]} to={[-0.14, 0, zL]} />
          <Drut from={[0.14, 0, ZF]} to={[0.14, 0, zR]} />
          {/* bok A – jaśniejsza opaska, żeby dało się go śledzić */}
          <mesh position={[-R, 0, 0]} rotation={[HALF, 0, 0]}>
            <cylinderGeometry args={[WIRE * 1.7, WIRE * 1.7, 0.5, 20]} />
            <PartMaterial color={A_COLOR} roughness={0.5} />
          </mesh>
          <Glyph text="A" color={A_COLOR} size={0.3} position={[-R - 0.02, -0.26, 0]} />
        </Part>
        <group ref={iA} position={[-R, 0.17, 0]}>
          <Arrow from={[0, 0, -0.45]} to={[0, 0, 0.45]} color={EM.energy} width={0.022} head={0.18} />
          <Glyph text="I" color={EM.energy} size={0.28} position={[0, 0.2, 0]} />
        </group>
        <group ref={iB} position={[R, 0.17, 0]}>
          <Arrow from={[0, 0, -0.45]} to={[0, 0, 0.45]} color={EM.energy} width={0.022} head={0.18} />
          <Glyph text="I" color={EM.energy} size={0.28} position={[0, 0.2, 0]} />
        </group>
        <Part id="komutator" anchor={[0, 0.3, 1.4]}>
          {kom ? (
            <>
              <mesh position={[0, 0, 1.32]} rotation={[HALF, 0, 0]}>
                <cylinderGeometry args={[0.22, 0.22, 0.3, 32, 1, false, (190 * Math.PI) / 180, (160 * Math.PI) / 180]} />
                <PartMaterial color={A_COLOR} metalness={0.5} roughness={0.35} side={2} />
              </mesh>
              <mesh position={[0, 0, 1.32]} rotation={[HALF, 0, 0]}>
                <cylinderGeometry args={[0.22, 0.22, 0.3, 32, 1, false, (10 * Math.PI) / 180, (160 * Math.PI) / 180]} />
                <PartMaterial color={EM.copper} metalness={0.6} roughness={0.35} side={2} />
              </mesh>
            </>
          ) : (
            <>
              <mesh position={[0, 0, 1.2]} rotation={[HALF, 0, 0]}>
                <cylinderGeometry args={[0.22, 0.22, 0.16, 32]} />
                <PartMaterial color={A_COLOR} metalness={0.5} roughness={0.35} />
              </mesh>
              <mesh position={[0, 0, 1.48]} rotation={[HALF, 0, 0]}>
                <cylinderGeometry args={[0.22, 0.22, 0.16, 32]} />
                <PartMaterial color={EM.copper} metalness={0.6} roughness={0.35} />
              </mesh>
            </>
          )}
          {/* izolacyjna tuleja w środku */}
          <mesh position={[0, 0, 1.34]} rotation={[HALF, 0, 0]}>
            <cylinderGeometry args={[0.17, 0.17, 0.5, 24]} />
            <PartMaterial color="#26253d" roughness={0.8} />
          </mesh>
        </Part>
      </group>

      {/* siły na oba boki (zawsze pionowe) */}
      <Part id="sily" anchor={[-R - 0.25, 0.7, 0]}>
        <group ref={fA}>
          <Arrow from={[0, 0.08, 0]} to={[0, 1.15, 0]} color={F_COLOR} width={0.035} head={0.24} />
          <Glyph text="F" color={F_COLOR} size={0.34} position={[0.24, 0.95, 0]} />
        </group>
        <group ref={fB}>
          <Arrow from={[0, 0.08, 0]} to={[0, 1.15, 0]} color={F_COLOR} width={0.035} head={0.24} />
          <Glyph text="F" color={F_COLOR} size={0.34} position={[0.24, 0.95, 0]} />
        </group>
      </Part>

      {/* szczotki: nieruchome styki z lewej i z prawej */}
      <Part id="szczotki" anchor={[-0.42, 0.22, zL]}>
        <RoundedBox args={[0.22, 0.16, 0.14]} radius={0.03} position={[-0.34, 0, zL]}>
          <PartMaterial color="#4a4b63" roughness={0.8} />
        </RoundedBox>
        <RoundedBox args={[0.22, 0.16, 0.14]} radius={0.03} position={[0.34, 0, zR]}>
          <PartMaterial color="#4a4b63" roughness={0.8} />
        </RoundedBox>
      </Part>

      {/* źródło: bateria i przewody do szczotek (lewa szczotka do „−”, prawa do „+”) */}
      <Part id="zrodlo" anchor={[0, -1.35, 1.75]}>
        <Drut from={[-0.5, 0, zL]} to={[-0.75, 0, zL]} r={0.03} color="#8088b0" />
        <Drut from={[-0.75, 0, zL]} to={[-0.75, -1.6, zL]} r={0.03} color="#8088b0" />
        <Drut from={[0.5, 0, zR]} to={[0.75, 0, zR]} r={0.03} color="#8088b0" />
        <Drut from={[0.75, 0, zR]} to={[0.75, -1.6, zR]} r={0.03} color="#8088b0" />
        <Drut from={[-0.75, -1.6, zL]} to={[-0.45, -1.6, zL]} r={0.03} color="#8088b0" />
        <Drut from={[0.75, -1.6, zR]} to={[0.45, -1.6, zR]} r={0.03} color="#8088b0" />
        <RoundedBox args={[0.9, 0.42, 0.6]} radius={0.06} position={[0, -1.6, 1.34]}>
          <PartMaterial color="#2b2c47" roughness={0.6} />
        </RoundedBox>
        <Glyph text="−" color={EM.minus} size={0.34} position={[-0.26, -1.6, 1.66]} />
        <Glyph text="+" color={EM.plus} size={0.34} position={[0.26, -1.6, 1.66]} />
      </Part>

      <LiveReadout
        position={[0, 2.05, 0]}
        label="moment pary sił"
        color={F_COLOR}
        get={() => `${Math.round(sim.current.moment * 100)}% największego`}
      />
      <LiveReadout
        position={[2.15, 1.35, 0.6]}
        label="siła na bok: F = B·I·l"
        color={F_COLOR}
        small
        get={() => (sim.current.s === 0 ? "0 N (prąd nie płynie)" : `${fmt(B_T * prad * L_M, 2)} N`)}
      />
    </>
  );
}

export default function SilnikDcIKomutator() {
  return (
    <SceneCanvas camera={[2.8, 2.4, 6.4]} target={[0, -0.1, 0.3]} fov={40} minDistance={3} maxDistance={16} focusDistance={4.2}>
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={4.2} y={-2.0} color="#5b6cff" />
    </SceneCanvas>
  );
}
