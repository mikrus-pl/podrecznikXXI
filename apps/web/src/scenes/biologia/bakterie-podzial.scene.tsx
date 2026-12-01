// zespół: b5
/**
 * Bakterie: kształty, podział komórki i przetrwalnik (2D, SVG) – trzy widoki jednej sceny (`widok`):
 *
 *  "ksztalty"     – cztery kształty komórek bakterii: ziarniaki (pojedynczo, w parach, w łańcuszkach i gronach),
 *                   pałeczki (niektóre z wicią), przecinkowce i krętki (spiralne).
 *  "podzial"      – u góry jedna komórka w czasie jednego podziału (20 min): rośnie, DNA się podwaja, komórka
 *                   przewęża się i rozdziela na dwie. U dołu – ile komórek jest po danym czasie: co 20 minut
 *                   dwa razy więcej (1, 2, 4 … 64 po 120 min; tak dzieli się np. pałeczka okrężnicy w najlepszych
 *                   warunkach). Suwak `minuty` (0–120) i przycisk w scenie: odtwarzaj / pauza / od nowa
 *                   (minuta co 70 ms; przy ograniczeniu ruchu przycisk od razu przenosi na koniec).
 *  "przetrwalnik" – laseczka w dobrych warunkach (woda, ciepło, pokarm) i w złych (susza, mróz, brak pokarmu):
 *                   w złych warunkach w komórce powstaje przetrwalnik z grubą osłoną, a reszta komórki zanika;
 *                   gdy warunki znów są dobre, z przetrwalnika wyrasta nowa komórka (przejście ok. 1,2 s, CSS).
 * Proporcje i kolory umowne: kolor bakterii (błękit) i DNA (róż) jak w `biologia/bakteria-a-wirus`.
 *
 * Elementy (id → YAML `parts`):
 *   ksztalty: "ziarniaki", "paleczki", "przecinkowce", "kretki";
 *   podzial: "komorka", "dna", "przewezenie", "licznik";
 *   przetrwalnik: "warunki", "komorka", "przetrwalnik".
 * Stan (`params` / `state` / `controls`):
 *   widok   ("podzial") – "ksztalty" | "podzial" | "przetrwalnik",
 *   minuty  (0)         – 0…120 (najlepiej jako suwak w `controls` – przycisk w scenie go przesuwa),
 *   warunki ("dobre")   – "dobre" | "zle".
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp } from "./svg-wspolne";
import { Guzik, Napis } from "./kosc-laboratorium-wspolne";

const KOL = {
  bakteria: "#7fb6e0",
  sciana: "#cfe6f5",
  dna: B.pink,
  przetrwalnik: B.sun,
  woda: B.cyan,
  susza: "#a0825a",
} as const;

/* ───────────── kształty ───────────── */

