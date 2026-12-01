// zespół: b78
/**
 * Poziomy różnorodności biologicznej (2D, SVG) – biologia kl. VIII, lekcja „Różnorodność biologiczna i jej poziomy”.
 * Trzy widoki (`poziom`), każdy uczy jednej rzeczy:
 *
 *  "genetyczna"   – pole ziemniaków: 16 roślin JEDNEGO gatunku. Pole „różne odmiany” ma cztery odmiany
 *                   (różna barwa kwiatów i liści = różne allele), z których dwie są odporne na zarazę
 *                   ziemniaka; pole „jedna odmiana” ma 16 jednakowych roślin wrażliwej odmiany. Przełącznik
 *                   `zaraza` atakuje pole: na polu różnorodnym przeżywa połowa roślin (8 z 16), na jednolitym –
 *                   żadna. Mechanizm z lekcji: różnorodność genetyczna zwiększa szansę, że część populacji
 *                   przetrwa zmianę warunków (Irlandia 1845–1849 – uprawa niemal jednej odmiany).
 *  "gatunkowa"    – dwa jednakowe kawałki terenu: często koszony trawnik (trawa i mniszek – 2 gatunki) i łąka
 *                   kwietna (trawa i 7 gatunków kwiatów oraz 3 gatunki owadów = 11 gatunków; liczby umowne).
 *  "ekosystemowa" – krajobraz z góry: las, łąka, rzeka, jezioro, torfowisko i pole uprawne – różne ekosystemy,
 *                   w każdym inne warunki i inne gatunki.
 *
 * Elementy (id → YAML `parts`):
 *   genetyczna:   "rosliny", "zaraza", "licznik";
 *   gatunkowa:    "trawnik", "laka-kwietna", "zapylacze";
 *   ekosystemowa: "las", "laka", "rzeka", "jezioro", "torfowisko", "pole".
 * Wybranie elementu z innego widoku samo przełącza widok (a wybranie zarazy – włącza ją).
 * Stan (`state` / `controls` / `params`):
 *   poziom ("genetyczna") – "genetyczna" | "gatunkowa" | "ekosystemowa",
 *   pole   ("rozne")      – "rozne" | "jednakowe" (widok genetyczny),
 *   zaraza (false)        – choroba atakuje pole (widok genetyczny).
 * Rysunki są schematyczne; liczby roślin, gatunków i proporcje terenu są umowne.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { HALO, useSyncOnSelect } from "./bariery-ochronne-wspolne";
import { Napis } from "./kosc-laboratorium-wspolne";
import { B, FONT } from "./svg-wspolne";

const W = 600;
const H = 600;
const FT = 23;

const GEN = new Set(["rosliny", "zaraza", "licznik"]);
const GAT = new Set(["trawnik", "laka-kwietna", "zapylacze"]);
const EKO = new Set(["las", "laka", "rzeka", "jezioro", "torfowisko", "pole"]);

const NAGLOWEK: Record<string, [string, string]> = {
  genetyczna: ["Różnorodność genetyczna", "różne allele u osobników jednego gatunku"],
  gatunkowa: ["Różnorodność gatunkowa", "liczba gatunków w jednym miejscu"],
  ekosystemowa: ["Różnorodność ekosystemów", "różne ekosystemy w jednym krajobrazie"],
};

/* ───────────────────────── poziom genetyczny ───────────────────────── */

const ODMIANY = [
  { kwiat: "#f2efe9", lisc: "#6fbf5f", odporna: false },
  { kwiat: B.violet, lisc: "#4f9d58", odporna: true },
  { kwiat: "#ec9ab8", lisc: "#86c46b", odporna: false },
  { kwiat: "#e6d27a", lisc: "#5aa860", odporna: true },
] as const;
const UKLAD = [0, 1, 2, 3, 1, 0, 3, 2, 2, 3, 0, 1, 3, 2, 1, 0];

function Ziemniak({ x, y, odm, chora }: { x: number; y: number; odm: number; chora: boolean }) {
  const o = ODMIANY[odm]!;
  const lisc = chora ? "#7a6a4a" : o.lisc;
  const leaves: [number, number, number][] = [
    [-18, -18, -35],
    [18, -24, 35],
    [-16, -38, -40],
    [16, -44, 40],
    [0, -56, 0],
  ];
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 L0 -54" stroke={chora ? "#6b6250" : "#3f7d45"} strokeWidth={3} />
      {leaves.map(([lx, ly, r], i) => (
        <ellipse key={i} cx={lx} cy={ly + (chora ? 10 : 0)} rx={13} ry={7} transform={`rotate(${chora ? r * 1.8 : r} ${lx} ${ly + (chora ? 10 : 0)})`} fill={lisc} opacity={chora ? 0.75 : 0.95} />
      ))}
      {chora ? (
        [[-14, -10], [12, -18], [-6, -30]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={3} fill="#2f2a22" />)
      ) : (
        <g>
          {[-7, 0, 7].map((fx, i) => (
            <circle key={i} cx={fx} cy={-66 + (i === 1 ? -4 : 0)} r={5.5} fill={o.kwiat} />
          ))}
        </g>
      )}
    </g>
  );
}

