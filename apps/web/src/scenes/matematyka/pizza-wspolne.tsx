/**
 * Pizza z kawałków – wspólne elementy scen `pizza` i `podzial-pizzy` (plik pomocniczy, nie scena).
 * Wszystko z prostych brył: klin ciasta, sos, ser, rant i dodatki rozmieszczone „losowo”, ale powtarzalnie.
 */
import { useMemo } from "react";
import { ExtrudeGeometry, Shape, TorusGeometry } from "three";
import { PartMaterial, seeded } from "../kit";
import { noRaycast } from "./wspolne-2d";

export interface Topping {
  r: number;
  a: number;
  kind: 0 | 1 | 2; // salami, oliwka, bazylia
  rot: number;
}

/** Dodatki na całej pizzy (położenie we współrzędnych biegunowych: promień, kąt). */
export function makeToppings(seed: number, R: number, n = 26): Topping[] {
  const rnd = seeded(seed);
  const out: Topping[] = [];
  for (let i = 0; i < n; i++) {
    const kind = (i % 5 === 0 ? 1 : i % 3 === 0 ? 2 : 0) as Topping["kind"];
    out.push({ r: Math.sqrt(0.06 + rnd() * 0.94) * (R - 0.38), a: rnd() * Math.PI * 2, kind, rot: rnd() * Math.PI });
  }
  return out;
}

function wedge(R: number, a0: number, a1: number, depth: number, bevel = 0) {
  const s = new Shape();
  s.moveTo(0, 0);
  s.lineTo(R * Math.cos(a0), R * Math.sin(a0));
  s.absarc(0, 0, R, a0, a1, false);
  s.lineTo(0, 0);
  const g = new ExtrudeGeometry(s, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: Math.max(6, Math.ceil((48 * (a1 - a0)) / (Math.PI * 2))),
  });
  g.rotateX(-Math.PI / 2); // kąt a w płaszczyźnie kształtu → kierunek (cos a, 0, −sin a); grubość w górę
  return g;
}

/** Jeden kawałek pizzy (klin od kąta a0 do a1) we współrzędnych pizzy – środek pizzy w (0, 0, 0). */
export function PizzaSlice({ R, a0, a1, toppings, h = 0.12 }: { R: number; a0: number; a1: number; toppings: Topping[]; h?: number }) {
  const geo = useMemo(() => {
    const dough = wedge(R, a0, a1, h, 0.02);
    const sauce = wedge(R - 0.1, a0, a1, 0.02);
    sauce.translate(0, h + 0.012, 0);
    const cheese = wedge(R - 0.17, a0, a1, 0.025);
    cheese.translate(0, h + 0.022, 0);
    const len = a1 - a0;
    const crust = new TorusGeometry(R - 0.075, 0.085, 10, Math.max(6, Math.ceil((56 * len) / (Math.PI * 2))), len);
    crust.rotateZ(a0);
    crust.rotateX(-Math.PI / 2);
    crust.translate(0, h + 0.01, 0);
    return { dough, sauce, cheese, crust };
  }, [R, a0, a1, h]);

  // dodatki, które w całości mieszczą się w tym kawałku (nie leżą na linii cięcia)
  const mine = useMemo(
    () =>
      toppings.filter((t) => {
        const m = 0.16 / Math.max(t.r, 0.05);
        let a = t.a;
        while (a < a0) a += Math.PI * 2;
        while (a > a0 + Math.PI * 2) a -= Math.PI * 2;
        return a > a0 + m && a < a1 - m;
      }),
    [toppings, a0, a1],
  );

  const top = h + 0.05;
  return (
    <group>
      <mesh geometry={geo.dough}>
        <PartMaterial color="#e6ad62" roughness={0.75} clearcoat={0} baseGlow={0.04} />
      </mesh>
      <mesh geometry={geo.sauce} raycast={noRaycast}>
        <PartMaterial color="#d63c2b" roughness={0.5} baseGlow={0.04} />
      </mesh>
      <mesh geometry={geo.cheese}>
        <PartMaterial color="#ffcf5a" roughness={0.55} baseGlow={0.06} />
      </mesh>
      <mesh geometry={geo.crust}>
        <PartMaterial color="#d48a3a" roughness={0.7} clearcoat={0} baseGlow={0.04} />
      </mesh>
      {mine.map((t, i) => {
        const x = t.r * Math.cos(t.a);
        const z = -t.r * Math.sin(t.a);
        if (t.kind === 0)
          return (
            <mesh key={i} position={[x, top, z]} raycast={noRaycast}>
              <cylinderGeometry args={[0.14, 0.14, 0.03, 24]} />
              <PartMaterial color="#b8322a" roughness={0.45} baseGlow={0.05} />
            </mesh>
          );
        if (t.kind === 1)
          return (
            <mesh key={i} position={[x, top + 0.01, z]} rotation={[Math.PI / 2, 0, 0]} raycast={noRaycast}>
              <torusGeometry args={[0.05, 0.028, 8, 16]} />
              <PartMaterial color="#2a2a33" roughness={0.3} baseGlow={0.02} />
            </mesh>
          );
        return (
          <mesh key={i} position={[x, top, z]} rotation={[0, t.rot, 0]} scale={[0.13, 0.025, 0.07]} raycast={noRaycast}>
            <sphereGeometry args={[1, 16, 10]} />
            <PartMaterial color="#3fbf5a" roughness={0.5} baseGlow={0.08} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ───────────────────────── ułamki słownie ───────────────────────── */

const LICZ = ["zero", "jedna", "dwie", "trzy", "cztery", "pięć", "sześć", "siedem", "osiem", "dziewięć", "dziesięć", "jedenaście", "dwanaście"];
const RDZ = ["", "", "drug", "trzec", "czwart", "piąt", "szóst", "siódm", "ósm", "dziewiąt", "dziesiąt", "jedenast", "dwunast"];

/** „trzy czwarte”, „jedna druga”, „pięć ósmych” – dla liczników i mianowników do 12. */
export function ulamekSlownie(n: number, d: number): string {
  if (d === 1) return n === 1 ? "jedna całość" : `${LICZ[n] ?? n} całych`;
  const r = RDZ[d];
  if (!r || n > 12) return `${n}/${d}`;
  const soft = d === 3; // trzecia / trzecie / trzecich
  const end = n === 1 ? (soft ? "ia" : "a") : n >= 2 && n <= 4 ? (soft ? "ie" : "e") : soft ? "ich" : "ych";
  // „drug” + „ych” → „drugich” (miękka końcówka po g)
  return `${LICZ[n]} ${r}${d === 2 && end === "ych" ? "ich" : end}`;
}
