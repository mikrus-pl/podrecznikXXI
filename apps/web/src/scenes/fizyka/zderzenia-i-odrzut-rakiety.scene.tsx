/**
 * Zderzenia i odrzut rakiety (SVG, bez three.js). zespół: F2
 *
 * tryb "zderzenie": tor powietrzny (bez tarcia) z dwoma wózkami A i B. Prędkości mają znak (+ w prawo).
 *   Po zderzeniu prędkości liczą się z zasady zachowania pędu: niesprężyste – wózki sczepiają się,
 *   v = (m_A·v_A + m_B·v_B) / (m_A + m_B); sprężyste – zachowana jest też energia kinetyczna.
 *   Pod torem żywy bilans: pędy ze znakiem (słupki od osi zera w prawo / w lewo), ich suma oraz łączna
 *   energia kinetyczna – wszystko liczone z bieżących prędkości.
 * tryb "rakieta": rakieta w próżni wyrzuca porcje gazu z prędkością u względem siebie. Każdy wyrzut:
 *   M·v = (M − m_g)·v' + m_g·(v' − u), czyli Δv = m_g·u / M (M – masa przed wyrzutem). Kamera stoi tam, gdzie
 *   rakieta spoczywała na początku: środek masy układu rakieta + gazy nie rusza się, suma pędów = 0.
 *   Jednostki: tony i km/s (pęd w t·km/s). Odległości na rysunku są umowne (ta sama skala dla wszystkich ciał).
 *
 * Elementy (id → YAML `parts`): "wozek-a", "wozek-b", "tor-powietrzny", "ped", "energia", "rakieta", "gazy",
 *   "srodek-masy"
 * Klucze stanu (`controls` / `state` / `params`):
 *   tryb – "zderzenie" | "rakieta" (domyślnie "zderzenie")
 *   zderzenie: ma, mb – masy w kg (1–5; domyślnie 2 i 3); va, vb – prędkości w m/s ze znakiem (−6…6; domyślnie 4 i −1);
 *     rodzaj – "niesprezyste" | "sprezyste" (domyślnie "niesprezyste"; przełącznik jest też na rysunku);
 *     przed – true: stopklatka sprzed zderzenia, bez przycisku (krok z pytaniem w powtórce – wynik zostaje zakryty)
 *   rakieta: porcje – ile porcji gazu już wyrzucono, 0–5 (domyślnie 0); u – prędkość gazów względem rakiety, km/s
 *     (2–4, domyślnie 3); m0 – masa startowa w tonach (domyślnie 10); mg – masa jednej porcji w tonach (domyślnie 1)
 */
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { Napisy, Pasek, Wektor, Wybor, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";

const H = 470;
const KOL_A = F.cold;
const KOL_B = F.violet;

const lb = (x: number, d = 1) => (Number.isInteger(x) ? String(x) : fmt(x, d));
/** liczba ze znakiem: +5, −3, 0 */
const zn = (x: number, d = 1) => {
  const r = Math.round(x * 10 ** d) / 10 ** d;
  const t = Number.isInteger(r) ? String(Math.abs(r)) : fmt(Math.abs(r), d);
  return r === 0 ? "0" : r > 0 ? `+${t}` : `−${t}`;
};
/** w iloczynie: liczba ujemna w nawiasie */
const wNaw = (x: number) => (x < 0 ? `(−${lb(-x)})` : lb(x));

/* ───────────────────────── tor powietrzny ───────────────────────── */

function Zderzenie({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const ma = clamp(Number(useSceneValue("ma", 2)) || 2, 1, 5);
  const mb = clamp(Number(useSceneValue("mb", 3)) || 3, 1, 5);
  const vaIn = Number(useSceneValue("va", 4));
  const vbIn = Number(useSceneValue("vb", -1));
  const va = clamp(Number.isFinite(vaIn) ? vaIn : 4, -6, 6);
  const vb = clamp(Number.isFinite(vbIn) ? vbIn : -1, -6, 6);
  const sprezyste = String(useSceneValue("rodzaj", "niesprezyste")) === "sprezyste";
  const tylkoPrzed = !!useSceneValue("przed", false);

  const spotkaja = va > vb;
  const M = ma + mb;
  const vWsp = (ma * va + mb * vb) / M;
  const va2 = !spotkaja ? va : sprezyste ? ((ma - mb) * va + 2 * mb * vb) / M : vWsp;
  const vb2 = !spotkaja ? vb : sprezyste ? ((mb - ma) * vb + 2 * ma * va) / M : vWsp;

  const tc = 1.4;
  const po = 1.6;
  const dur = tc + po;
  const run = useRun(`${ma}|${mb}|${va}|${vb}|${sprezyste}|${scene.step}`, dur, motion);
  const btn = runLabel(run, dur, "puść wózki");
  const t = tylkoPrzed ? 0 : run.t;
  const przed = !spotkaja || t < tc;
  const v1 = przed ? va : va2;
  const v2 = przed ? vb : vb2;

  // ── układ ──
  const wide = W >= 680;
  const wa = 46 + 8 * ma;
  const wb = 46 + 8 * mb;
  const hW = 36;
  const yTor = 158;
  const odstep = spotkaja ? 0 : 2; // gdy się nie spotkają: start 2 m od siebie
  // skrajne przesunięcia (m) lewej krawędzi A i prawej krawędzi B względem punktu styku
  const lewo = spotkaja ? Math.max(0, va * tc, -va2 * po) : Math.max(0, -va * dur, -vb * dur);
  const prawo = spotkaja ? Math.max(0, -vb * tc, vb2 * po) : Math.max(0, vb * dur, va * dur);
  const s = Math.min(64, (W - 40 - wa - wb) / Math.max(1, lewo + prawo + odstep));
  const span = wa + wb + s * (lewo + prawo + odstep);
  const Xc = 20 + wa + s * lewo + (W - 40 - span) / 2 + (s * odstep) / 2;
  const dA = spotkaja ? (t < tc ? va * (t - tc) : va2 * (t - tc)) : va * t - odstep / 2;
  const dB = spotkaja ? (t < tc ? vb * (t - tc) : vb2 * (t - tc)) : vb * t + odstep / 2;
  const xA = Xc + dA * s - wa; // lewa krawędź A (prawa krawędź A dotyka styku)
  const xB = Xc + dB * s; // lewa krawędź B

  const p1 = ma * v1;
  const p2 = mb * v2;
  const pS = p1 + p2;
  const pMax = Math.max(1, Math.abs(ma * va), Math.abs(mb * vb), Math.abs(ma * va2), Math.abs(mb * vb2), Math.abs(pS));
  const Ek0 = 0.5 * ma * va * va + 0.5 * mb * vb * vb;
  const Ek = 0.5 * ma * v1 * v1 + 0.5 * mb * v2 * v2;
  const ubylo = Ek0 - Ek;

  const Lv = (v: number) => Math.sign(v) * clamp(Math.abs(v) * 13, 0, 80);
  const razem = !przed && !sprezyste;

  const rownanie: Napis = przed
    ? { t: `przed:  p = ${lb(ma)}·${wNaw(va)} + ${lb(mb)}·${wNaw(vb)} = ${zn(ma * va + mb * vb)} kg·m/s` }
    : sprezyste
      ? { t: `po:  p = ${lb(ma)}·${wNaw(Math.round(va2 * 100) / 100)} + ${lb(mb)}·${wNaw(Math.round(vb2 * 100) / 100)} = ${zn(pS)} kg·m/s`, c: F.accent }
      : { t: `po:  p = (${lb(ma)} + ${lb(mb)})·${wNaw(Math.round(vWsp * 100) / 100)} = ${zn(pS)} kg·m/s`, c: F.accent };

  const kx = 16;
  const kw = wide ? W / 2 - 32 : W - 32;
  const ex = wide ? W / 2 + 16 : 16;
  const y0 = 262;
  const ey = wide ? y0 : y0 + 108;

  const Wozek = ({ id, x, w, kol, lit, masa, v, pokazV }: { id: string; x: number; w: number; kol: string; lit: string; masa: number; v: number; pokazV: boolean }) => {
    // strzałka prędkości zaczyna się nad środkiem wózka, ale tak, żeby podpis zmieścił się w kadrze
    const xs = v > 0 ? Math.min(x + w / 2, W - 84 - Lv(v)) : Math.max(x + w / 2, 84 - Lv(v));
    return (
    <SvgPart id={id} anchor={[clamp(x + w / 2, 24, W - 24), yTor + 30]}>
      <rect x={x} y={yTor - hW} width={w} height={hW} rx={7} fill={kol} />
      <text x={x + w / 2} y={yTor - hW / 2 + 5} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={F.ink} fontFamily={FONT}>
        {lit} {lb(masa)} kg
      </text>
      {!pokazV ? null : Math.abs(v) > 0.02 ? (
        <Wektor from={{ x: xs, y: yTor - hW - 14 }} to={{ x: xs + Lv(v), y: yTor - hW - 14 }} color={kol} label={`${zn(v, 2)} m/s`} size={14} />
      ) : (
        <text x={x + w / 2} y={yTor - hW - 10} textAnchor="middle" fontSize={14} fontWeight={700} fill={kol} fontFamily={FONT}>
          0 m/s
        </text>
      )}
    </SvgPart>
    );
  };

  return (
    <>
      <Wybor
        x={16}
        y={10}
        w={Math.min(320, W - 32)}
        label="Rodzaj zderzenia"
        value={sprezyste ? "sprezyste" : "niesprezyste"}
        on={(v) => scene.setValue("rodzaj", v)}
        options={[
          { v: "niesprezyste", label: "niesprężyste" },
          { v: "sprezyste", label: "sprężyste" },
        ]}
      />
      <SvgPart id="tor-powietrzny" anchor={[W - 34, yTor + 30]}>
        <rect x={12} y={yTor} width={W - 24} height={9} rx={4} fill="#2b2a40" stroke={F.dim} strokeWidth={1} />
        {Array.from({ length: Math.floor((W - 40) / 22) }, (_, i) => (
          <circle key={i} cx={26 + i * 22} cy={yTor + 4.5} r={1.4} fill={F.dim} />
        ))}
        <text x={W - 16} y={yTor + 28} textAnchor="end" fontSize={13.5} fill={F.dim} fontFamily={FONT}>
          + w prawo →
        </text>
      </SvgPart>
      {Wozek({ id: "wozek-a", x: xA, w: wa, kol: KOL_A, lit: "A", masa: ma, v: v1, pokazV: true })}
      {Wozek({ id: "wozek-b", x: xB, w: wb, kol: KOL_B, lit: "B", masa: mb, v: v2, pokazV: !razem })}
      {razem && <rect x={xB - 3} y={yTor - hW + 8} width={6} height={hW - 16} rx={2} fill={F.text} opacity={0.8} />}

      <Napisy x={16} y={216} lines={[rownanie]} size={W < 520 ? 14 : 15.5} />
      {!spotkaja && <Napisy x={16} y={238} lines={[{ t: "Wózki się nie spotkają – zmień prędkości.", c: F.hot }]} size={14} />}

      <SvgPart id="ped" anchor={[kx + kw - 18, y0 - 26]}>
        <Pasek x={kx} y={y0} w={kw} v={p1} max={pMax} color={KOL_A} label="pęd A" value={`${zn(p1)} kg·m/s`} signed />
        <Pasek x={kx} y={y0 + 36} w={kw} v={p2} max={pMax} color={KOL_B} label="pęd B" value={`${zn(p2)} kg·m/s`} signed />
        <Pasek x={kx} y={y0 + 72} w={kw} v={pS} max={pMax} color={F.accent} label="suma pędów" value={`${zn(pS)} kg·m/s`} signed />
      </SvgPart>
      <SvgPart id="energia" anchor={[ex + kw - 18, ey - 26]}>
        <Pasek x={ex} y={ey} w={kw} v={Ek} max={Math.max(Ek0, 0.001)} color={F.light} label="energia kinetyczna (razem)" value={`${fmt(Ek, 1)} J`} />
        <Napisy
          x={ex}
          y={ey + 34}
          size={14}
          lines={[
            przed
              ? { t: `przed zderzeniem: ${fmt(Ek0, 1)} J`, c: F.muted }
              : ubylo > 0.05
                ? { t: `ubyło ${fmt(ubylo, 1)} J – poszło w ciepło i odkształcenie`, c: F.hot }
                : { t: "energia kinetyczna ta sama co przed zderzeniem", c: F.mint },
          ]}
        />
      </SvgPart>
      {!tylkoPrzed && <Btn x={wide ? ex : 16} y={H - 44} w={156} label={btn.label} icon={btn.icon} on={run.toggle} />}
    </>
  );
}

/* ───────────────────────── rakieta w próżni ───────────────────────── */

const N_MAX = 5;
const TAU = 1.3;

function Rakieta({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const k = clamp(Math.round(Number(useSceneValue("porcje", 0)) || 0), 0, N_MAX);
  const u = clamp(Number(useSceneValue("u", 3)) || 3, 2, 4);
  const m0 = Math.max(6, Number(useSceneValue("m0", 10)) || 10);
  const mg = clamp(Number(useSceneValue("mg", 1)) || 1, 0.2, 1);

  // prędkości rakiety po kolejnych wyrzutach (km/s) – z zasady zachowania pędu
  const v: number[] = [0];
  for (let j = 1; j <= N_MAX; j++) v.push(v[j - 1]! + (mg * u) / (m0 - (j - 1) * mg));

  const run = useRun(`${k}|${u}|${m0}|${mg}|${scene.step}`, TAU, motion && k > 0);
  const czas = k === 0 ? 0 : (k - 1) * TAU + run.t; // czas filmu od pierwszego wyrzutu
  // położenie rakiety (dysza) w chwili T (jednostki umowne: km/s × s filmu)
  const xR = (T: number) => {
    let x = 0;
    for (let j = 1; j <= N_MAX; j++) {
      const od = (j - 1) * TAU;
      if (T <= od) break;
      x += v[j]! * Math.min(TAU, T - od);
    }
    return x;
  };
  const porcje = Array.from({ length: k }, (_, i) => {
    const j = i + 1;
    const tj = (j - 1) * TAU;
    const w = v[j]! - u; // prędkość porcji względem kamery
    return { j, w, x: xR(tj) + w * (czas - tj) };
  });
  // stała skala: mieści stan po 5 wyrzutach
  const lewo = Math.min(0, ...Array.from({ length: N_MAX }, (_, i) => xR(i * TAU) + (v[i + 1]! - u) * (N_MAX - i) * TAU));
  const prawo = xR(N_MAX * TAU);
  const dl = 78; // długość rakiety, px
  const s = (W - 44 - dl) / (prawo - lewo);
  const X = (x: number) => 22 - lewo * s + x * s;
  const yR = 150;
  const xr = X(xR(czas));

  const Mk = m0 - k * mg;
  const pR = Mk * v[k]!;
  const pG = porcje.reduce((a, p) => a + mg * p.w, 0);
  const pMax = Math.max(1, (m0 - N_MAX * mg) * v[N_MAX]!);
  const gw = seeded(7);
  const gwiazdy = Array.from({ length: 26 }, () => ({ x: gw() * W, y: 60 + gw() * 150, r: 0.6 + gw() * 0.9 }));

  const wide = W >= 680;
  const kx = 16;
  const kw = wide ? W / 2 - 32 : W - 32;
  const y0 = 286;
  const linie: Napis[] =
    k === 0
      ? [{ t: `rakieta z paliwem: M = ${lb(m0)} t, v = 0`, c: F.muted }, { t: "pęd całkowity = 0", c: F.accent, b: true }]
      : [
          { t: `wyrzut nr ${k}:  Δv = m_g·u / M = ${lb(mg)}·${lb(u)} / ${lb(m0 - (k - 1) * mg)} = ${fmt(v[k]! - v[k - 1]!, 2)} km/s` },
          { t: `rakieta: M = ${lb(Mk)} t,  v = ${fmt(v[k]!, 2)} km/s`, c: F.accent, b: true },
        ];

  return (
    <>
      {gwiazdy.map((g, i) => (
        <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={F.muted} opacity={0.45} />
      ))}
      <SvgPart id="srodek-masy" anchor={[clamp(X(0), 24, W - 24), yR + 62]}>
        <line x1={X(0)} y1={yR - 44} x2={X(0)} y2={yR + 44} stroke={F.dim} strokeWidth={1.3} strokeDasharray="4 5" />
        <text x={clamp(X(0), 70, W - 70)} y={yR + 62} textAnchor="middle" fontSize={13.5} fill={F.dim} fontFamily={FONT}>
          środek masy (stoi)
        </text>
      </SvgPart>
      <SvgPart id="gazy" anchor={[clamp(porcje.length ? X(porcje[porcje.length - 1]!.x) : xr - 30, 24, W - 24), yR - 34]}>
        {porcje.map((p) => {
          const x = X(p.x);
          const ostatnia = p.j === k;
          return (
            <g key={p.j}>
              <circle cx={x} cy={yR} r={9} fill={F.hot} opacity={0.9} />
              <circle cx={x - 7} cy={yR - 5} r={5} fill={F.hot} opacity={0.6} />
              <circle cx={x - 6} cy={yR + 6} r={4} fill={F.hot} opacity={0.6} />
              {ostatnia && <Wektor from={{ x: x - 12, y: yR + 22 }} to={{ x: x - 12 + Math.sign(p.w) * clamp(Math.abs(p.w) * 18, 12, 64), y: yR + 22 }} color={F.hot} label={`${fmt(Math.abs(p.w), 2)} km/s`} size={13.5} />}
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="rakieta" anchor={[clamp(xr + dl / 2, 24, W - 24), yR - 40]}>
        <path d={`M${xr},${yR - 13} L${xr + dl - 22},${yR - 13} Q${xr + dl - 4},${yR - 11} ${xr + dl},${yR} Q${xr + dl - 4},${yR + 11} ${xr + dl - 22},${yR + 13} L${xr},${yR + 13} Z`} fill="#23223a" stroke={F.metal} strokeWidth={2} />
        <path d={`M${xr},${yR - 13} L${xr - 8},${yR - 22} L${xr + 12},${yR - 13} Z M${xr},${yR + 13} L${xr - 8},${yR + 22} L${xr + 12},${yR + 13} Z`} fill={F.metal} />
        {/* zapas paliwa: po jednej kratce na porcję */}
        {Array.from({ length: N_MAX - k }, (_, i) => (
          <rect key={i} x={xr + 5 + i * 9} y={yR - 8} width={7} height={16} rx={2} fill={F.hot} opacity={0.75} />
        ))}
        {v[k]! > 0 && <Wektor from={{ x: xr + dl * 0.45, y: yR - 28 }} to={{ x: xr + dl * 0.45 + clamp(v[k]! * 30, 14, 80), y: yR - 28 }} color={F.accent} label="v" />}
      </SvgPart>

      <Napisy x={16} y={30} lines={linie} size={W < 520 ? 13.5 : 15.5} gap={22} />

      <SvgPart id="ped" anchor={[kx + kw - 18, y0 - 26]}>
        <Pasek x={kx} y={y0} w={kw} v={pR} max={pMax} color={F.accent} label="pęd rakiety" value={`${zn(pR, 2)} t·km/s`} signed />
        <Pasek x={kx} y={y0 + 36} w={kw} v={pG} max={pMax} color={F.hot} label="pęd wszystkich gazów" value={`${zn(pG, 2)} t·km/s`} signed />
        <Pasek x={kx} y={y0 + 72} w={kw} v={pR + pG} max={pMax} color={F.text} label="suma pędów" value={`${zn(pR + pG, 2)} t·km/s`} signed />
      </SvgPart>
      <Btn
        x={wide ? W / 2 + 16 : 16}
        y={wide ? y0 + 20 : H - 44}
        w={180}
        label={k < N_MAX ? "wyrzuć porcję" : "od nowa"}
        on={() => scene.setValue("porcje", k < N_MAX ? k + 1 : 0)}
      />
    </>
  );
}

export default function ZderzeniaIOdrzutRakiety() {
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const rakieta = String(useSceneValue("tryb", "zderzenie")) === "rakieta";
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      {rakieta ? <Rakieta W={W} /> : <Zderzenie W={W} />}
    </SvgStage>
  );
}
