/**
 * Tlen a grubość ciała (2D, SVG) – model: przekrój poprzeczny ciała zbudowanego z 90 komórek.
 * Tlen wnika tylko przez powierzchnię ciała i dociera na stałą głębokość („zasięg tlenu”). Suwak `grubosc`
 * zmienia kształt przekroju od płaskiego jak listek (1) do obłego jak wałek (10) – komórek jest zawsze tyle samo.
 * Komórki leżące głębiej niż zasięg tlenu szarzeją (bez tlenu); licznik pod rysunkiem liczy je z modelu.
 * Przełącznik `krew` dorysowuje naczynia krwionośne: krew odbiera tlen pod powierzchnią ciała i rozwozi go w głąb,
 * więc tlen dostają także komórki leżące blisko naczynia (lekcja o pierścienicach).
 * Model jest umowny: zasięg tlenu, wielkość komórek i układ naczyń nie są w skali.
 *
 * Elementy (id → YAML `parts`): "powierzchnia" (powierzchnia ciała – tędy wnika tlen), "zasieg" (zasięg tlenu),
 *   "komorki" (komórki ciała: z tlenem i bez tlenu), "naczynia" (naczynia krwionośne – tylko przy `krew`),
 *   "licznik" (wynik: ile komórek ma tlen).
 * Stan (`controls` / `state` / `params`):
 *   grubosc (1)     – 1…10: grubość ciała (1 = płaskie jak listek, 10 = obłe jak wałek),
 *   krew    (false) – układ krwionośny (naczynia rozwożą tlen w głąb ciała).
 *
 * zespół: B6a
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";

type Pt = [number, number];

const CX = 300;
const CY = 250;
/** liczba komórek – zawsze ta sama */
const N = 90;
/** odstęp komórek (siatka sześciokątna) i promień komórki */
const S = 18;
const RK = 7.6;
/** promień koła o polu zajętym przez N komórek */
const R0 = Math.sqrt((N * S * S * Math.sqrt(3)) / 2 / Math.PI);
/** najmniejsza półgrubość (środki komórek); przekrój jest wtedy ok. 6 razy szerszy niż gruby – jak u wypławka */
const B_MIN = 33;
/** odstęp powierzchni ciała od środków skrajnych komórek */
const SKORA = 10;
/** zasięg tlenu od powierzchni ciała i od naczynia krwionośnego (jednostki rysunku, umownie) */
const ZASIEG = 49;
const ZASIEG_KRWI = 30;

const C_TLEN = B.cyan;
const C_BEZ = "#4b4960";
const C_KREW = "#e8707a";

/** półosie obszaru komórek dla grubości g (1…10): stałe pole, zmienny kształt */
function polosie(g: number): { a: number; b: number } {
  const t = (clamp(g, 1, 10) - 1) / 9;
  const b = B_MIN * Math.pow(R0 / B_MIN, t);
  return { a: (R0 * R0) / b, b };
}

/** N komórek siatki sześciokątnej leżących najbliżej środka elipsy (w mierze elipsy) */
function komorki(a: number, b: number): { pts: Pt[]; f: number } {
  const kand: { p: Pt; r: number }[] = [];
  const dy = (S * Math.sqrt(3)) / 2;
  const rows = Math.ceil((b * 1.6) / dy) + 1;
  const cols = Math.ceil((a * 1.6) / S) + 1;
  for (let j = -rows; j <= rows; j++) {
    for (let i = -cols; i <= cols; i++) {
      const x = (i + (Math.abs(j) % 2 ? 0.5 : 0)) * S;
      const y = j * dy;
      // drobna przewaga dla komórek bliżej osi – stała kolejność przy remisach
      kand.push({ p: [x, y], r: Math.hypot(x / a, y / b) + 1e-6 * Math.abs(x) + 2e-6 * Math.abs(y) });
    }
  }
  kand.sort((u, v) => u.r - v.r);
  const wybrane = kand.slice(0, N);
  // siatka nie wypełnia elipsy idealnie – `f` mówi, o ile trzeba ją powiększyć, żeby objęła wszystkie komórki
  return { pts: wybrane.map((k) => k.p), f: Math.max(1, wybrane[N - 1]!.r) };
}

/** punkty elipsy o półosiach a, b (środek w 0,0) */
function elipsa(a: number, b: number, n = 200): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const th = (i / n) * 2 * Math.PI;
    return [a * Math.cos(th), b * Math.sin(th)] as Pt;
  });
}

