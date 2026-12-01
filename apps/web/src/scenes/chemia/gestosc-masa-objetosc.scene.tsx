// zespół: c7
/**
 * Masa, objętość i gęstość (SVG, bez three.js) – chemia kl. VII, lekcja `masa-objetosc-gestosc`.
 *
 * Dwa tryby (`tryb`):
 *  "ciecz" – cylinder miarowy na wytarowanej wadze (waga pokazuje masę samej cieczy). Suwak `objetosc` (0–100 cm³)
 *            dolewa ciecz, waga liczy m = d · V. Obok wykres m(V): proste dla czterech cieczy, wybrana w kolorze
 *            akcentu, punkt (V, m) z liniami pomocniczymi. Gęstości w 20 °C, zaokrąglone jak w lekcji:
 *            woda 1,00; olej roślinny 0,92; etanol 0,79; glicerol 1,26 g/cm³.
 *  "bryla" – gęstość metalu metodą zanurzenia: `etap` "waga" – próbka leży na wadze (m = d · V), `etap` "cylinder" –
 *            ta sama próbka w cylindrze z 50 cm³ wody, poziom wody rośnie o objętość próbki. Odczyty po kolei:
 *            m, V₁ → V₂, V = V₂ − V₁, d = m : V. Metale z lekcji: glin 2,70; cynk 7,14; żelazo 7,87; miedź 8,96 g/cm³.
 *            `objetosc` – objętość próbki (5–20 cm³).
 * Rozmiary próbki i cylindra są umowne; liczby są liczone z gęstości (nie wpisane).
 *
 * Elementy (id → YAML `parts`): "waga", "cylinder", "probka", "odczyty", "wykres" (tylko w trybie „ciecz”).
 * Stan (`params` / `controls` / `state`):
 *   tryb ("ciecz" | "bryla"), substancja (ciecz: "woda" | "olej" | "etanol" | "glicerol"; bryła: "glin" | "cynk" |
 *   "zelazo" | "miedz"), objetosc (ciecz: 0–100, domyślnie 50; bryła: 5–20, domyślnie 10), etap ("waga" | "cylinder"),
 *   wynik (true; false – w odczytach zamiast gęstości „d = ?”, uczeń liczy sam).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, clamp, fmt, kolorPierwiastka, lerp } from "./svg-wspolne";

const W = 600;
const H = 560;
const FS = { big: 26, txt: 23, small: 21 } as const;

type Ciecz = { id: string; nazwa: string; d: number; fill: string; brzeg: string };
const CIECZE: Ciecz[] = [
  { id: "woda", nazwa: "woda", d: 1.0, fill: "rgba(74,168,255,0.28)", brzeg: "rgba(74,168,255,0.85)" },
  { id: "olej", nazwa: "olej roślinny", d: 0.92, fill: "rgba(242,193,78,0.32)", brzeg: "rgba(242,193,78,0.9)" },
  { id: "etanol", nazwa: "etanol", d: 0.79, fill: "rgba(220,230,255,0.14)", brzeg: "rgba(220,230,255,0.75)" },
  { id: "glicerol", nazwa: "glicerol", d: 1.26, fill: "rgba(160,139,255,0.24)", brzeg: "rgba(160,139,255,0.9)" },
];
type Metal = { id: string; nazwa: string; sym: string; d: number };
const METALE: Metal[] = [
  { id: "glin", nazwa: "glin", sym: "Al", d: 2.7 },
  { id: "cynk", nazwa: "cynk", sym: "Zn", d: 7.14 },
  { id: "zelazo", nazwa: "żelazo", sym: "Fe", d: 7.87 },
  { id: "miedz", nazwa: "miedź", sym: "Cu", d: 8.96 },
];
const WODA = CIECZE[0]!;
const V_WODY = 50; // cm³ wody w cylindrze w trybie „bryła”

/* ───────────────────────── przyrządy ───────────────────────── */

const SKALA = 2.5; // jednostek rysunku na 1 cm³
const TW = 56; // szerokość wnętrza cylindra

