/**
 * Ława optyczna: prawo odbicia światła (SVG, bez three.js).
 *
 * Trzy tryby (`tryb`):
 * - "lustro" – płaskie lustro i jeden promień z latarki. Kąt padania `alfa` (0–85°) z suwaka albo przez
 *   przeciągnięcie latarki. `normalna` pokazuje normalną, kątomierz (zero na normalnej) i oba kąty α, β;
 *   `odLustra` pokazuje (na różowo) kąt między promieniem a powierzchnią lustra = 90° − α – to NIE jest kąt padania.
 * - "chropowata" – zbliżenie powierzchni: równoległa wiązka 7 promieni pada pod kątem `alfa` na powierzchnię
 *   z mikrościankami; `chropowatosc` (0 = gładkie lustro, 1 = kartka) pochyla mikrościanki (do ±40°).
 *   Każdy promień odbija się od swojej mikrościanki według prawa odbicia (liczone z lokalnej normalnej,
 *   z ewentualnymi kolejnymi odbiciami) i kończy na półokrągłym ekranie (ściana) – kropki pokazują, gdzie trafił.
 *   `normalna` rysuje lokalne normalne, `lupa` wyróżnia jeden promień i mierzy jego α i β od jego normalnej,
 *   `woda` wypełnia zagłębienia wodą: odbicie od gładkiej tafli (pomijamy światło, które wnika w wodę).
 * - "odblask" – dwa lustra pod kątem 90° (odblask rowerowy). `alfa` = kąt padania α₁ na pierwsze lustro;
 *   α₂ = 90° − α₁. Przy jednym odbiciu promień skręca o 180° − 2α (2α to kąt między promieniem padającym
 *   a odbitym); po dwóch: (180° − 2α₁) + (180° − 2α₂) = 180°. `odbicia` (1 | 2) – ile odbić narysować.
 *
 * Elementy (`parts`): "lustro", "latarka", "promien-padajacy", "promien-odbity", "normalna", "katomierz",
 * "kat-padania", "kat-odbicia", "kat-do-lustra" (tryb lustro); "powierzchnia", "wiazka", "promienie-odbite",
 * "normalne", "ekran", "lupa", "woda" (tryb chropowata); "lustro-1", "lustro-2", "promien-powrotny" (tryb odblask,
 * tu także "promien-padajacy" i "normalna").
 * Stan (`controls`/`state`/`params`): tryb, alfa, normalna, odLustra, chropowatosc, lupa, woda, odbicia.
 */
import { useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { F, clamp, rad, svgPoint, useElementSize, viewWidth } from "./svg-wspolne";
import {
  Arrowhead,
  Label,
  Mirror,
  RAY_CSS,
  Ray,
  add,
  angleDeg,
  arcPath,
  dot,
  len,
  mul,
  pts,
  reflect,
  sub,
  unit,
  vec,
  type V,
} from "./prawo-odbicia-wspolne";

const H = 440;
const UP = vec(0, -1);
const st = (a: number) => `${Math.round(a)}°`;

/* ───────────── tryb „lustro” ───────────── */

function TrybLustro({ W, alfa, normalna, odLustra, dragStart }: { W: number; alfa: number; normalna: boolean; odLustra: boolean; dragStart: (e: RPointerEvent) => void }) {
  const O = vec(W / 2, 338);
  const R = Math.min(222, W / 2 - 48);
  const a = rad(alfa);
  const toSrc = vec(-Math.sin(a), -Math.cos(a));
  const toOut = vec(Math.sin(a), -Math.cos(a));
  const S = add(O, mul(toSrc, R));
  const E = add(O, mul(toOut, R));
  const Lm = Math.min(W - 36, 600);
  const Rp = R * 0.74;
  const A = Math.round(alfa);
  const fs = 16;

  // podpisy kątów: przy samej normalnej rozsuwamy je na boki
  const half = Math.max(alfa / 2, 9);
  const la = add(O, mul(vec(-Math.sin(rad(half)), -Math.cos(rad(half))), 88));
  const lb = add(O, mul(vec(Math.sin(rad(half)), -Math.cos(rad(half))), 88));

  // kąt do lustra (pułapka): między promieniem padającym a powierzchnią po stronie latarki
  const trapHalf = rad(90 - (90 - alfa) / 2);
  const lt = add(O, mul(vec(-Math.sin(trapHalf), -Math.cos(trapHalf)), 98));

  const ticks: string[] = [];
  for (let k = -9; k <= 9; k++) {
    const t = rad(k * 10);
    const dir = vec(Math.sin(t), -Math.cos(t));
    const l = k % 3 === 0 ? 12 : 7;
    const p = add(O, mul(dir, Rp));
    const q = add(O, mul(dir, Rp - l));
    ticks.push(`M${p.x.toFixed(1)},${p.y.toFixed(1)} L${q.x.toFixed(1)},${q.y.toFixed(1)}`);
  }

  // przyrząd: latarka na końcu promienia padającego
  const lampAngle = (Math.atan2(-toSrc.y, -toSrc.x) * 180) / Math.PI;
  const lampP = add(O, mul(toSrc, R + 16));

  return (
    <>
      {normalna && (
        <SvgPart id="katomierz" anchor={[O.x + Rp * 0.71, O.y - Rp * 0.71]}>
          <path d={`M${O.x - Rp},${O.y} A${Rp},${Rp} 0 0 1 ${O.x + Rp},${O.y}`} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.28)" strokeWidth={1.5} />
          <path d={ticks.join(" ")} stroke="rgba(255,255,255,0.45)" strokeWidth={1.4} />
          {[-60, -30, 0, 30, 60].map((k) => {
            const p = add(O, mul(vec(Math.sin(rad(k)), -Math.cos(rad(k))), Rp + 13));
            return (
              <Label key={k} x={p.x + (k === 0 ? 14 : 0)} y={p.y} size={13} color={F.muted} weight={500}>
                {`${Math.abs(k)}°`}
              </Label>
            );
          })}
        </SvgPart>
      )}

      <SvgPart id="lustro" anchor={[O.x + Lm / 2 - 30, O.y + 26]}>
        <rect x={O.x - Lm / 2} y={O.y - 6} width={Lm} height={26} fill="transparent" />
        <Mirror a={vec(O.x - Lm / 2, O.y)} b={vec(O.x + Lm / 2, O.y)} back={vec(0, 1)} />
      </SvgPart>

      {normalna && (
        <SvgPart id="normalna" anchor={[O.x + 22, O.y - R * 0.6]}>
          <line x1={O.x} y1={O.y} x2={O.x} y2={O.y - R + 4} stroke={F.text} strokeWidth={2} strokeDasharray="8 6" opacity={0.75} />
          <line x1={O.x} y1={O.y} x2={O.x} y2={O.y - R + 4} stroke="transparent" strokeWidth={16} />
          <path d={`M${O.x},${O.y - 14} L${O.x + 14},${O.y - 14} L${O.x + 14},${O.y}`} fill="none" stroke={F.text} strokeWidth={1.5} opacity={0.75} />
          {alfa > 6 && (
            <g transform={`translate(${O.x - 10} ${O.y - R * 0.6}) rotate(-90)`}>
              <Label x={0} y={0} anchor="middle" size={14} color={F.muted} weight={500}>
                normalna
              </Label>
            </g>
          )}
        </SvgPart>
      )}

      {odLustra && (
        <SvgPart id="kat-do-lustra" anchor={[O.x - 64, O.y + 30]}>
          <path d={arcPath(O, 84, vec(-1, 0), toSrc)} fill="none" stroke={F.plus} strokeWidth={3} />
          <Label x={lt.x - 6} y={lt.y} anchor="end" color={F.plus} size={fs - 1}>
            {`${90 - A}° do lustra`}
          </Label>
        </SvgPart>
      )}

      <SvgPart id="promien-padajacy" anchor={[(S.x + O.x) / 2 - 22, (S.y + O.y) / 2 - 8]}>
        <line x1={S.x} y1={S.y} x2={O.x} y2={O.y} stroke="transparent" strokeWidth={18} />
        <Ray p={[S, O]} arrowAt={0.35} anim />
      </SvgPart>
      <SvgPart id="promien-odbity" anchor={[(E.x + O.x) / 2 + 22, (E.y + O.y) / 2 - 8]}>
        <line x1={O.x} y1={O.y} x2={E.x} y2={E.y} stroke="transparent" strokeWidth={18} />
        <Ray p={[O, E]} arrowAt={0.35} anim delay={0.45} />
      </SvgPart>

      {normalna && (
        <>
          <SvgPart id="kat-padania" anchor={[la.x - 70, la.y - 26]}>
            {alfa > 0.5 && <path d={arcPath(O, 58, UP, toSrc)} fill="none" stroke={F.accent} strokeWidth={3} />}
            <Label x={la.x} y={la.y} anchor="end" color={F.accent} size={fs}>
              {`α = ${A}°`}
            </Label>
          </SvgPart>
          <SvgPart id="kat-odbicia" anchor={[lb.x + 70, lb.y - 26]}>
            {alfa > 0.5 && <path d={arcPath(O, 58, UP, toOut)} fill="none" stroke={F.accent} strokeWidth={3} />}
            <Label x={lb.x} y={lb.y} anchor="start" color={F.accent} size={fs}>
              {`β = ${A}°`}
            </Label>
          </SvgPart>
        </>
      )}

      <SvgPart id="latarka" anchor={[lampP.x - 30, lampP.y + 22]}>
        <g transform={`translate(${lampP.x} ${lampP.y}) rotate(${lampAngle})`}>
          <rect x={-30} y={-10} width={36} height={20} rx={5} fill="#2a2840" stroke={F.metal} strokeWidth={2} />
          <rect x={4} y={-7} width={6} height={14} rx={2} fill={F.light} />
        </g>
        <circle
          cx={lampP.x}
          cy={lampP.y}
          r={26}
          fill="transparent"
          stroke={F.muted}
          strokeWidth={1.5}
          strokeDasharray="3 5"
          style={{ cursor: "grab", touchAction: "none" }}
          onPointerDown={dragStart}
        />
      </SvgPart>

      <Label x={O.x} y={O.y + 44} size={14} color={F.muted} weight={500}>
        punkt padania
      </Label>
      <circle cx={O.x} cy={O.y} r={4} fill={F.text} />

      {/* odczyt */}
      <g>
        {normalna ? (
          <>
            <Label x={16} y={26} anchor="start" color={F.accent}>{`kąt padania α = ${A}°`}</Label>
            <Label x={16} y={50} anchor="start" color={F.accent}>{`kąt odbicia β = ${A}°`}</Label>
            <Label x={16} y={74} anchor="start" color={F.muted} size={15} weight={500}>
              {A === 0 ? "promień wraca po własnym śladzie" : `między promieniami: ${A}° + ${A}° = ${2 * A}°`}
            </Label>
          </>
        ) : (
          <Label x={16} y={26} anchor="start" color={F.muted} size={15} weight={500}>
            Włącz normalną, żeby zmierzyć kąty
          </Label>
        )}
        {odLustra && (
          <Label x={16} y={normalna ? 98 : 50} anchor="start" color={F.plus} size={15}>
            {normalna ? `do lustra: 90° − ${A}° = ${90 - A}° ≠ α` : `kąt do lustra: ${90 - A}°. Czy to α?`}
          </Label>
        )}
      </g>
    </>
  );
}

