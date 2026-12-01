// zespół: c7
/**
 * Żelazo i siarka: mieszanina a związek chemiczny (SVG, bez three.js) – chemia kl. VII, lekcja
 * `mieszanina-a-zwiazek-chemiczny` (doświadczenie Fe + S przed reakcją i po niej).
 *
 * Etapy (`etap`):
 *  "skladniki"  – dwa szkiełka zegarkowe: szare opiłki żelaza i żółta siarka w proszku.
 *  "mieszanina" – jedna kupka, w której widać oba składniki. `magnes` (przełącznik) opuszcza magnes: opiłki żelaza
 *                 przeskakują na bieguny, siarka zostaje na szkiełku – mieszaninę rozdzielamy sposobem fizycznym.
 *  "ogrzewanie" – mieszanina w probówce nad palnikiem. Przycisk „Ogrzewaj” (start / pauza / dalej / od nowa):
 *                 dno zaczyna się żarzyć, palnik zostaje odsunięty, a żarzenie samo przechodzi przez całą zawartość
 *                 (reakcja oddaje ciepło). Za frontem zostaje szaroczarna substancja.
 *  "produkt"    – bryłka siarczku żelaza(II) FeS. `magnes`: magnes niczego nie przyciąga (żelazo przereagowało).
 * `lupa` – model drobinowy w kółku: w mieszaninie osobne ziarna żelaza (same atomy Fe) i siarki (same atomy S),
 *          w związku – atomy Fe i S na przemian, zawsze 1 : 1. Kulki nie zachowują proporcji.
 *
 * Elementy (id → YAML `parts`): "zelazo", "siarka", "mieszanina", "magnes", "probowka", "palnik", "siarczek", "lupa".
 * Stan (`params` / `controls` / `state`): etap ("mieszanina"), magnes (false), lupa (true), gotowe (false – w etapie
 *   „ogrzewanie” stan po reakcji bez animacji, zanim uczeń kliknie przycisk).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { Atom, C, FONT, clamp, lerp } from "./svg-wspolne";

const W = 600;
const H = 560;
const FS = { big: 26, txt: 23, small: 21 } as const;
const KOL_FE = "#8d93a6"; // opiłki żelaza
const KOL_S = "#f2d04e"; // siarka w proszku
const KOL_FES = "#3b3d48"; // siarczek żelaza(II)
const DUR = 7; // s – ogrzewanie

type Drobina = { x: number; y: number; a: number };

/** Punkty w kopczyku nad szkiełkiem (środek podstawy cx, cy). */
function kopczyk(seed: number, n: number, cx: number, cy: number, rx: number, h: number): Drobina[] {
  const rnd = seeded(seed);
  const out: Drobina[] = [];
  while (out.length < n) {
    const dx = (rnd() * 2 - 1) * rx;
    const dy = rnd() * h * (1 - (dx / rx) ** 2);
    out.push({ x: cx + dx, y: cy - 4 - dy, a: rnd() * Math.PI });
  }
  return out;
}

function Szkielko({ cx, cy, rx }: { cx: number; cy: number; rx: number }) {
  return <path d={`M${cx - rx - 14},${cy - 6} Q${cx},${cy + 26} ${cx + rx + 14},${cy - 6}`} fill="rgba(220,230,255,0.08)" stroke={C.szklo} strokeWidth={2.2} strokeLinecap="round" />;
}

function Opilek({ d, kolor = KOL_FE }: { d: Drobina; kolor?: string }) {
  const dx = Math.cos(d.a) * 5;
  const dy = Math.sin(d.a) * 5;
  return <line x1={d.x - dx} y1={d.y - dy} x2={d.x + dx} y2={d.y + dy} stroke={kolor} strokeWidth={3} strokeLinecap="round" />;
}

function Magnes({ x, y }: { x: number; y: number }) {
  // magnes podkowiasty biegunami w dół; bieguny na wysokości y
  return (
    <g>
      <path d={`M${x - 34},${y - 6} L${x - 34},${y - 70} A34,34 0 0 1 ${x + 34},${y - 70} L${x + 34},${y - 6} L${x + 14},${y - 6} L${x + 14},${y - 70} A14,14 0 0 0 ${x - 14},${y - 70} L${x - 14},${y - 6} Z`} fill="#c8566b" stroke="rgba(13,12,24,0.5)" strokeWidth={1.5} />
      <rect x={x - 34} y={y - 22} width={20} height={20} fill={C.metal} />
      <rect x={x + 14} y={y - 22} width={20} height={20} fill={C.metal} />
    </g>
  );
}

/* ───────────────────────── lupa (model drobinowy) ───────────────────────── */