/** naczynia krwionośne w układzie koła jednostkowego: pierścień, naczynie grzbietowe i brzuszne, odgałęzienia */
const NACZYNIA: Pt[][] = (() => {
  const out: Pt[][] = [];
  const ring: Pt[] = [];
  for (let i = 0; i <= 72; i++) {
    const th = (i / 72) * 2 * Math.PI;
    ring.push([0.6 * Math.cos(th), 0.6 * Math.sin(th)]);
  }
  out.push(ring);
  // odgałęzienia: na zmianę ku powierzchni i ku środkowi
  for (let k = 0; k < 12; k++) {
    const th = ((k + 0.5) / 12) * 2 * Math.PI;
    const r1 = k % 2 ? 0.2 : 0.9;
    const pts: Pt[] = [];
    for (let s = 0; s <= 6; s++) {
      const r = 0.6 + (r1 - 0.6) * (s / 6);
      const w = th + 0.1 * Math.sin((s / 6) * Math.PI) * (k % 3 ? 1 : -1);
      pts.push([r * Math.cos(w), r * Math.sin(w)]);
    }
    out.push(pts);
  }
  return out;
})();

const dPath = (pts: Pt[], close = false) => "M" + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L") + (close ? " Z" : "");

function odleglosc(p: Pt, pts: Pt[]): number {
  let m = Infinity;
  for (const q of pts) {
    const d = (p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]);
    if (d < m) m = d;
  }
  return Math.sqrt(m);
}