function Genetyczna({ pole, zaraza }: { pole: string; zaraza: boolean }) {
  const jedna = pole === "jednakowe";
  const plants: ReactNode[] = [];
  let zyje = 0;
  UKLAD.forEach((u, k) => {
    const odm = jedna ? 0 : u;
    const chora = zaraza && !ODMIANY[odm]!.odporna;
    if (!chora) zyje++;
    const col = k % 4;
    const row = Math.floor(k / 4);
    plants.push(<Ziemniak key={k} x={105 + col * 130} y={196 + row * 84} odm={odm} chora={chora} />);
  });
  const kolor = !zaraza ? B.muted : zyje === 0 ? B.pink : B.accent;

  return (
    <>
      <Napis x={20} y={104} size={FT - 2} color={B.muted}>
        {jedna ? "pole: jedna odmiana (16 jednakowych roślin)" : "pole: cztery odmiany jednego gatunku"}
      </Napis>
      <rect x={30} y={118} width={540} height={352} rx={18} fill="#3a2f22" fillOpacity={0.35} stroke={B.line} pointerEvents="none" />
      <SvgPart id="rosliny" anchor={[54, 142]}>
        {plants}
      </SvgPart>
      <SvgPart id="zaraza" anchor={[566, 100]}>
        {zaraza &&
          Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx={60 + ((i * 97) % 480)} cy={140 + ((i * 53) % 310)} r={2.6} fill="#c9c2b0" opacity={0.55} />
          ))}
      </SvgPart>
      <SvgPart id="licznik" anchor={[40, 516]}>
        <rect x={70} y={490} width={460} height={52} rx={14} fill={B.panel} stroke={B.line} />
        <Napis x={300} y={524} size={FT} anchor="middle" weight={700} color={kolor}>
          {zaraza ? `przetrwało: ${zyje} z 16 roślin` : "zaraza jeszcze nie dotarła"}
        </Napis>
      </SvgPart>
      {!jedna && (
        <g pointerEvents="none">
          {ODMIANY.map((o, i) => (
            <g key={i}>
              <circle cx={44 + i * 140} cy={570} r={8} fill={o.kwiat} />
              <Napis x={58 + i * 140} y={578} size={FT - 2} color={B.muted}>
                {o.odporna ? "odporna" : "wrażliwa"}
              </Napis>
            </g>
          ))}
        </g>
      )}
    </>
  );
}

/* ───────────────────────── poziom gatunkowy ───────────────────────── */

function Kwiat({ x, y, c, r = 6, srodek = "#e6c84f" }: { x: number; y: number; c: string; r?: number; srodek?: string }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={450} stroke="#3f7d45" strokeWidth={2} />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={x + Math.cos((a * Math.PI) / 180) * r} cy={y + Math.sin((a * Math.PI) / 180) * r} r={r * 0.75} fill={c} />
      ))}
      <circle cx={x} cy={y} r={r * 0.55} fill={srodek} />
    </g>
  );
}