function Kulka({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={KOL.bakteria} fillOpacity={0.55} stroke={KOL.sciana} strokeWidth={2} />;
}

function Pret({ x, y, rot, l = 54, w = 18, wic = false }: { x: number; y: number; rot: number; l?: number; w?: number; wic?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {wic && <path d={`M ${l / 2} 0 q 10 -8 20 0 t 20 0 t 20 0`} fill="none" stroke={B.muted} strokeWidth={1.6} />}
      <rect x={-l / 2} y={-w / 2} width={l} height={w} rx={w / 2} fill={KOL.bakteria} fillOpacity={0.55} stroke={KOL.sciana} strokeWidth={2} />
    </g>
  );
}

function Przecinek({ x, y, rot }: { x: number; y: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M 24 -2 q 10 -8 22 -4" fill="none" stroke={B.muted} strokeWidth={1.6} />
      <path d="M -26 6 C -18 -14, 14 -18, 26 -6 C 20 -2, 10 -4, 0 0 C -10 4, -18 12, -26 6 Z" fill={KOL.bakteria} fillOpacity={0.55} stroke={KOL.sciana} strokeWidth={2} />
    </g>
  );
}

function Kretek({ x, y, rot }: { x: number; y: number; rot: number }) {
  const d = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    return `${i ? "L" : "M"} ${(-70 + 140 * t).toFixed(1)} ${(9 * Math.sin(t * Math.PI * 8)).toFixed(1)}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={d} fill="none" stroke={KOL.sciana} strokeWidth={9} strokeLinecap="round" />
      <path d={d} fill="none" stroke={KOL.bakteria} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
}

function Panel({ id, x, y, nazwa, przyklad, children }: { id: string; x: number; y: number; nazwa: string; przyklad: string; children: ReactNode }) {
  return (
    <SvgPart id={id} anchor={[x + 26, y + 26]}>
      <rect x={x} y={y} width={286} height={282} rx={16} fill={B.panel} stroke={B.line} />
      <g>{children}</g>
      <Napis x={x + 143} y={y + 234} anchor="middle" color={B.text} size={25} weight={700}>
        {nazwa}
      </Napis>
      <Napis x={x + 143} y={y + 264} anchor="middle" size={21}>
        {przyklad}
      </Napis>
    </SvgPart>
  );
}

function Ksztalty() {
  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label="Kształty bakterii: ziarniaki, pałeczki, przecinkowce i krętki.">
      <Panel id="ziarniaki" x={8} y={8} nazwa="ziarniaki" przyklad="kuliste, np. paciorkowce">
        <Kulka x={60} y={70} />
        <Kulka x={96} y={62} />
        <Kulka x={119} y={62} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Kulka key={i} x={160 + i * 22} y={66 + 8 * Math.sin(i)} />
        ))}
        {[
          [80, 150],
          [102, 146],
          [92, 128],
          [114, 128],
          [70, 130],
          [124, 150],
          [102, 168],
          [80, 172],
        ].map(([x, y], i) => (
          <Kulka key={i} x={x!} y={y!} />
        ))}
        <Kulka x={200} y={150} />
        <Kulka x={222} y={150} />
        <Kulka x={240} y={120} />
      </Panel>
      <Panel id="paleczki" x={306} y={8} nazwa="pałeczki" przyklad="wydłużone, np. salmonella">
        <Pret x={380} y={76} rot={-20} wic />
        <Pret x={470} y={70} rot={15} />
        <Pret x={400} y={146} rot={8} />
        <Pret x={496} y={150} rot={-30} l={46} />
        <Pret x={530} y={96} rot={70} l={40} />
      </Panel>
      <Panel id="przecinkowce" x={8} y={308} nazwa="przecinkowce" przyklad="wygięte jak przecinek">
        <Przecinek x={84} y={380} rot={-10} />
        <Przecinek x={190} y={372} rot={20} />
        <Przecinek x={110} y={456} rot={8} />
        <Przecinek x={210} y={450} rot={-28} />
      </Panel>
      <Panel id="kretki" x={306} y={308} nazwa="krętki" przyklad="spiralne, np. bakterie boreliozy">
        <Kretek x={450} y={372} rot={-8} />
        <Kretek x={430} y={448} rot={10} />
      </Panel>
    </SvgStage>
  );
}

/* ───────────── podział ───────────── */

const FAZY = [
  { od: 0, tekst: "komórka rośnie" },
  { od: 0.35, tekst: "DNA się podwaja" },
  { od: 0.6, tekst: "komórka się przewęża" },
  { od: 0.9, tekst: "dwie komórki potomne" },
];

/** Pętla DNA (zwinięta nić) – środek (x, y). */
function Petla({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      d={`M ${x - 26 * s} ${y} C ${x - 26 * s} ${y - 16 * s}, ${x + 6 * s} ${y - 18 * s}, ${x + 10 * s} ${y - 4 * s} C ${x + 14 * s} ${y + 12 * s}, ${x - 18 * s} ${y + 16 * s}, ${x - 10 * s} ${y + 2 * s} C ${x - 4 * s} ${y - 8 * s}, ${x + 24 * s} ${y - 10 * s}, ${x + 26 * s} ${y + 4 * s}`}
      fill="none"
      stroke={KOL.dna}
      strokeWidth={3}
      strokeLinecap="round"
    />
  );
}

function JednaKomorka({ p }: { p: number }) {
  const cy = 128;
  const cx = 300;
  const L = p < 0.6 ? lerp(150, 220, clamp(p / 0.6, 0, 1)) : 220;
  const H = 70;
  // przewężenie: 0 (brak) → 1 (pełny podział)
  const w = clamp((p - 0.6) / 0.3, 0, 1);
  const rozstep = p >= 0.9 ? lerp(0, 26, clamp((p - 0.9) / 0.1, 0, 1)) : 0;
  const dwaDna = p >= 0.35;
  const rozsun = dwaDna ? lerp(0, 52, clamp((p - 0.35) / 0.25, 0, 1)) : 0;
  const talia = H / 2 - (H / 2) * w;
  const x0 = cx - L / 2;
  const x1 = cx + L / 2;
  const r = H / 2;
  const kontur =
    w < 0.98
      ? `M ${x0 + r} ${cy - r} L ${cx - 30} ${cy - r} Q ${cx} ${cy - talia} ${cx + 30} ${cy - r} L ${x1 - r} ${cy - r} A ${r} ${r} 0 0 1 ${x1 - r} ${cy + r} L ${cx + 30} ${cy + r} Q ${cx} ${cy + talia} ${cx - 30} ${cy + r} L ${x0 + r} ${cy + r} A ${r} ${r} 0 0 1 ${x0 + r} ${cy - r} Z`
      : "";
  return (
    <g>
      <SvgPart id="komorka" anchor={[cx - L / 2 - 6, cy - 46]}>
        {w < 0.98 ? (
          <path d={kontur} fill={KOL.bakteria} fillOpacity={0.5} stroke={KOL.sciana} strokeWidth={3} />
        ) : (
          [-1, 1].map((s) => (
            <rect key={s} x={s < 0 ? x0 - rozstep : cx + 2 + rozstep} y={cy - r} width={L / 2 - 2} height={H} rx={r} fill={KOL.bakteria} fillOpacity={0.5} stroke={KOL.sciana} strokeWidth={3} />
          ))
        )}
      </SvgPart>
      <SvgPart id="dna" anchor={[cx, cy + 50]}>
        {dwaDna ? (
          <>
            <Petla x={cx - rozsun - (w >= 0.98 ? rozstep : 0)} y={cy} s={0.8} />
            <Petla x={cx + rozsun + (w >= 0.98 ? rozstep : 0)} y={cy} s={0.8} />
          </>
        ) : (
          <Petla x={cx} y={cy} />
        )}
      </SvgPart>
      <SvgPart id="przewezenie" anchor={[cx, cy - 52]}>
        <line x1={cx} y1={cy - r - 14} x2={cx} y2={cy - r + 2} stroke={w > 0 ? B.accent : "transparent"} strokeWidth={3} strokeLinecap="round" />
        <line x1={cx} y1={cy + r + 14} x2={cx} y2={cy + r - 2} stroke={w > 0 ? B.accent : "transparent"} strokeWidth={3} strokeLinecap="round" />
        <rect x={cx - 34} y={cy - r - 18} width={68} height={H + 36} fill="transparent" />
      </SvgPart>
    </g>
  );
}

/** Mała pałeczka w „hodowli” na dole. */
function Mala({ x, y, rot }: { x: number; y: number; rot: number }) {
  return <rect x={x - 11} y={y - 4.5} width={22} height={9} rx={4.5} transform={`rotate(${rot} ${x} ${y})`} fill={KOL.bakteria} fillOpacity={0.75} stroke={KOL.sciana} strokeWidth={1.2} />;
}

function Podzial() {
  const scene = useScene();
  const minutyRaw = Number(useSceneValue("minuty", 0));
  const minuty = clamp(Math.round(Number.isFinite(minutyRaw) ? minutyRaw : 0), 0, 120);
  const ruch = scene.motion > 0;
  const [gra, setGra] = useState<{ krok: number; on: boolean }>({ krok: scene.step, on: false });
  if (gra.krok !== scene.step) setGra({ krok: scene.step, on: false });
  const gramy = gra.krok === scene.step && gra.on;

  // odtwarzanie: interwał zależy tylko od „gramy” – bieżącą wartość i setValue czytamy z refów
  const biezaca = useRef(minuty);
  biezaca.current = minuty;
  const ustaw = useRef(scene.setValue);
  ustaw.current = scene.setValue;
  useEffect(() => {
    if (!gramy) return;
    const id = window.setInterval(() => {
      const v = biezaca.current;
      if (v >= 120) {
        setGra((g) => ({ ...g, on: false }));
        return;
      }
      ustaw.current("minuty", v + 1);
    }, 70);
    return () => window.clearInterval(id);
  }, [gramy]);

  const przycisk = () => {
    if (gramy) return setGra({ krok: scene.step, on: false });
    if (!ruch) {
      scene.setValue("minuty", 120);
      return;
    }
    if (minuty >= 120) scene.setValue("minuty", 0);
    setGra({ krok: scene.step, on: true });
  };
  const napis = gramy ? "Pauza" : minuty >= 120 ? "Od nowa" : "Odtwarzaj";

  const podzialy = Math.floor(minuty / 20);
  const ile = 2 ** podzialy;
  // pełna wielokrotność 20 min (poza zerem) = podział właśnie się skończył – u góry dwie komórki potomne
  const p = minuty > 0 && minuty % 20 === 0 ? 0.999 : (minuty % 20) / 20;
  const faza = [...FAZY].reverse().find((f) => p >= f.od)!;

  // hodowla: 8 × 8 miejsc w okręgu
  const miejsca = Array.from({ length: 64 }, (_, i) => {
    const c = i % 8;
    const r = Math.floor(i / 8);
    return { x: 209 + c * 28 + (r % 2) * 8, y: 310 + r * 21, rot: ((i * 47) % 60) - 30 };
  });
  // kolejność wypełniania od środka – kolonia rośnie z jednego miejsca
  const kolejnosc = [...miejsca].sort((a, b) => Math.hypot(a.x - 311, a.y - 384) - Math.hypot(b.x - 311, b.y - 384));

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`Po ${minuty} minutach: ${ile} bakterii. Etap podziału: ${faza.tekst}.`}>
      <rect x={8} y={8} width={584} height={244} rx={16} fill={B.panel} stroke={B.line} pointerEvents="none" />
      <Napis x={24} y={44} color={B.muted} size={22}>
        Jeden podział (ok. 20 minut)
      </Napis>
      <Napis x={576} y={44} anchor="end" color={B.accent} size={22} weight={700}>
        {faza.tekst}
      </Napis>
      <JednaKomorka p={p} />
      <g pointerEvents="none">
        <rect x={40} y={222} width={520} height={8} rx={4} fill="rgba(255,255,255,0.08)" />
        <rect x={40} y={222} width={520 * p} height={8} rx={4} fill={B.accent} fillOpacity={0.7} />
      </g>

      <SvgPart id="licznik" anchor={[40, 300]}>
        <circle cx={311} cy={384} r={138} fill="rgba(255,255,255,0.03)" stroke={B.line} strokeWidth={2} />
        {kolejnosc.slice(0, ile).map((m, i) => (
          <Mala key={i} x={m.x} y={m.y} rot={m.rot} />
        ))}
        <rect x={20} y={268} width={150} height={120} fill="transparent" />
        <Napis x={24} y={296} size={22}>
          Czas
        </Napis>
        <Napis x={24} y={330} color={B.text} size={30} weight={700}>
          {`${minuty} min`}
        </Napis>
        <Napis x={24} y={372} size={22}>
          Bakterii
        </Napis>
        <Napis x={24} y={406} color={B.accent} size={30} weight={700}>
          {String(ile)}
        </Napis>
      </SvgPart>
      <Guzik x={404} y={530} w={180} h={58} label={napis} onClick={przycisk} />
      <Napis x={24} y={566} size={21}>
        {`podziałów: ${podzialy}`}
      </Napis>
    </SvgStage>
  );
}

/* ───────────── przetrwalnik ───────────── */

function Przetrwalnik() {
  const scene = useScene();
  const warunki = useSceneValue<string>("warunki", "dobre") === "zle" ? "zle" : "dobre";
  const zle = warunki === "zle";
  const tr = scene.motion > 0 ? "all 1.2s ease" : "none";
  const cx = 290;
  const cy = 290;
  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={zle ? "Złe warunki: w komórce powstał przetrwalnik z grubą osłoną." : "Dobre warunki: bakteria żyje i dzieli się."}>
      <SvgPart id="warunki" anchor={[30, 40]}>
        <rect x={8} y={8} width={584} height={110} rx={16} fill={B.panel} stroke={B.line} />
        <Napis x={300} y={52} anchor="middle" color={zle ? KOL.susza : KOL.woda} size={26} weight={700}>
          {zle ? "Złe warunki" : "Dobre warunki"}
        </Napis>
        <Napis x={300} y={88} anchor="middle" size={22}>
          {zle ? "susza, mróz albo brak pokarmu" : "woda, ciepło i pokarm"}
        </Napis>
      </SvgPart>
      {/* otoczenie: krople albo spękana ziemia */}
      <g pointerEvents="none">
        {[
          [70, 200],
          [120, 400],
          [530, 190],
          [480, 380],
          [70, 520],
          [540, 520],
        ].map(([x, y], i) => (
          <path key={i} d={`M ${x} ${y! - 14} C ${x! + 10} ${y! - 2}, ${x! + 9} ${y! + 10}, ${x} ${y! + 10} C ${x! - 9} ${y! + 10}, ${x! - 10} ${y! - 2}, ${x} ${y! - 14} Z`} fill={KOL.woda} fillOpacity={zle ? 0 : 0.5} style={{ transition: tr }} />
        ))}
        <path d="M 40 584 L 90 546 L 70 510 M 90 546 L 150 566 M 450 588 L 500 552 L 560 562 M 500 552 L 508 512 M 220 592 L 260 566 L 320 584" fill="none" stroke={KOL.susza} strokeWidth={3} strokeOpacity={zle ? 0.8 : 0} style={{ transition: tr }} />
      </g>
      <SvgPart id="komorka" anchor={[cx - 150, cy - 70]}>
        <rect
          x={cx - 140}
          y={cy - 52}
          width={280}
          height={104}
          rx={52}
          fill={KOL.bakteria}
          fillOpacity={zle ? 0.06 : 0.5}
          stroke={KOL.sciana}
          strokeWidth={3}
          strokeOpacity={zle ? 0.35 : 1}
          strokeDasharray={zle ? "10 10" : "none"}
          style={{ transition: tr }}
        />
        <g style={{ opacity: zle ? 0 : 1, transition: tr }}>
          <Petla x={cx - 40} y={cy} s={1.1} />
        </g>
      </SvgPart>
      <SvgPart id="przetrwalnik" anchor={[cx + 70, cy + 70]}>
        <ellipse cx={cx + 70} cy={cy} rx={zle ? 46 : 0} ry={zle ? 34 : 0} fill="#3a3324" stroke={KOL.przetrwalnik} strokeWidth={9} style={{ transition: tr }} />
        <g style={{ opacity: zle ? 1 : 0, transition: tr }}>
          <Petla x={cx + 70} y={cy} s={0.55} />
        </g>
      </SvgPart>
      <Napis x={300} y={440} anchor="middle" size={22} color={zle ? KOL.przetrwalnik : B.muted}>
        {zle ? "przetrwalnik: gruba osłona, w środku DNA" : "laseczka – żywa komórka, która rośnie i się dzieli"}
      </Napis>
    </SvgStage>
  );
}

export default function BakteriePodzial() {
  const widok = useSceneValue<string>("widok", "podzial");
  if (widok === "ksztalty") return <Ksztalty />;
  if (widok === "przetrwalnik") return <Przetrwalnik />;
  return <Podzial />;
}