/** Cylinder miarowy 100 cm³: dno wnętrza na wysokości `yb`, ciecz do objętości `v`. */
function Cylinder({ cx, yb, v, ciecz }: { cx: number; yb: number; v: number; ciecz: Ciecz }) {
  const x0 = cx - TW / 2;
  const x1 = cx + TW / 2;
  const yV = (x: number) => yb - x * SKALA;
  const top = yV(100) - 24;
  const lvl = yV(v);
  return (
    <>
      {v > 0.3 && (
        <>
          <path d={`M${x0},${lvl - 5} Q${cx},${lvl + 3} ${x1},${lvl - 5} L${x1},${yb} L${x0},${yb} Z`} fill={ciecz.fill} />
          <path d={`M${x0},${lvl - 5} Q${cx},${lvl + 3} ${x1},${lvl - 5}`} fill="none" stroke={ciecz.brzeg} strokeWidth={2.2} />
        </>
      )}
      <path d={`M${x0 - 7},${top} L${x0},${top + 7} L${x0},${yb + 3} L${x1},${yb + 3} L${x1},${top}`} fill="none" stroke={C.szklo} strokeWidth={2.4} strokeLinejoin="round" />
      <rect x={cx - 44} y={yb + 3} width={88} height={11} rx={4} fill="rgba(220,230,255,0.22)" stroke={C.szklo} strokeWidth={1.6} />
      {Array.from({ length: 21 }, (_, i) => {
        const val = i * 5;
        const y = yV(val);
        const dlugi = val % 10 === 0;
        return <line key={i} x1={x0} y1={y} x2={x0 + (dlugi ? 15 : 8)} y2={y} stroke={C.szklo} strokeWidth={dlugi ? 1.6 : 1.1} opacity={0.85} />;
      })}
      {[20, 40, 60, 80, 100].map((val) => (
        <text key={val} x={x0 - 9} y={yV(val) + 7} textAnchor="end" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          {val}
        </text>
      ))}
      <text x={x1 + 8} y={top + 18} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
        cm³
      </text>
    </>
  );
}

/** Waga elektroniczna: talerz na wysokości `y`, wyświetlacz z masą. */
function Waga({ cx, y, m }: { cx: number; y: number; m: number }) {
  return (
    <>
      <rect x={cx - 108} y={y + 10} width={216} height={58} rx={12} fill="rgba(255,255,255,0.07)" stroke={C.line} strokeWidth={1.6} />
      <rect x={cx - 82} y={y} width={164} height={10} rx={4} fill={C.metal} opacity={0.75} />
      <rect x={cx - 66} y={y + 20} width={132} height={38} rx={7} fill={C.ink} stroke={C.line} />
      <text x={cx + 56} y={y + 48} textAnchor="end" fontSize={FS.big} fontWeight={700} fill={C.accent} fontFamily={FONT}>
        {fmt(m, 1)} g
      </text>
    </>
  );
}

/* ───────────────────────── tryb: ciecz ───────────────────────── */

const GX = 336; // początek układu wykresu
const GY = 505;
const GW = 240; // 100 cm³
const GH = 290; // 140 g
const gx = (v: number) => GX + (v / 100) * GW;
const gy = (m: number) => GY - (m / 140) * GH;