function Gatunkowa() {
  const top = 120;
  const bottom = 450;
  // trawnik: równe źdźbła jednego gatunku
  const trawnik: ReactNode[] = [];
  for (let i = 0; i < 46; i++) {
    const x = 36 + (i % 23) * 10.5;
    const y = bottom - 6 - Math.floor(i / 23) * 8;
    trawnik.push(<path key={i} d={`M${x} ${y} l2 -22`} stroke="#5aa860" strokeWidth={2.4} strokeLinecap="round" />);
  }
  // łąka: wysokie trawy i osiem gatunków roślin
  const trawy: ReactNode[] = [];
  for (let i = 0; i < 26; i++) {
    const x = 324 + i * 9.7;
    const h = 60 + ((i * 37) % 50);
    trawy.push(<path key={i} d={`M${x} ${bottom} q${(i % 3) - 1} ${-h / 2} ${3 - (i % 5)} ${-h}`} fill="none" stroke="#6fae5f" strokeWidth={2} />);
  }
  return (
    <>
      <SvgPart id="trawnik" anchor={[42, top + 22]}>
        <rect x={22} y={top} width={268} height={bottom - top + 10} rx={16} fill="rgba(255,255,255,0.03)" stroke={B.line} />
        {trawnik}
        {/* jeden mniszek */}
        <g>
          <line x1={210} y1={bottom - 30} x2={210} y2={bottom - 6} stroke="#3f7d45" strokeWidth={2} />
          <circle cx={210} cy={bottom - 32} r={6} fill="#e6c84f" />
        </g>
        <Napis x={156} y={top + 70} size={FT - 1} anchor="middle" color={B.text} weight={700}>
          trawnik
        </Napis>
        <Napis x={156} y={top + 100} size={FT - 3} anchor="middle">
          koszony co tydzień
        </Napis>
      </SvgPart>
      <SvgPart id="laka-kwietna" anchor={[332, top + 22]}>
        <rect x={310} y={top} width={268} height={bottom - top + 10} rx={16} fill="rgba(255,255,255,0.03)" stroke={B.line} />
        {trawy}
        <Kwiat x={346} y={300} c="#e6c84f" srodek="#c9a531" r={7} />
        <Kwiat x={388} y={262} c="#6f8fe6" r={7} />
        <Kwiat x={430} y={318} c="#e2584f" srodek="#2b2230" r={8} />
        <Kwiat x={470} y={276} c="#f2efe9" r={7} />
        <Kwiat x={512} y={306} c="#d8607e" srodek="#d8607e" r={6} />
        {/* dzwonek */}
        <g>
          <line x1={404} y1={360} x2={404} y2={450} stroke="#3f7d45" strokeWidth={2} />
          <path d="M396 360 q8 -18 16 0 z" fill={B.violet} />
        </g>
        {/* krwawnik */}
        <g>
          <line x1={500} y1={370} x2={500} y2={450} stroke="#3f7d45" strokeWidth={2} />
          {[-8, -3, 2, 7].map((d) => (
            <circle key={d} cx={500 + d} cy={366 - Math.abs(d) * 0.4} r={3.2} fill="#f2efe9" />
          ))}
        </g>
        <Napis x={444} y={top + 36} size={FT - 1} anchor="middle" color={B.text} weight={700}>
          łąka kwietna
        </Napis>
        <Napis x={444} y={top + 64} size={FT - 3} anchor="middle">
          koszona raz, dwa razy w roku
        </Napis>
      </SvgPart>
      <SvgPart id="zapylacze" anchor={[560, 200]}>
        {/* motyl */}
        <g transform="translate(470 214)">
          <ellipse cx={-7} cy={0} rx={8} ry={11} fill="#e8a24f" transform="rotate(-20 -7 0)" />
          <ellipse cx={7} cy={0} rx={8} ry={11} fill="#e8a24f" transform="rotate(20 7 0)" />
          <rect x={-1.5} y={-9} width={3} height={18} rx={1.5} fill="#2b2230" />
        </g>
        {/* trzmiel */}
        <g transform="translate(398 226)">
          <ellipse rx={10} ry={7} fill="#e6c84f" />
          <path d="M-3 -7 v14 M4 -6 v12" stroke="#2b2230" strokeWidth={3} />
          <ellipse cx={-2} cy={-9} rx={6} ry={4} fill="#ffffff" opacity={0.5} />
        </g>
        {/* konik polny */}
        <g transform="translate(540 420)">
          <ellipse rx={12} ry={4} fill="#86c46b" />
          <path d="M-4 2 l-8 10 M4 2 l10 9" stroke="#86c46b" strokeWidth={2} />
        </g>
      </SvgPart>
      <rect x={22} y={480} width={556} height={68} rx={14} fill={B.panel} stroke={B.line} pointerEvents="none" />
      <Napis x={156} y={522} size={FT} anchor="middle" weight={700} color={B.muted}>
        2 gatunki
      </Napis>
      <Napis x={444} y={522} size={FT} anchor="middle" weight={700} color={B.accent}>
        11 gatunków
      </Napis>
    </>
  );
}

/* ───────────────────────── poziom ekosystemów ───────────────────────── */

function Podpis({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={FT - 1} fontWeight={700} fill={B.text} fontFamily={FONT} stroke={HALO} strokeWidth={5} paintOrder="stroke" pointerEvents="none">
      {children}
    </text>
  );
}