/* ───────────── tryb „chropowata” ───────────── */

interface Traced {
  path: V[];
  hit0: V | null;
  n0: V | null;
  end: V | null;
}

function TrybChropowata({
  W,
  alfa,
  rough,
  normalna,
  lupa,
  woda,
}: {
  W: number;
  alfa: number;
  rough: number;
  normalna: boolean;
  lupa: boolean;
  woda: boolean;
}) {
  const O = vec(W / 2, 330);
  const Re = Math.min(W / 2 - 14, 250);
  const Ws = 2 * Re;
  const nF = Math.round(Ws / (W < 560 ? 17 : 20));
  const fw = Ws / nF;
  const amp = 0.42 * fw * rough;
  // wierzchołki mikrościanek (powtarzalne „losowanie”)
  const rnd = seeded(11);
  const vx: number[] = [];
  const vy: number[] = [];
  for (let i = 0; i <= nF; i++) {
    vx.push(O.x - Ws / 2 + i * fw);
    vy.push(O.y - amp * (rnd() * 2 - 1));
  }
  const topY = Math.min(...vy);
  const wodaOn = woda && rough > 0.02;
  const yw = topY - 4;

  const surfY = (x: number) => {
    const i = clamp(Math.floor((x - vx[0]!) / fw), 0, nF - 1);
    const t = (x - vx[i]!) / fw;
    return vy[i]! + (vy[i + 1]! - vy[i]!) * t;
  };
  const surfN = (x: number): V => {
    if (wodaOn) return UP;
    const i = clamp(Math.floor((x - vx[0]!) / fw), 0, nF - 1);
    const t = unit(vec(fw, vy[i + 1]! - vy[i]!));
    const n = vec(t.y, -t.x);
    return n.y < 0 ? n : mul(n, -1);
  };
  const below = (p: V) => p.y >= (wodaOn ? yw : surfY(p.x));
  const inside = (p: V) => len(sub(p, O)) <= Re && p.y <= O.y + 30;

  const a = rad(alfa);
  const d = vec(Math.sin(a), Math.cos(a));
  const K = 7;
  const sp = W < 560 ? 17 : 20;

  // punkt na ekranie, z którego wychodzi promień celujący w (x0, O.y)
  const onCircle = (q: V, dir: V) => {
    // |q + dir t − O| = Re, t > 0
    const m = sub(q, O);
    const b = dot(m, dir);
    const c = dot(m, m) - Re * Re;
    return add(q, mul(dir, -b + Math.sqrt(Math.max(0, b * b - c))));
  };

  const trace = (x0: number): Traced => {
    const start = onCircle(vec(x0, O.y), mul(d, -1));
    const path: V[] = [start];
    let p = start;
    let dir = d;
    let hit0: V | null = null;
    let n0: V | null = null;
    for (let bounce = 0; bounce < 4; bounce++) {
      let q = p;
      let hit: V | null = null;
      for (let s = 0; s < 900; s++) {
        const nq = add(q, mul(dir, 2));
        if (below(nq)) {
          // dokładniej: bisekcja między q a nq
          let lo = q;
          let hi = nq;
          for (let k = 0; k < 14; k++) {
            const mid = mul(add(lo, hi), 0.5);
            if (below(mid)) hi = mid;
            else lo = mid;
          }
          hit = lo;
          break;
        }
        if (!inside(nq)) {
          const end = onCircle(q, dir);
          path.push(end);
          return { path, hit0, n0, end: bounce > 0 ? end : null };
        }
        q = nq;
      }
      if (!hit) return { path, hit0, n0, end: null };
      const n = surfN(hit.x);
      path.push(hit);
      if (bounce === 0) {
        hit0 = hit;
        n0 = n;
      }
      dir = unit(reflect(dir, n));
      p = add(hit, mul(dir, 0.6));
      if (dir.y > -0.01 && bounce >= 3) break;
    }
    return { path, hit0, n0, end: null };
  };

  const rays = Array.from({ length: K }, (_, i) => trace(O.x + (i - (K - 1) / 2) * sp));
  const mid = Math.floor(K / 2);
  const spot = rays.map((r) => r.end).filter((e): e is V => !!e);
  // czy odbite promienie zostały równoległe? (porównujemy kierunki ostatnich odcinków)
  const dirs = rays.map((r) => (r.path.length >= 2 ? Math.atan2(r.path.at(-1)!.y - r.path.at(-2)!.y, r.path.at(-1)!.x - r.path.at(-2)!.x) : 0));
  const spread = Math.max(...dirs) - Math.min(...dirs);
  const zajaczek = spot.length === K && spread < rad(2);
  const spotC = spot.length ? mul(spot.reduce((s, e) => add(s, e), vec(0, 0)), 1 / spot.length) : null;

  const surfPts: V[] = vx.map((x, i) => vec(x, vy[i]!));
  const ground = `${pts(surfPts)} ${(O.x + Ws / 2).toFixed(1)},${O.y + 40} ${(O.x - Ws / 2).toFixed(1)},${O.y + 40}`;
  const water = wodaOn ? `${(O.x - Ws / 2).toFixed(1)},${yw.toFixed(1)} ${(O.x + Ws / 2).toFixed(1)},${yw.toFixed(1)} ${pts([...surfPts].reverse())}` : "";

  // pomiar jednego promienia (lupa)
  const M = rays[mid]!;
  let la = 0;
  let lb = 0;
  let mOut: V | null = null;
  if (M.hit0 && M.n0) {
    const idx = M.path.indexOf(M.hit0);
    const nxt = M.path[idx + 1];
    if (nxt) mOut = unit(sub(nxt, M.hit0));
    la = angleDeg(M.n0, mul(d, -1));
    lb = mOut ? angleDeg(M.n0, mOut) : 0;
  }

  const fs = 16;
  const tilt = Math.round((Math.atan(0.84 * rough) * 180) / Math.PI);
  const opis = wodaOn ? "woda wypełnia zagłębienia: gładka tafla" : rough < 0.02 ? "powierzchnia gładka (lustro)" : `mikrościanki pochylone nawet o ±${tilt}°`;

  return (
    <>
      <SvgPart id="ekran" anchor={[O.x + 40, O.y - Re - 12]}>
        <path d={`M${O.x - Re},${O.y} A${Re},${Re} 0 0 1 ${O.x + Re},${O.y}`} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth={2} strokeDasharray="4 6" />
        <Label x={O.x} y={O.y - Re - 12} size={13} color={F.dim} weight={500}>
          ekran
        </Label>
      </SvgPart>

      <SvgPart id="powierzchnia" anchor={[O.x - Ws / 2 + 24, O.y + 30]}>
        <polygon points={ground} fill="rgba(242,241,248,0.10)" stroke="none" />
        <polyline points={pts(surfPts)} fill="none" stroke={F.metal} strokeWidth={3} strokeLinejoin="round" />
      </SvgPart>
      {wodaOn && (
        <SvgPart id="woda" anchor={[O.x + Ws / 2 - 30, yw - 18]}>
          <polygon points={water} fill={F.minus} fillOpacity={0.35} />
          <line x1={O.x - Ws / 2} y1={yw} x2={O.x + Ws / 2} y2={yw} stroke={F.minus} strokeWidth={2.5} />
        </SvgPart>
      )}

      {normalna && (
        <SvgPart id="normalne" anchor={[(rays[1]?.hit0?.x ?? O.x) - 4, (rays[1]?.hit0?.y ?? O.y) - 64]}>
          {rays.map((r, i) =>
            r.hit0 && r.n0 ? (
              <line
                key={i}
                x1={r.hit0.x}
                y1={r.hit0.y}
                x2={r.hit0.x + r.n0.x * 44}
                y2={r.hit0.y + r.n0.y * 44}
                stroke={F.text}
                strokeWidth={1.8}
                strokeDasharray="5 4"
                opacity={0.8}
              />
            ) : null,
          )}
        </SvgPart>
      )}

      <SvgPart id="wiazka" anchor={[rays[0]!.path[0]!.x + 26, rays[0]!.path[0]!.y + 10]}>
        {rays.map((r, i) => (
          <Ray key={i} p={r.path.slice(0, 2)} width={2.5} arrowAt={0.4} opacity={lupa && i !== mid ? 0.35 : 1} anim />
        ))}
      </SvgPart>
      <SvgPart id="promienie-odbite" anchor={spotC ? [spotC.x, spotC.y + 30] : [O.x, O.y - Re + 30]}>
        {rays.map((r, i) => (
          <Ray key={i} p={r.path.slice(1)} width={2.5} arrowAt={0.45} opacity={lupa && i !== mid ? 0.35 : 1} anim delay={0.45} />
        ))}
        {spot.map((e, i) => (
          <circle key={i} cx={e.x} cy={e.y} r={5} fill={F.light} stroke={F.ink} strokeWidth={1.5} />
        ))}
        {zajaczek && spotC && (
          <Label x={spotC.x - 14} y={spotC.y + 4} anchor="end" color={F.light} size={15}>
            jasna plamka
          </Label>
        )}
      </SvgPart>

      {lupa && M.hit0 && M.n0 && mOut && (
        <SvgPart id="lupa" anchor={[M.hit0.x + 52, M.hit0.y + 30]}>
          <circle cx={M.hit0.x} cy={M.hit0.y} r={74} fill="none" stroke={F.accent} strokeWidth={1.5} strokeDasharray="3 5" opacity={0.6} />
          <line x1={M.hit0.x} y1={M.hit0.y} x2={M.hit0.x + M.n0.x * 70} y2={M.hit0.y + M.n0.y * 70} stroke={F.text} strokeWidth={2.2} strokeDasharray="6 5" />
          <path d={arcPath(M.hit0, 40, M.n0, mul(d, -1))} fill="none" stroke={F.accent} strokeWidth={3} />
          <path d={arcPath(M.hit0, 40, M.n0, mOut)} fill="none" stroke={F.accent} strokeWidth={3} />
        </SvgPart>
      )}

      {/* odczyt */}
      <Label x={16} y={26} anchor="start" color={F.muted} size={15} weight={500}>
        {opis}
      </Label>
      {lupa && M.hit0 ? (
        <Label x={16} y={50} anchor="start" color={F.accent} size={fs}>
          {`ten promień: α = ${Math.round(la)}°, β = ${Math.round(lb)}°`}
        </Label>
      ) : (
        <Label x={16} y={50} anchor="start" color={F.light} size={15} weight={500}>
          {zajaczek ? "odbite promienie dalej równoległe" : "odbite promienie biegną w różne strony"}
        </Label>
      )}
      {lupa && M.hit0 && (
        <Label x={16} y={73} anchor="start" color={F.muted} size={14} weight={500}>
          mierzone od normalnej tej mikrościanki
        </Label>
      )}
    </>
  );
}