function TrybCiecz({ ciecz, v, wynik, anim }: { ciecz: Ciecz; v: number; wynik: boolean; anim: boolean }) {
  const [vv] = useTween([v], 5, anim) as [number];
  const m = ciecz.d * v;
  const mm = ciecz.d * vv;
  const cx = 150;
  const yb = 440;
  return (
    <>
      <SvgPart id="odczyty" anchor={[560, 46]}>
        <text x={24} y={50} fontSize={FS.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {ciecz.nazwa}
        </text>
        <text x={24} y={88} fontSize={FS.txt} fill={C.text} fontFamily={FONT}>
          V = {fmt(v, 0)} cm³, m = {fmt(m, 1)} g
        </text>
        <text x={24} y={124} fontSize={FS.txt} fontWeight={600} fill={wynik ? C.accent : C.muted} fontFamily={FONT}>
          {v < 1 ? "d = m : V – najpierw nalej cieczy" : wynik ? `d = m : V = ${fmt(ciecz.d, 2)} g/cm³` : "d = m : V = ?"}
        </text>
      </SvgPart>

      <SvgPart id="cylinder" anchor={[cx + TW / 2 + 22, yb - 100 * SKALA + 34]}>
        <Cylinder cx={cx} yb={yb} v={0} ciecz={ciecz} />
      </SvgPart>
      <SvgPart id="probka" anchor={[cx, Math.min(yb - 18, yb - vv * SKALA + 26)]}>
        {vv > 0.3 && (
          <>
            <path d={`M${cx - TW / 2},${yb - vv * SKALA - 5} Q${cx},${yb - vv * SKALA + 3} ${cx + TW / 2},${yb - vv * SKALA - 5} L${cx + TW / 2},${yb} L${cx - TW / 2},${yb} Z`} fill={ciecz.fill} />
            <path d={`M${cx - TW / 2},${yb - vv * SKALA - 5} Q${cx},${yb - vv * SKALA + 3} ${cx + TW / 2},${yb - vv * SKALA - 5}`} fill="none" stroke={ciecz.brzeg} strokeWidth={2.2} />
          </>
        )}
      </SvgPart>
      <SvgPart id="waga" anchor={[cx - 92, yb + 46]}>
        <Waga cx={cx} y={yb + 14} m={mm} />
      </SvgPart>

      <SvgPart id="wykres" anchor={[GX + GW - 4, gy(140) + 4]}>
        <rect x={GX - 50} y={gy(140) - 40} width={GW + 70} height={GH + 95} fill="transparent" />
        {/* osie */}
        <line x1={GX} y1={GY} x2={GX + GW + 8} y2={GY} stroke={C.muted} strokeWidth={1.6} />
        <line x1={GX} y1={GY} x2={GX} y2={gy(140) - 8} stroke={C.muted} strokeWidth={1.6} />
        <text x={GX + 6} y={gy(140) - 14} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          m [g]
        </text>
        <text x={GX + GW + 8} y={GY + 48} textAnchor="end" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          V [cm³]
        </text>
        {[50, 100].map((t) => (
          <g key={t}>
            <line x1={gx(t)} y1={GY} x2={gx(t)} y2={GY + 6} stroke={C.muted} />
            <text x={gx(t)} y={GY + 27} textAnchor="middle" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
              {t}
            </text>
            <line x1={GX - 6} y1={gy(t)} x2={GX} y2={gy(t)} stroke={C.muted} />
            <text x={GX - 10} y={gy(t) + 7} textAnchor="end" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
              {t}
            </text>
          </g>
        ))}
        {/* proste m = d · V dla wszystkich cieczy, wybrana w akcencie */}
        {CIECZE.filter((c) => c.id !== ciecz.id).map((c) => (
          <line key={c.id} x1={gx(0)} y1={gy(0)} x2={gx(100)} y2={gy(100 * c.d)} stroke={C.muted} strokeWidth={1.6} opacity={0.45} />
        ))}
        <line x1={gx(0)} y1={gy(0)} x2={gx(100)} y2={gy(100 * ciecz.d)} stroke={C.accent} strokeWidth={3} />
        {vv > 0.3 && (
          <>
            <line x1={gx(vv)} y1={GY} x2={gx(vv)} y2={gy(mm)} stroke={C.accent} strokeWidth={1.4} strokeDasharray="5 6" />
            <line x1={GX} y1={gy(mm)} x2={gx(vv)} y2={gy(mm)} stroke={C.accent} strokeWidth={1.4} strokeDasharray="5 6" />
            <circle cx={gx(vv)} cy={gy(mm)} r={8} fill={C.accent} stroke={C.ink} strokeWidth={2} />
          </>
        )}
      </SvgPart>
    </>
  );
}

/* ───────────────────────── tryb: bryła ───────────────────────── */

function TrybBryla({ metal, v, wCylindrze, wynik, anim }: { metal: Metal; v: number; wCylindrze: boolean; wynik: boolean; anim: boolean }) {
  const [t] = useTween([wCylindrze ? 1 : 0], 2.6, anim) as [number];
  const m = metal.d * v;
  const bok = 15 * Math.cbrt(v); // umowny rozmiar kostki
  const wagaX = 150;
  const wagaY = 462;
  const cylX = 440;
  const cylYb = 498;
  // tor próbki: w górę, w bok, w dół do cylindra
  const xA = wagaX;
  const yA = wagaY - bok / 2;
  const xB = cylX;
  const yB = cylYb - bok / 2 - 1;
  const yG = 190;
  const f1 = clamp(t / 0.35, 0, 1);
  const f2 = clamp((t - 0.35) / 0.3, 0, 1);
  const f3 = clamp((t - 0.65) / 0.35, 0, 1);
  const px = lerp(xA, xB, f2);
  const py = t <= 0.35 ? lerp(yA, yG, f1) : t <= 0.65 ? yG : lerp(yG, yB, f3);
  // woda rośnie, gdy próbka się zanurza
  const lvlWody = cylYb - V_WODY * SKALA;
  const zanurz = clamp((py + bok / 2 - lvlWody) / bok, 0, 1);
  const vWody = V_WODY + v * (t > 0.65 ? zanurz : 0);
  const naWadze = t < 0.02;
  const skonczone = t > 0.98;
  const kol = kolorPierwiastka(metal.sym);
  return (
    <>
      <SvgPart id="odczyty" anchor={[566, 46]}>
        <text x={24} y={50} fontSize={FS.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {metal.nazwa} ({metal.sym})
        </text>
        <text x={24} y={88} fontSize={FS.txt} fill={C.text} fontFamily={FONT}>
          1. waga: m = {fmt(m, 1)} g
        </text>
        <text x={24} y={124} fontSize={FS.txt} fill={wCylindrze ? C.text : C.muted} fontFamily={FONT}>
          {wCylindrze ? `2. cylinder: ${fmt(V_WODY, 0)} → ${fmt(V_WODY + v, 0)} cm³, V = ${fmt(v, 0)} cm³` : "2. włóż próbkę do cylindra z wodą"}
        </text>
        {wCylindrze && (
          <text x={24} y={160} fontSize={FS.txt} fontWeight={600} fill={wynik ? C.accent : C.muted} fontFamily={FONT}>
            {wynik ? `3. d = m : V = ${fmt(metal.d, 2)} g/cm³` : "3. d = m : V = ?"}
          </text>
        )}
      </SvgPart>

      <SvgPart id="waga" anchor={[wagaX - 92, wagaY + 42]}>
        <Waga cx={wagaX} y={wagaY} m={naWadze ? m : 0} />
      </SvgPart>
      <SvgPart id="cylinder" anchor={[cylX + TW / 2 + 22, cylYb - 100 * SKALA + 34]}>
        <Cylinder cx={cylX} yb={cylYb} v={vWody} ciecz={WODA} />
      </SvgPart>
      <SvgPart id="probka" anchor={[px + bok / 2 + 14, py - bok / 2 - 8]}>
        <rect x={px - bok / 2} y={py - bok / 2} width={bok} height={bok} rx={4} fill={kol} stroke="rgba(13,12,24,0.55)" strokeWidth={1.5} />
        <rect x={px - bok / 2 + 4} y={py - bok / 2 + 4} width={bok * 0.35} height={4} rx={2} fill="rgba(255,255,255,0.45)" />
        {/* woda zakrywa zanurzoną część próbki */}
        {px > cylX - TW && py + bok / 2 > lvlWody && (
          <rect x={cylX - TW / 2} y={Math.max(cylYb - vWody * SKALA, py - bok / 2)} width={TW} height={Math.max(0, py + bok / 2 - Math.max(cylYb - vWody * SKALA, py - bok / 2))} fill={WODA.fill} />
        )}
      </SvgPart>
      {skonczone && (
        <g pointerEvents="none">
          <line x1={cylX + TW / 2 + 4} y1={cylYb - V_WODY * SKALA} x2={cylX + TW / 2 + 34} y2={cylYb - V_WODY * SKALA} stroke={C.muted} strokeWidth={1.6} strokeDasharray="4 5" />
          <line x1={cylX + TW / 2 + 4} y1={cylYb - (V_WODY + v) * SKALA} x2={cylX + TW / 2 + 34} y2={cylYb - (V_WODY + v) * SKALA} stroke={C.accent} strokeWidth={2} />
          <line x1={cylX + TW / 2 + 26} y1={cylYb - V_WODY * SKALA} x2={cylX + TW / 2 + 26} y2={cylYb - (V_WODY + v) * SKALA} stroke={C.accent} strokeWidth={2} />
          <text x={cylX + TW / 2 + 40} y={cylYb - (V_WODY + v / 2) * SKALA + 8} fontSize={FS.small} fontWeight={600} fill={C.accent} fontFamily={FONT}>
            +{fmt(v, 0)}
          </text>
        </g>
      )}
    </>
  );
}

export default function GestoscMasaObjetosc() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "ciecz")) === "bryla" ? "bryla" : "ciecz";
  const subIn = String(useSceneValue("substancja", tryb === "bryla" ? "glin" : "woda"));
  const vIn = Number(useSceneValue("objetosc", tryb === "bryla" ? 10 : 50));
  const etap = String(useSceneValue("etap", "waga")) === "cylinder" ? "cylinder" : "waga";
  const wynik = useSceneValue<boolean>("wynik", true) !== false;
  const anim = scene.motion > 0;

  if (tryb === "bryla") {
    const metal = METALE.find((x) => x.id === subIn) ?? METALE[0]!;
    const v = Math.round(clamp(Number.isFinite(vIn) ? vIn : 10, 5, 20));
    return (
      <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Pomiar gęstości: ${metal.nazwa}, masa ${fmt(metal.d * v, 1)} g, objętość ${v} cm³.`}>
        <TrybBryla metal={metal} v={v} wCylindrze={etap === "cylinder"} wynik={wynik} anim={anim} />
      </SvgStage>
    );
  }
  const ciecz = CIECZE.find((x) => x.id === subIn) ?? WODA;
  const v = clamp(Number.isFinite(vIn) ? vIn : 50, 0, 100);
  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Cylinder z cieczą na wadze: ${ciecz.nazwa}, ${fmt(v, 0)} cm³ waży ${fmt(ciecz.d * v, 1)} g.`}>
      <TrybCiecz ciecz={ciecz} v={v} wynik={wynik} anim={anim} />
    </SvgStage>
  );
}