function Txt({ x, y, children, size = 23, color = B.muted, weight = 400, anchor = "middle" }: { x: number; y: number; children: React.ReactNode; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

export default function TlenAGruboscCiala() {
  const scene = useScene();
  const g = clamp(Math.round(Number(useSceneValue("grubosc", 1)) || 1), 1, 10);
  const krew = !!useSceneValue("krew", false);
  const on = (id: string) => scene.active === id || scene.focus === id;

  const model = useMemo(() => {
    const { a, b } = polosie(g);
    const siatka = komorki(a, b);
    const ao = a * siatka.f + SKORA;
    const bo = b * siatka.f + SKORA;
    const brzeg = elipsa(ao, bo, 260);
    const naczynia = NACZYNIA.map((l) => l.map(([x, y]) => [x * a, y * b] as Pt));
    const punktyNaczyn = naczynia.flatMap((l) => {
      // gęściej – odcinki pierścienia przy płaskim kształcie są długie
      const out: Pt[] = [];
      for (let i = 0; i + 1 < l.length; i++) {
        const [x0, y0] = l[i]!;
        const [x1, y1] = l[i + 1]!;
        const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 6));
        for (let s = 0; s < n; s++) out.push([x0 + ((x1 - x0) * s) / n, y0 + ((y1 - y0) * s) / n]);
      }
      out.push(l[l.length - 1]!);
      return out;
    });
    const cells = siatka.pts.map((p) => {
      const zPow = odleglosc(p, brzeg) <= ZASIEG;
      const zKrwi = krew && odleglosc(p, punktyNaczyn) <= ZASIEG_KRWI;
      return { p, tlen: zPow || zKrwi };
    });
    return { a, b, ao, bo, naczynia, cells, zTlenem: cells.filter((c) => c.tlen).length };
  }, [g, krew]);

  // tlen w otoczeniu: stały, powtarzalny układ kropek; te pod rysunkiem ciała się nie rysują
  const kropki = useMemo(() => {
    const rnd = seeded(41);
    return Array.from({ length: 70 }, () => [18 + rnd() * 564, 62 + rnd() * 332] as Pt);
  }, []);
  const poza = (p: Pt) => Math.hypot((p[0] - CX) / (model.ao + 14), (p[1] - CY) / (model.bo + 14)) > 1;

  const bez = N - model.zTlenem;
  const yTop = CY - model.bo;
  const ksztalt = g <= 2 ? "płaskie jak listek" : g >= 9 ? "obłe jak wałek" : g <= 5 ? "lekko spłaszczone" : "prawie obłe";
  const opis = `Przekrój ciała: ${ksztalt}${krew ? ", z naczyniami krwionośnymi" : ", bez układu krwionośnego"}. Tlen ma ${model.zTlenem} z ${N} komórek.`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      <Txt x={20} y={38} anchor="start" color={B.dim}>
        przekrój poprzeczny ciała
      </Txt>
      <Txt x={580} y={38} anchor="end" color={B.text} weight={600}>
        {ksztalt}
      </Txt>

      {/* tlen w otoczeniu */}
      <g pointerEvents="none">
        {kropki.filter(poza).map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3} fill={C_TLEN} opacity={0.55} />
        ))}
      </g>

      <g transform={`translate(${CX} ${CY})`}>
        {/* powierzchnia ciała */}
        <SvgPart id="powierzchnia" anchor={[-model.ao + 6, -model.bo * 0.2 - 30]}>
          <ellipse cx={0} cy={0} rx={model.ao} ry={model.bo} fill="rgba(255,255,255,0.05)" stroke={on("powierzchnia") ? B.accent : "#cfcbe0"} strokeWidth={on("powierzchnia") ? 4.5 : 3} />
        </SvgPart>

        {/* komórki */}
        <SvgPart id="komorki" anchor={[model.ao - 6, model.bo * 0.2 + 30]}>
          {model.cells.map((c, i) => (
            <circle
              key={i}
              cx={c.p[0]}
              cy={c.p[1]}
              r={RK}
              fill={c.tlen ? C_TLEN : C_BEZ}
              fillOpacity={c.tlen ? 0.85 : 1}
              stroke={c.tlen ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.14)"}
              strokeWidth={1}
            />
          ))}
        </SvgPart>

        {/* naczynia krwionośne */}
        {krew && (
          <SvgPart id="naczynia" anchor={[0, model.b * 0.6 + 2]}>
            {model.naczynia.map((l, i) => (
              <path key={i} d={dPath(l)} fill="none" stroke={on("naczynia") ? B.accent : C_KREW} strokeWidth={i === 0 ? 4 : 3} strokeLinecap="round" strokeLinejoin="round" opacity={0.95} />
            ))}
            {/* naczynie grzbietowe i brzuszne – grubsze, widziane w przekroju */}
            <circle cx={0} cy={-0.6 * model.b} r={6.5} fill={C_KREW} stroke="#2a1318" strokeWidth={1.4} />
            <circle cx={0} cy={0.6 * model.b} r={6.5} fill={C_KREW} stroke="#2a1318" strokeWidth={1.4} />
          </SvgPart>
        )}
      </g>

      {/* zasięg tlenu: strzałka od powierzchni w głąb */}
      <SvgPart id="zasieg" anchor={[CX + 150, yTop - 46]}>
        <g pointerEvents="none">
          <line x1={CX} y1={yTop - 30} x2={CX} y2={yTop + ZASIEG - 7} stroke={B.accent} strokeWidth={3.4} strokeLinecap="round" />
          <path d={`M${CX - 8},${yTop + ZASIEG - 10} L${CX},${yTop + ZASIEG} L${CX + 8},${yTop + ZASIEG - 10} Z`} fill={B.accent} />
          <line x1={CX - 12} y1={yTop} x2={CX + 12} y2={yTop} stroke={B.accent} strokeWidth={2.4} />
        </g>
        <rect x={CX - 20} y={yTop - 62} width={190} height={36} fill="transparent" />
        <Txt x={CX + 14} y={yTop - 36} anchor="start" color={B.accent} weight={600}>
          zasięg tlenu
        </Txt>
      </SvgPart>

      {/* wynik i legenda */}
      <SvgPart id="licznik" anchor={[40, 430]}>
        <rect x={14} y={408} width={572} height={178} rx={16} fill={B.panel} stroke={B.line} />
        <Txt x={300} y={448} size={25} color={bez === 0 ? B.accent : B.text} weight={700}>
          {`tlen ma ${model.zTlenem} z ${N} komórek`}
        </Txt>
        {/* pasek: część komórek z tlenem */}
        <rect x={60} y={464} width={480} height={14} rx={7} fill={C_BEZ} />
        <rect x={60} y={464} width={(480 * model.zTlenem) / N} height={14} rx={7} fill={C_TLEN} />
        <circle cx={48} cy={516} r={8} fill={C_TLEN} />
        <Txt x={64} y={524} anchor="start" size={22}>
          komórka z tlenem
        </Txt>
        <circle cx={318} cy={516} r={8} fill={C_BEZ} stroke="rgba(255,255,255,0.3)" />
        <Txt x={334} y={524} anchor="start" size={22}>
          {`bez tlenu: ${bez}`}
        </Txt>
        <circle cx={48} cy={554} r={4} fill={C_TLEN} opacity={0.7} />
        <Txt x={64} y={562} anchor="start" size={22}>
          tlen w otoczeniu
        </Txt>
        {krew && (
          <>
            <line x1={308} y1={555} x2={328} y2={555} stroke={C_KREW} strokeWidth={4} strokeLinecap="round" />
            <Txt x={334} y={562} anchor="start" size={22}>
              naczynie krwionośne
            </Txt>
          </>
        )}
      </SvgPart>
    </SvgStage>
  );
}