/* ───────────── tryb „odblask” ───────────── */

function TrybOdblask({ W, alfa, normalna, odbicia }: { W: number; alfa: number; normalna: boolean; odbicia: number }) {
  const oy = 338;
  const Lm = Math.min(250, W - 100, oy - 120);
  const C = vec(W / 2 - Lm * 0.24, oy);
  const a = rad(clamp(alfa, 0, 85));
  const A1 = Math.round(clamp(alfa, 0, 85));
  const A2 = 90 - A1;
  const prosto = A1 < 1;
  const d = vec(-Math.sin(a), Math.cos(a)); // w stronę pierwszego lustra
  const p = prosto ? Lm * 0.55 : Lm * Math.min(0.72, 0.62 * Math.tan(a));
  const P1 = vec(C.x + p, oy);
  const d1 = vec(-Math.sin(a), -Math.cos(a));
  const P2 = prosto ? null : vec(C.x, oy - p / Math.tan(a));
  const d2 = mul(d, -1);
  const xMax = W - 16;
  // promienie biegną do górnego albo prawego brzegu, ale omijają odczyt w lewym górnym rogu
  const reach = (P: V, dir: V) => {
    const lim = (yTop: number) => Math.max(0, Math.min(dir.y < 0 ? (P.y - yTop) / -dir.y : 1e9, dir.x > 0 ? (xMax - P.x) / dir.x : 1e9));
    const t = lim(100);
    return P.x + dir.x * t > 245 ? lim(16) : t;
  };
  const S = add(P1, mul(d, -reach(P1, d2)));
  const n1 = UP;
  const n2 = vec(1, 0);
  const pokazDrugie = odbicia >= 2 && P2;
  const Eout = P2 ? add(P2, mul(d2, reach(P2, d2))) : S;
  const fs = 15;

  const lab = (c: V, n: V, dir: V, r: number) => {
    const b = unit(add(unit(n), unit(dir)));
    return add(c, mul(b, r));
  };

  return (
    <>
      <SvgPart id="lustro-1" anchor={[C.x + Lm - 20, oy + 28]}>
        <rect x={C.x} y={oy - 6} width={Lm} height={24} fill="transparent" />
        <Mirror a={C} b={vec(C.x + Lm, oy)} back={vec(0, 1)} />
      </SvgPart>
      <SvgPart id="lustro-2" anchor={[C.x - 28, oy - Lm + 20]}>
        <rect x={C.x - 18} y={oy - Lm} width={24} height={Lm} fill="transparent" />
        <Mirror a={vec(C.x, oy - Lm)} b={C} back={vec(-1, 0)} />
        <path d={`M${C.x + 16},${oy} L${C.x + 16},${oy - 16} L${C.x},${oy - 16}`} fill="none" stroke={F.muted} strokeWidth={1.5} />
        <Label x={C.x + 22} y={oy - 26} anchor="start" size={13} color={F.muted} weight={500}>
          90°
        </Label>
      </SvgPart>

      {normalna && (
        <SvgPart id="normalna" anchor={[P1.x + 16, P1.y - 82]}>
          <line x1={P1.x} y1={P1.y} x2={P1.x} y2={P1.y - 76} stroke={F.text} strokeWidth={1.8} strokeDasharray="6 5" opacity={0.75} />
          {P2 && odbicia >= 2 && <line x1={P2.x} y1={P2.y} x2={P2.x + 76} y2={P2.y} stroke={F.text} strokeWidth={1.8} strokeDasharray="6 5" opacity={0.75} />}
        </SvgPart>
      )}

      <SvgPart id="promien-padajacy" anchor={[(S.x + P1.x) / 2 + 20, (S.y + P1.y) / 2]}>
        <line x1={S.x} y1={S.y} x2={P1.x} y2={P1.y} stroke="transparent" strokeWidth={18} />
        <Ray p={prosto ? [S, P1] : [S, P1, P2!]} arrowAt={0.4} anim />
      </SvgPart>
      {pokazDrugie && (
        <SvgPart id="promien-powrotny" anchor={[(P2!.x + Eout.x) / 2 - 18, (P2!.y + Eout.y) / 2 - 16]}>
          <line x1={P2!.x} y1={P2!.y} x2={Eout.x} y2={Eout.y} stroke="transparent" strokeWidth={18} />
          <Ray p={[P2!, Eout]} arrowAt={0.6} anim delay={0.55} />
        </SvgPart>
      )}
      {prosto && odbicia >= 1 && <Arrowhead p={add(P1, mul(d2, 60))} d={d2} />}

      {normalna && !prosto && (
        <g>
          <path d={arcPath(P1, 36, n1, mul(d, -1))} fill="none" stroke={F.accent} strokeWidth={2.6} />
          <path d={arcPath(P1, 36, n1, d1)} fill="none" stroke={F.accent} strokeWidth={2.6} />
          {pokazDrugie && (
            <>
              <path d={arcPath(P2!, 36, n2, mul(d1, -1))} fill="none" stroke={F.accent} strokeWidth={2.6} />
              <path d={arcPath(P2!, 36, n2, d2)} fill="none" stroke={F.accent} strokeWidth={2.6} />
            </>
          )}
          {(() => {
            // podpisy kątów: proste rozsuwanie, żeby na wąskim ekranie nie nachodziły na siebie
            type L = { x: number; y: number; anchor: "start" | "end"; t: string };
            const q1 = lab(P1, n1, mul(d, -1), 56);
            const q2 = lab(P1, n1, d1, 56);
            const ls: L[] = [{ x: q1.x + 4, y: q1.y, anchor: "start", t: `α₁ ${A1}°` }];
            if (pokazDrugie) {
              const r1 = lab(P2!, n2, mul(d1, -1), 56);
              const r2 = lab(P2!, n2, d2, 56);
              ls.push({ x: r1.x + 2, y: r1.y + 10, anchor: "start", t: `α₂ ${A2}°` });
              ls.push({ x: r2.x + 2, y: r2.y - 10, anchor: "start", t: `β₂ ${A2}°` });
            }
            const b1: L =
              P1.x - C.x > 84
                ? { x: q2.x - 4, y: q2.y, anchor: "end", t: `β₁ ${A1}°` }
                : { x: q1.x + 4, y: q1.y - 22, anchor: "start", t: `β₁ ${A1}°` };
            const box = (l: L) => {
              const w = l.t.length * fs * 0.6;
              const x0 = l.anchor === "start" ? l.x : l.x - w;
              return { x0, x1: x0 + w, y0: l.y - fs * 0.6, y1: l.y + fs * 0.6 };
            };
            const hit = (a: L, b: L) => {
              const p = box(a);
              const q = box(b);
              return p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1;
            };
            for (let k = 0; k < 5 && ls.some((l) => hit(l, b1)); k++) b1.y -= 20;
            ls.push(b1);
            return ls.map((l) => (
              <Label key={l.t} x={l.x} y={l.y} anchor={l.anchor} size={fs} color={F.accent}>
                {l.t}
              </Label>
            ));
          })()}
        </g>
      )}

      {/* odczyt */}
      {prosto ? (
        <>
          <Label x={16} y={26} anchor="start" color={F.accent}>α₁ = 0°</Label>
          <Label x={16} y={50} anchor="start" color={F.muted} size={15} weight={500}>
            promień wraca po własnym śladzie
          </Label>
        </>
      ) : (
        <>
          <Label x={16} y={26} anchor="start" color={F.accent}>{`α₁ = β₁ = ${A1}°`}</Label>
          {pokazDrugie ? (
            <>
              <Label x={16} y={50} anchor="start" color={F.accent}>{`α₂ = 90° − ${A1}° = ${A2}°`}</Label>
              <Label x={16} y={74} anchor="start" color={F.light} size={15}>
                {`skręt: ${180 - 2 * A1}° + ${180 - 2 * A2}° = 180°`}
              </Label>
            </>
          ) : (
            <Label x={16} y={50} anchor="start" color={F.muted} size={15} weight={500}>
              {`skręt po 1. odbiciu: 180° − 2 · ${A1}° = ${180 - 2 * A1}°`}
            </Label>
          )}
        </>
      )}
    </>
  );
}