const LX = 468;
const LY = 300;
const LR = 104;

function Lupa({ zwiazek }: { zwiazek: boolean }) {
  const r = 13;
  const d = 29;
  const atomy: { x: number; y: number; el: string }[] = [];
  if (zwiazek) {
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 5; j++) {
        const x = LX + (i - 2) * d;
        const y = LY + (j - 2) * d - 6;
        if (Math.hypot(x - LX, y - LY + 6) < LR - 18) atomy.push({ x, y, el: (i + j) % 2 === 0 ? "Fe" : "S" });
      }
  } else {
    // ziarno żelaza (lewo-góra) i ziarno siarki (prawo-dół) – osobno
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) atomy.push({ x: LX - 52 + i * d, y: LY - 52 + j * d, el: "Fe" });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) atomy.push({ x: LX + 6 + i * d - (j % 2) * 6, y: LY + 2 + j * d, el: "S" });
  }
  return (
    <SvgPart id="lupa" anchor={[LX + LR * 0.72, LY - LR * 0.72]}>
      <circle cx={LX} cy={LY} r={LR} fill="rgba(13,12,24,0.75)" stroke={C.muted} strokeWidth={3} />
      {atomy.map((a, i) => (
        <Atom key={i} x={a.x} y={a.y} el={a.el} r={r} />
      ))}
      <line x1={LX - LR * 0.71} y1={LY + LR * 0.71} x2={LX - LR * 0.71 - 34} y2={LY + LR * 0.71 + 34} stroke={C.muted} strokeWidth={9} strokeLinecap="round" />
      <text x={LX} y={LY + LR + 34} textAnchor="middle" fontSize={FS.small} fill={zwiazek ? C.accent : C.muted} fontFamily={FONT}>
        {zwiazek ? "FeS: Fe : S = 1 : 1" : "osobne ziarna Fe i S"}
      </text>
    </SvgPart>
  );
}

/* ───────────────────────── etapy ───────────────────────── */

function Naglowek({ tytul, opis, mocny = false }: { tytul: string; opis: string; mocny?: boolean }) {
  return (
    <>
      <text x={24} y={44} fontSize={FS.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {tytul}
      </text>
      <text x={24} y={80} fontSize={FS.small} fontWeight={mocny ? 600 : 400} fill={mocny ? C.accent : C.muted} fontFamily={FONT}>
        {opis}
      </text>
    </>
  );
}

function Skladniki({ lupa }: { lupa: boolean }) {
  const fe = useMemo(() => kopczyk(3, 60, 100, 330, 62, 30), []);
  const s = useMemo(() => kopczyk(5, 70, 262, 330, 62, 30), []);
  return (
    <>
      <Naglowek tytul="1. Składniki" opis="szare opiłki żelaza i żółta siarka w proszku" />
      <SvgPart id="zelazo" anchor={[100, 270]}>
        <Szkielko cx={100} cy={330} rx={62} />
        {fe.map((d, i) => (
          <Opilek key={i} d={d} />
        ))}
        <text x={100} y={390} textAnchor="middle" fontSize={FS.txt} fill={C.text} fontFamily={FONT}>
          żelazo
        </text>
      </SvgPart>
      <SvgPart id="siarka" anchor={[262, 270]}>
        <Szkielko cx={262} cy={330} rx={62} />
        {s.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={3.4} fill={KOL_S} />
        ))}
        <text x={262} y={390} textAnchor="middle" fontSize={FS.txt} fill={C.text} fontFamily={FONT}>
          siarka
        </text>
      </SvgPart>
      {lupa && <Lupa zwiazek={false} />}
    </>
  );
}