function Ekosystemowa() {
  const drzewa: ReactNode[] = [];
  for (let i = 0; i < 34; i++) {
    const x = 50 + (i % 7) * 30 + (Math.floor(i / 7) % 2) * 14;
    const y = 132 + Math.floor(i / 7) * 34;
    drzewa.push(<circle key={i} cx={x} cy={y} r={15} fill="#2f6b3c" stroke="#3f8a4d" strokeWidth={2} />);
  }
  return (
    <>
      <rect x={22} y={110} width={556} height={440} rx={18} fill="#2a3a2a" fillOpacity={0.35} stroke={B.line} pointerEvents="none" />
      <SvgPart id="laka" anchor={[272, 516]}>
        <path d="M250 300 L420 300 L440 530 L250 530 Z" fill="#7fc46b" fillOpacity={0.35} />
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={268 + ((i * 41) % 160)} cy={318 + ((i * 29) % 190)} r={3} fill={["#e6c84f", "#f2efe9", B.violet][i % 3]} />
        ))}
        <Podpis x={340} y={486}>łąka</Podpis>
      </SvgPart>
      <SvgPart id="las" anchor={[215, 350]}>
        <path d="M30 116 L250 116 L250 300 L240 380 L30 380 Z" fill="#2f6b3c" fillOpacity={0.35} />
        {drzewa}
        <Podpis x={140} y={340}>las</Podpis>
      </SvgPart>
      <SvgPart id="jezioro" anchor={[548, 136]}>
        <ellipse cx={470} cy={200} rx={92} ry={62} fill="#3d78b8" fillOpacity={0.75} stroke="#6fa6dc" strokeWidth={2} />
        <Podpis x={470} y={208}>jezioro</Podpis>
      </SvgPart>
      <SvgPart id="torfowisko" anchor={[574, 326]}>
        <path d="M430 270 Q500 258 566 276 L566 380 Q500 392 440 372 Z" fill="#7a6a4a" fillOpacity={0.55} />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${448 + (i % 6) * 20} ${300 + Math.floor(i / 6) * 34} l-4 -10 m4 10 l0 -12 m0 12 l4 -10`} stroke="#a89a6e" strokeWidth={2} fill="none" />
        ))}
        <Podpis x={503} y={360}>torfowisko</Podpis>
      </SvgPart>
      <SvgPart id="pole" anchor={[560, 412]}>
        <rect x={448} y={398} width={118} height={140} rx={6} fill="#c8a85a" fillOpacity={0.4} />
        {Array.from({ length: 7 }, (_, i) => (
          <line key={i} x1={456 + i * 16} y1={404} x2={456 + i * 16} y2={532} stroke="#d9bc6e" strokeWidth={3} opacity={0.7} />
        ))}
        <Podpis x={507} y={476}>pole</Podpis>
      </SvgPart>
      <SvgPart id="rzeka" anchor={[64, 508]}>
        <path d="M410 250 C380 300, 300 290, 260 360 S180 460, 30 470" fill="none" stroke="#4f8fd0" strokeWidth={16} strokeLinecap="round" />
        <path d="M410 250 C380 300, 300 290, 260 360 S180 460, 30 470" fill="none" stroke="#8fc0ee" strokeWidth={3} strokeDasharray="10 12" />
        <Podpis x={140} y={420}>rzeka</Podpis>
      </SvgPart>
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function PoziomyRoznorodnosci() {
  const scene = useScene();
  const poziomIn = String(useSceneValue("poziom", "genetyczna"));
  const pole = String(useSceneValue("pole", "rozne"));
  const zaraza = !!useSceneValue("zaraza", false);

  useSyncOnSelect((id) => (id === "zaraza" && !zaraza ? { poziom: "genetyczna", zaraza: true } : GEN.has(id) ? { poziom: "genetyczna" } : GAT.has(id) ? { poziom: "gatunkowa" } : EKO.has(id) ? { poziom: "ekosystemowa" } : null));
  const sel = scene.active ?? scene.focus;
  const poziom = sel && GEN.has(sel) ? "genetyczna" : sel && GAT.has(sel) ? "gatunkowa" : sel && EKO.has(sel) ? "ekosystemowa" : NAGLOWEK[poziomIn] ? poziomIn : "genetyczna";
  const [tytul, podtytul] = NAGLOWEK[poziom]!;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${tytul}: ${podtytul}.`}>
      <Napis x={20} y={40} size={FT + 2} weight={700} color={B.text}>
        {tytul}
      </Napis>
      <Napis x={20} y={70} size={FT - 2} color={B.muted}>
        {podtytul}
      </Napis>
      {poziom === "genetyczna" ? <Genetyczna pole={pole} zaraza={zaraza} /> : poziom === "gatunkowa" ? <Gatunkowa /> : <Ekosystemowa />}
    </SvgStage>
  );
}