/* ───────────── scena ───────────── */

export default function PrawoOdbicia() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "lustro"));
  const alfaIn = clamp(Number(useSceneValue("alfa", 30)) || 0, 0, 85);
  const normalna = !!useSceneValue("normalna", true);
  const odLustra = !!useSceneValue("odLustra", false);
  const rough = clamp(Number(useSceneValue("chropowatosc", 0)) || 0, 0, 1);
  const lupa = !!useSceneValue("lupa", false);
  const woda = !!useSceneValue("woda", false);
  const odbicia = Math.round(Number(useSceneValue("odbicia", 2)) || 2);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 370, 920);
  const [drag, setDrag] = useState(false);
  const anim = scene.motion > 0 && !drag;
  const [alfa, rr] = useTween([alfaIn, rough], 9, anim);

  const dragRef = useRef<{ id: number } | null>(null);
  const setFromPointer = (cx: number, cy: number) => {
    const p = svgPoint(svgRef.current, cx, cy);
    if (!p) return;
    const O = vec(W / 2, 338);
    const dx = O.x - p.x;
    const dy = O.y - p.y;
    let a = (Math.atan2(dx, dy) * 180) / Math.PI;
    if (dy < 0) a = dx >= 0 ? 85 : 0;
    a = Math.round(clamp(a, 0, 85));
    if (a !== Math.round(alfaIn)) scene.setValue("alfa", a);
  };
  const dragStart = (e: RPointerEvent) => {
    e.stopPropagation();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    dragRef.current = { id: e.pointerId };
    setDrag(true);
  };

  const key = `${tryb}|${scene.step}`;

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        tryb === "odblask"
          ? `Odblask z dwóch luster pod kątem prostym, kąt padania ${Math.round(alfaIn)} stopni`
          : tryb === "chropowata"
            ? "Wiązka równoległa odbita od powierzchni w powiększeniu"
            : `Odbicie promienia od lustra, kąt padania ${Math.round(alfaIn)} stopni`
      }
      className={scene.motion > 0 ? undefined : "odb-still"}
      onPointerMove={(e) => {
        if (dragRef.current && e.pointerId === dragRef.current.id) setFromPointer(e.clientX, e.clientY);
      }}
      onPointerUp={() => {
        dragRef.current = null;
        setDrag(false);
      }}
      onPointerCancel={() => {
        dragRef.current = null;
        setDrag(false);
      }}
    >
      <style>{RAY_CSS}</style>
      <g key={key}>
        {tryb === "odblask" ? (
          <TrybOdblask W={W} alfa={alfa!} normalna={normalna} odbicia={odbicia} />
        ) : tryb === "chropowata" ? (
          <TrybChropowata W={W} alfa={Math.min(alfa!, 80)} rough={rr!} normalna={normalna} lupa={lupa} woda={woda} />
        ) : (
          <TrybLustro W={W} alfa={alfa!} normalna={normalna} odLustra={odLustra} dragStart={dragStart} />
        )}
      </g>
    </SvgStage>
  );
}