function Mieszanina({ magnes, lupa, anim }: { magnes: boolean; lupa: boolean; anim: boolean }) {
  const cx = 190;
  const cy = 420;
  const fe = useMemo(() => kopczyk(7, 70, cx, cy, 92, 40), []);
  const s = useMemo(() => kopczyk(11, 80, cx, cy, 92, 40), []);
  const cel = useMemo(() => {
    const rnd = seeded(19);
    return fe.map((_, i) => {
      const lewy = i % 2 === 0;
      return { x: cx + (lewy ? -24 : 24) + (rnd() * 2 - 1) * 12, y: 236 + rnd() * 30, a: Math.PI / 2 + (rnd() - 0.5) * 0.8 };
    });
  }, [fe]);
  const [t] = useTween([magnes ? 1 : 0], 2.4, anim) as [number];
  const yM = lerp(110, 232, clamp(t / 0.45, 0, 1));
  const k = clamp((t - 0.45) / 0.55, 0, 1);
  const pokazMagnes = t > 0.01;
  return (
    <>
      <Naglowek
        tytul="2. Mieszanina"
        opis={t > 0.95 ? "magnes przyciąga żelazo, siarka zostaje" : "w kupce widać oba składniki"}
        mocny={t > 0.95}
      />
      <SvgPart id="mieszanina" anchor={[cx - 110, cy - 16]}>
        <Szkielko cx={cx} cy={cy} rx={92} />
      </SvgPart>
      <SvgPart id="siarka">
        {s.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={3.4} fill={KOL_S} />
        ))}
      </SvgPart>
      <SvgPart id="zelazo">
        {fe.map((d, i) => {
          const c = cel[i]!;
          // każdy opiłek rusza z małym opóźnieniem – bliższe szybciej
          const kk = clamp(k * 1.4 - (i % 7) * 0.06, 0, 1);
          return <Opilek key={i} d={{ x: lerp(d.x, c.x, kk), y: lerp(d.y, c.y, kk), a: lerp(d.a, c.a, kk) }} />;
        })}
      </SvgPart>
      {pokazMagnes && (
        <SvgPart id="magnes" anchor={[cx + 64, yM - 70]}>
          <Magnes x={cx} y={yM} />
        </SvgPart>
      )}
      {lupa && <Lupa zwiazek={false} />}
    </>
  );
}

function Ogrzewanie({ lupa, gotowe }: { lupa: boolean; gotowe: boolean }) {
  const scene = useScene();
  const play = usePlay(`ogrzewanie|${scene.step}`, DUR, scene.motion > 0);
  const t = play.faza === "idle" ? (gotowe ? 1 : 0) : play.t / DUR;
  const x0 = 150;
  const x1 = 210;
  const yTop = 120;
  const yDno = 430;
  const yMiesz = 240;
  const front = t < 0.2 ? lerp(yDno, yDno - 36, t / 0.2) : lerp(yDno - 36, yMiesz, clamp((t - 0.2) / 0.7, 0, 1));
  const zar = t > 0.02 && t < 0.97;
  const palnikX = t < 0.22 ? 0 : lerp(0, 120, clamp((t - 0.22) / 0.12, 0, 1));
  const plomien = t > 0.01 && t < 0.3;
  const drob = useMemo(() => {
    const rnd = seeded(29);
    return Array.from({ length: 120 }, () => ({ x: x0 + 6 + rnd() * (x1 - x0 - 12), y: yMiesz + 6 + rnd() * (yDno - yMiesz - 10), fe: rnd() < 0.5, a: rnd() * Math.PI }));
  }, []);
  const opis =
    t <= 0
      ? "mieszanina żelaza i siarki w probówce"
      : t < 0.22
        ? "ogrzewamy dno probówki"
        : t < 0.95
          ? "palnik odsunięty – żarzenie idzie dalej samo"
          : "powstało szaroczarne ciało stałe";
  const ksztalt = `M${x0},${yTop} L${x0},${yDno - 20} Q${x0},${yDno + 10} ${(x0 + x1) / 2},${yDno + 10} Q${x1},${yDno + 10} ${x1},${yDno - 20} L${x1},${yTop}`;
  return (
    <>
      <Naglowek tytul="3. Ogrzewanie" opis={opis} mocny={t >= 0.22} />
      <defs>
        <clipPath id="zs-probowka">
          <path d={`${ksztalt} Z`} />
        </clipPath>
      </defs>
      {/* statyw z łapą */}
      <rect x={40} y={yTop - 20} width={10} height={424} rx={4} fill={C.metal} opacity={0.4} />
      <rect x={14} y={520} width={106} height={12} rx={5} fill={C.metal} opacity={0.4} />
      <rect x={50} y={yTop + 24} width={x0 - 46} height={12} rx={5} fill={C.metal} opacity={0.6} />
      <SvgPart id="mieszanina" anchor={[x0 - 22, yMiesz + 40]}>
        <g clipPath="url(#zs-probowka)">
          <rect x={x0} y={yMiesz} width={x1 - x0} height={yDno - yMiesz + 12} fill="rgba(160,150,120,0.25)" />
          {drob.map((d, i) =>
            d.fe ? <Opilek key={i} d={d} /> : <circle key={i} cx={d.x} cy={d.y} r={3} fill={KOL_S} />,
          )}
        </g>
      </SvgPart>
      <SvgPart id="siarczek" anchor={[x1 + 24, Math.min(yDno - 20, front + 40)]}>
        <g clipPath="url(#zs-probowka)">
          <rect x={x0} y={front} width={x1 - x0} height={Math.max(0, yDno + 12 - front)} fill={KOL_FES} />
          {zar && (
            <>
              <rect x={x0} y={front - 8} width={x1 - x0} height={22} fill={C.hot} opacity={0.85} />
              <rect x={x0} y={front - 16} width={x1 - x0} height={10} fill={C.hot} opacity={0.35} />
            </>
          )}
        </g>
      </SvgPart>
      <SvgPart id="probowka" anchor={[x0 - 22, yTop + 30]}>
        <path d={ksztalt} fill="none" stroke={C.szklo} strokeWidth={2.6} strokeLinejoin="round" />
      </SvgPart>
      <g transform={`translate(${palnikX} 0)`}>
        <SvgPart id="palnik" anchor={[(x0 + x1) / 2 + 44, 500]}>
          {plomien && <path d={`M${(x0 + x1) / 2 - 12},${470} Q${(x0 + x1) / 2},${430} ${(x0 + x1) / 2 + 12},${470} Z`} fill={C.minus} opacity={0.75} />}
          <rect x={(x0 + x1) / 2 - 13} y={470} width={26} height={44} rx={4} fill={C.metal} />
          <rect x={(x0 + x1) / 2 - 34} y={512} width={68} height={12} rx={5} fill={C.metal} opacity={0.75} />
        </SvgPart>
      </g>
      {lupa && <Lupa zwiazek={t > 0.6} />}
      <Guzik x={350} y={470} w={230} h={60} label={napisGuzika(play.faza, gotowe ? "Ogrzewaj od nowa" : "Ogrzewaj", "Od nowa")} onClick={play.toggle} />
    </>
  );
}

function Produkt({ magnes, lupa, anim }: { magnes: boolean; lupa: boolean; anim: boolean }) {
  const cx = 190;
  const cy = 420;
  const [t] = useTween([magnes ? 1 : 0], 2.4, anim) as [number];
  const yM = lerp(110, 290, clamp(t / 0.6, 0, 1));
  const bryla = `M${cx - 70},${cy - 4} L${cx - 58},${cy - 34} L${cx - 20},${cy - 46} L${cx + 18},${cy - 40} L${cx + 52},${cy - 50} L${cx + 72},${cy - 20} L${cx + 66},${cy - 2} Z`;
  return (
    <>
      <Naglowek tytul="4. Produkt" opis={t > 0.95 ? "magnes niczego nie przyciąga" : "szaroczarna, krucha bryłka"} mocny={t > 0.95} />
      <Szkielko cx={cx} cy={cy} rx={92} />
      <SvgPart id="siarczek" anchor={[cx + 84, cy - 52]}>
        <path d={bryla} fill={KOL_FES} stroke="#6b6e7e" strokeWidth={2} strokeLinejoin="round" />
        <path d={`M${cx - 40},${cy - 30} L${cx - 6},${cy - 36}`} stroke="#8a7a5a" strokeWidth={2} opacity={0.6} />
        <text x={cx} y={cy + 52} textAnchor="middle" fontSize={FS.txt} fill={C.text} fontFamily={FONT}>
          siarczek żelaza(II), FeS
        </text>
      </SvgPart>
      {t > 0.01 && (
        <SvgPart id="magnes" anchor={[cx + 64, yM - 70]}>
          <Magnes x={cx} y={yM} />
        </SvgPart>
      )}
      {lupa && <Lupa zwiazek />}
    </>
  );
}

export default function ZelazoISiarka() {
  const scene = useScene();
  const etapIn = String(useSceneValue("etap", "mieszanina"));
  const magnes = !!useSceneValue("magnes", false);
  const lupa = useSceneValue<boolean>("lupa", true) !== false;
  const gotowe = !!useSceneValue("gotowe", false);
  const anim = scene.motion > 0;
  const etap = ["skladniki", "mieszanina", "ogrzewanie", "produkt"].includes(etapIn) ? etapIn : "mieszanina";
  const opis: Record<string, string> = {
    skladniki: "Opiłki żelaza i siarka w proszku na dwóch szkiełkach.",
    mieszanina: magnes ? "Magnes przyciąga opiłki żelaza z mieszaniny, siarka zostaje." : "Mieszanina żelaza i siarki.",
    ogrzewanie: "Mieszanina żelaza i siarki ogrzewana w probówce.",
    produkt: "Siarczek żelaza(II) – magnes go nie przyciąga.",
  };
  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis[etap]}>
      {etap === "skladniki" && <Skladniki lupa={lupa} />}
      {etap === "mieszanina" && <Mieszanina magnes={magnes} lupa={lupa} anim={anim} />}
      {etap === "ogrzewanie" && <Ogrzewanie lupa={lupa} gotowe={gotowe} />}
      {etap === "produkt" && <Produkt magnes={magnes} lupa={lupa} anim={anim} />}
    </SvgStage>
  );
}
