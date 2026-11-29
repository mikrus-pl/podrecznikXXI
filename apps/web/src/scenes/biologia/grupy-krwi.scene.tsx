/**
 * Grupy krwi i dobór dawcy (2D, SVG) – trzy widoki (`widok`), każdy uczy jednej rzeczy:
 *
 *  "ab0"    – krwinka czerwona dawcy z antygenami na błonie (A – żółte trójkąty, B – błękitne kwadraty,
 *             D czyli czynnik Rh – fioletowe kropki) i osocze biorcy z przeciwciałami (igreki w kolorze antygenu,
 *             który rozpoznają). Grupa A ma w osoczu anty-B, B – anty-A, 0 – anty-A i anty-B, AB – żadnego z nich.
 *             Osoba Rh− nie ma anty-D od urodzenia – wytwarza je dopiero po kontakcie z krwinkami Rh+.
 *             Przycisk „Przetocz krwinki” (ok. 1,4 s) wpuszcza krwinki dawcy do osocza biorcy: gdy osocze ma
 *             przeciwciała na antygen dawcy, przeciwciała sklejają krwinki (aglutynacja). Pod spodem – wszyscy biorcy,
 *             którym ten dawca może oddać krwinki (klik w biorcę ustawia go w scenie).
 *  "tabela" – pełna tabela zgodności krwinek czerwonych 8 × 8 (wiersz – dawca, kolumna – biorca); klik w pole ustawia parę.
 *  "narzad" – dobór biorcy nerki z listy 5 oczekujących (schemat): etap 1 – zgodność grup krwi AB0, etap 2 – zgodność
 *             tkankowa (6 znaczników HLA: po dwa z grup A, B i DR), etap 3 – wybór: najwięcej zgodnych znaczników,
 *             przy remisie – pilniejsza potrzeba.
 *
 * Medycyna: zasada zgodności dotyczy krwinek czerwonych (koncentratu krwinek) – dawca nie może mieć antygenu, którego
 * nie ma biorca (A, B, D). Stąd 0 Rh− może oddać krwinki każdemu, a AB Rh+ może je dostać od każdego. W praktyce szpital
 * przetacza krew tej samej grupy i Rh (jednoimienną), a przed przetoczeniem robi próbę zgodności. Przy narządach liczy się
 * zgodność AB0 (te same reguły co dla krwinek) – w widoku „narzad” grupy są bez Rh. Prawdziwy system doboru bierze pod uwagę
 * więcej czynników (m.in. czas oczekiwania, wiek, odległość) – w podpisie lekcji nazwane jako uproszczenie.
 *
 * Elementy (id → YAML `parts`):
 *   ab0:    "krwinka-dawcy", "osocze-biorcy", "wynik", "zgodni-biorcy"
 *   tabela: "tabela", "wiersz-dawcy", "kolumna-biorcy"
 *   narzad: "dawca", "grupa-krwi", "hla", "pilnosc", "wybrany"
 * Stan (`params` / `state` / `controls`):
 *   widok ("ab0") – "ab0" | "tabela" | "narzad",
 *   dawca ("0-"), biorca ("A+") – "0-" | "0+" | "A-" | "A+" | "B-" | "B+" | "AB-" | "AB+" (w YAML-u w cudzysłowie),
 *   przetocz (false) – krwinki dawcy już w osoczu biorcy (przycisk w scenie przełącza; zmiana grupy cofa do false),
 *   wynik (true) – czy pokazywać napis z wynikiem i listę zgodnych biorców (false: „sprawdź sam” – zgadnij przed przetoczeniem),
 *   etap (0) – widok „narzad”: 0 lista, 1 grupa krwi, 2 zgodność tkankowa, 3 wybór biorcy.
 */
import { useRef } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix } from "./svg-wspolne";
import { BG, BLOOD, FS, H, Head, Label, SvgButton, W, useOnce } from "./gamety-wspolne";

/* ───── grupy krwi: model ───── */

const GRUPY = ["0-", "0+", "A-", "A+", "B-", "B+", "AB-", "AB+"] as const;
type Grupa = (typeof GRUPY)[number];

interface Antygeny {
  A: boolean;
  B: boolean;
  D: boolean;
}

function asGrupa(v: unknown, fallback: Grupa): Grupa {
  const s = String(v ?? "").trim().replace("−", "-");
  return (GRUPY as readonly string[]).includes(s) ? (s as Grupa) : fallback;
}

function antygeny(g: Grupa): Antygeny {
  const abo = g.slice(0, -1);
  return { A: abo.includes("A"), B: abo.includes("B"), D: g.endsWith("+") };
}

/** Krwinki dawcy pasują, gdy dawca nie ma żadnego antygenu, którego nie ma biorca. */
function zgodne(d: Grupa, r: Grupa) {
  const a = antygeny(d);
  const b = antygeny(r);
  return (!a.A || b.A) && (!a.B || b.B) && (!a.D || b.D);
}

/** „0 Rh−” */
const nazwa = (g: Grupa) => `${g.slice(0, -1)} Rh${g.endsWith("+") ? "+" : "−"}`;
/** „0−” – krótko, do tabeli */
const krotko = (g: Grupa) => `${g.slice(0, -1)}${g.endsWith("+") ? "+" : "−"}`;

/* ───── kolory: jedno znaczenie = jeden kolor ───── */
const C_A = "#e6c84f"; // antygen A i przeciwciało anty-A
const C_B = B.cyan; // antygen B i anty-B
const C_D = B.violet; // antygen D (Rh) i anty-D
const OK = B.accent; // zgodne
const NIE = B.pink; // niezgodne

/* ───── drobne kształty ───── */

function AntygenA({ x, y, a }: { x: number; y: number; a: number }) {
  // trójkąt wierzchołkiem na zewnątrz
  const s = 11;
  const pts = [
    [s * 1.2, 0],
    [-s * 0.5, -s * 0.8],
    [-s * 0.5, s * 0.8],
  ]
    .map(([px, py]) => `${px},${py}`)
    .join(" ");
  return <polygon points={pts} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`} fill={C_A} stroke={BG} strokeWidth={1.5} />;
}
function AntygenB({ x, y, a }: { x: number; y: number; a: number }) {
  return <rect x={-8} y={-8} width={16} height={16} rx={2} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`} fill={C_B} stroke={BG} strokeWidth={1.5} />;
}
function AntygenD({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={6.5} fill={C_D} stroke={BG} strokeWidth={1.5} />;
}

/** Krwinka czerwona (dwuwklęsły krążek) z antygenami na obwodzie. */
function Krwinka({ x, y, r, ag, male = false }: { x: number; y: number; r: number; ag: Antygeny; male?: boolean }) {
  const n = male ? 6 : 10;
  const marks = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * (r + (male ? 3 : 6));
    const py = y + Math.sin(a) * (r + (male ? 3 : 6));
    // AB: na zmianę A i B; A albo B: co drugie miejsce
    const typ = ag.A && ag.B ? (i % 2 === 0 ? "A" : "B") : ag.A ? (i % 2 === 0 ? "A" : null) : ag.B ? (i % 2 === 0 ? "B" : null) : null;
    if (male) {
      if (typ) marks.push(<circle key={`m${i}`} cx={px} cy={py} r={4} fill={typ === "A" ? C_A : C_B} />);
    } else if (typ === "A") marks.push(<AntygenA key={`a${i}`} x={px} y={py} a={a} />);
    else if (typ === "B") marks.push(<AntygenB key={`b${i}`} x={px} y={py} a={a} />);
  }
  if (ag.D) {
    const nd = male ? 3 : 5;
    for (let i = 0; i < nd; i++) {
      const a = ((i + 0.5) / nd) * Math.PI * 2 - Math.PI / 2;
      const px = x + Math.cos(a) * (r + (male ? 3 : 5));
      const py = y + Math.sin(a) * (r + (male ? 3 : 5));
      marks.push(male ? <circle key={`d${i}`} cx={px} cy={py} r={3.5} fill={C_D} /> : <AntygenD key={`d${i}`} x={px} y={py} />);
    }
  }
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={BLOOD} fillOpacity={0.88} stroke={mix(BLOOD, "#ffffff", 0.3)} strokeWidth={male ? 1.5 : 2.5} />
      <circle cx={x} cy={y} r={r * 0.45} fill={mix(BLOOD, BG, 0.35)} />
      {marks}
    </g>
  );
}

/** Przeciwciało – litera Y w kolorze antygenu, który rozpoznaje. */
function Przeciwcialo({ x, y, color, rot = 0, s = 1, dashed = false }: { x: number; y: number; color: string; rot?: number; s?: number; dashed?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} pointerEvents="none">
      <path
        d="M0 18 L0 2 M0 2 L-11 -12 M0 2 L11 -12"
        fill="none"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? "4 5" : undefined}
        opacity={dashed ? 0.7 : 1}
      />
    </g>
  );
}

/* ════════════════════════════ widok „ab0” ════════════════════════════ */

const P_L = { x: 20, y: 62, w: 304, h: 236 };
const P_R = { x: 336, y: 62, w: 304, h: 236 };
const RBC: [number, number] = [172, 186];
const RBC_R = 58;
/** krwinki dawcy po przetoczeniu: swobodnie / sklejone */
const LUZEM: [number, number][] = [
  [386, 142],
  [470, 214],
  [590, 136],
  [420, 246],
  [596, 238],
];
const SKLEJONE: [number, number][] = [
  [462, 166],
  [500, 192],
  [462, 214],
  [512, 148],
  [540, 204],
];
/** przeciwciała w osoczu (pozycja, obrót) */
const IGREKI: [number, number, number][] = [
  [372, 196, -20],
  [530, 120, 15],
  [608, 186, 30],
  [430, 128, -35],
  [548, 252, 10],
  [494, 244, -12],
];

function Ab0() {
  const scene = useScene();
  const anim = scene.motion > 0;
  const dawca = asGrupa(useSceneValue<string>("dawca", "0-"), "0-");
  const biorca = asGrupa(useSceneValue<string>("biorca", "A+"), "A+");
  const przetocz = !!useSceneValue<boolean>("przetocz", false);
  const pokazWynik = useSceneValue<boolean>("wynik", true) !== false;

  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;

  // zmiana pary przy włączonym przetoczeniu – przetoczenie odtwarza się od nowa z nową parą
  const para = `${dawca}|${biorca}`;
  const p = useOnce(przetocz ? `on|${para}` : "off", 1400, anim);
  const t = przetocz ? p : 0;

  const ad = antygeny(dawca);
  const ab = antygeny(biorca);
  // przeciwciała w osoczu biorcy: anty-A, gdy biorca nie ma A; anty-B, gdy nie ma B
  const antyA = !ab.A;
  const antyB = !ab.B;
  const reaguja: string[] = [];
  if (ad.A && antyA) reaguja.push("anty-A");
  if (ad.B && antyB) reaguja.push("anty-B");
  const rh = ad.D && !ab.D;
  const sklejanie = reaguja.length > 0;

  const typy: string[] = [];
  if (antyA) typy.push(C_A);
  if (antyB) typy.push(C_B);

  const travel = smooth(clamp(t / 0.6, 0, 1));
  const zlep = sklejanie ? smooth(clamp((t - 0.6) / 0.4, 0, 1)) : 0;

  const lAg = [ad.A && "A", ad.B && "B", ad.D && "Rh"].filter(Boolean) as string[];
  const lAb = [antyA && "anty-A", antyB && "anty-B"].filter(Boolean) as string[];

  let w1 = "Co się stanie?";
  let w2 = "Przetocz krwinki.";
  let wc: string = B.muted;
  if (przetocz && t >= 1) {
    if (sklejanie) {
      w1 = "✕ niezgodne";
      w2 = "krwinki się sklejają";
      wc = NIE;
    } else if (rh) {
      w1 = "✕ niezgodne (Rh)";
      w2 = "powstaną anty-Rh";
      wc = NIE;
    } else {
      w1 = "✓ zgodne";
      w2 = "brak sklejania";
      wc = OK;
    }
  } else if (!pokazWynik) {
    w1 = "Zgadnij: zgodne?";
    w2 = "Potem przetocz.";
  }

  return (
    <>
      <Head title={`Dawca ${nazwa(dawca)} → biorca ${nazwa(biorca)}`} />

      {/* krwinka dawcy */}
      <SvgPart id="krwinka-dawcy" anchor={[P_L.x + 22, P_L.y + 22]}>
        <rect x={P_L.x} y={P_L.y} width={P_L.w} height={P_L.h} rx={16} fill={B.panel} stroke={B.line} />
        <Label x={P_L.x + 46} y={P_L.y + 32} color={B.muted}>
          krwinka dawcy
        </Label>
        <Krwinka x={RBC[0]} y={RBC[1]} r={RBC_R} ag={ad} />
        <Label x={RBC[0]} y={P_L.y + P_L.h - 14} anchor="middle" color={B.text}>
          {lAg.length ? `antygeny: ${lAg.join(", ")}` : "bez antygenów"}
        </Label>
      </SvgPart>

      {/* osocze biorcy */}
      <SvgPart id="osocze-biorcy" anchor={[P_R.x + 22, P_R.y + 22]}>
        <rect x={P_R.x} y={P_R.y} width={P_R.w} height={P_R.h} rx={16} fill={mix("#e8c07a", BG, 0.86)} stroke={B.line} />
        <Label x={P_R.x + 46} y={P_R.y + 32} color={B.muted}>
          osocze biorcy
        </Label>
        {typy.length > 0 &&
          IGREKI.map(([x, y, r], i) => {
            // przy sklejaniu część przeciwciał wędruje między krwinki
            const c = typy[i % typy.length]!;
            const reag = (c === C_A && ad.A) || (c === C_B && ad.B);
            const cel = SKLEJONE[i % SKLEJONE.length]!;
            const nx = SKLEJONE[(i + 1) % SKLEJONE.length]!;
            const bx = (cel[0] + nx[0]) / 2;
            const by = (cel[1] + nx[1]) / 2;
            const k = reag ? zlep : 0;
            return <Przeciwcialo key={i} x={x + (bx - x) * k} y={y + (by - y) * k} rot={r * (1 - k)} color={c} s={0.95} />;
          })}
        <Label x={P_R.x + P_R.w / 2} y={P_R.y + P_R.h - 14} anchor="middle" color={B.text}>
          {lAb.length === 2 ? "anty-A i anty-B" : lAb.length ? `przeciwciała ${lAb[0]}` : "brak anty-A i anty-B"}
        </Label>
      </SvgPart>

      {/* krwinki dawcy w drodze i w osoczu */}
      {przetocz &&
        LUZEM.map(([lx, ly], i) => {
          const [sx, sy] = SKLEJONE[i]!;
          const x0 = RBC[0] + (i - 2) * 8;
          const y0 = RBC[1];
          const xa = x0 + (lx - x0) * travel;
          const ya = y0 + (ly - y0) * travel - Math.sin(travel * Math.PI) * 40;
          const x = xa + (sx - lx) * zlep;
          const y = ya + (sy - ly) * zlep;
          return <Krwinka key={i} x={x} y={y} r={19} ag={ad} male />;
        })}

      {/* biorca Rh− po kontakcie z krwinkami Rh+ dopiero zacznie wytwarzać przeciwciała anty-Rh (przerywane) */}
      {przetocz && rh && !sklejanie && t >= 1 &&
        [
          [430, 182, -20],
          [530, 176, 25],
          [512, 262, 0],
        ].map(([x, y, r], i) => <Przeciwcialo key={`rh${i}`} x={x!} y={y!} rot={r} color={C_D} dashed />)}

      <SvgButton x={P_L.x} y={312} w={P_L.w} h={76} label={przetocz ? "Od nowa" : "Przetocz krwinki"} onPress={() => setValue.current("przetocz", !przetocz)} />

      <SvgPart id="wynik" anchor={[P_R.x + 8, 330]}>
        <rect x={P_R.x} y={312} width={P_R.w} height={76} fill="transparent" />
        <Label x={P_R.x + 16} y={342} color={wc} weight={700}>
          {w1}
        </Label>
        <Label x={P_R.x + 16} y={374} color={wc === B.muted ? B.muted : B.text}>
          {w2}
        </Label>
      </SvgPart>

      {/* komu ten dawca może oddać krwinki */}
      <SvgPart id="zgodni-biorcy" anchor={[12, 412]}>
        <Label x={24} y={422} color={B.muted}>
          {pokazWynik ? "Krwinki tego dawcy może dostać:" : "Kto może dostać krwinki tego dawcy?"}
        </Label>
        {GRUPY.map((g, i) => {
          const x = 24 + (i % 4) * 154;
          const y = 436 + Math.floor(i / 4) * 84;
          const z = zgodne(dawca, g);
          const cur = g === biorca;
          const col = !pokazWynik ? B.muted : z ? OK : B.dim;
          return (
            <g
              key={g}
              role="button"
              tabIndex={0}
              aria-label={`biorca ${nazwa(g)}`}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                if (g !== biorca) setValue.current("biorca", g);
              }}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && g !== biorca) {
                  e.preventDefault();
                  setValue.current("biorca", g);
                }
              }}
            >
              <rect
                x={x}
                y={y}
                width={146}
                height={76}
                rx={14}
                fill={pokazWynik && z ? OK : B.panel}
                fillOpacity={pokazWynik && z ? 0.1 : 1}
                stroke={cur ? B.text : pokazWynik && z ? OK : B.line}
                strokeWidth={cur ? 3 : 1.5}
                strokeOpacity={cur ? 0.9 : 0.7}
              />
              <text x={x + 73} y={y + 47} textAnchor="middle" fontSize={FS} fontWeight={700} fill={col} fontFamily={FONT} pointerEvents="none">
                {pokazWynik ? `${z ? "✓" : "✕"} ${nazwa(g)}` : nazwa(g)}
              </text>
            </g>
          );
        })}
      </SvgPart>
      <Label x={24} y={628} color={B.muted}>
        w praktyce przetacza się krew jednoimienną
      </Label>
    </>
  );
}

/* ════════════════════════════ widok „tabela” ════════════════════════════ */

const T_X = 100;
const T_Y = 150;
const CW = 68.75;
const CH = 56;

function Tabela() {
  const scene = useScene();
  const dawca = asGrupa(useSceneValue<string>("dawca", "0-"), "0-");
  const biorca = asGrupa(useSceneValue<string>("biorca", "A+"), "A+");
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const di = GRUPY.indexOf(dawca);
  const bi = GRUPY.indexOf(biorca);
  const ok = zgodne(dawca, biorca);

  const pick = (d: Grupa, r: Grupa) => {
    if (d !== dawca) setValue.current("dawca", d);
    if (r !== biorca) setValue.current("biorca", r);
  };

  return (
    <>
      <Head
        title="Kto komu może oddać krwinki?"
        sub={`${nazwa(dawca)} → ${nazwa(biorca)}: ${ok ? "✓ można" : "✕ nie wolno"}`}
        subColor={ok ? OK : NIE}
      />
      <Label x={24} y={T_Y - 44} color={B.dim}>
        ↓ dawca
      </Label>

      <SvgPart id="tabela" anchor={[T_X - 14, T_Y + 14]}>
        <rect x={T_X} y={T_Y} width={CW * 8} height={CH * 8} rx={10} fill={B.panel} stroke={B.line} />
        {GRUPY.map((d, i) =>
          GRUPY.map((r, j) => {
            const z = zgodne(d, r);
            const x = T_X + j * CW;
            const y = T_Y + i * CH;
            const cur = i === di && j === bi;
            return (
              <g
                key={`${d}${r}`}
                role="button"
                tabIndex={-1}
                aria-label={`dawca ${nazwa(d)}, biorca ${nazwa(r)}: ${z ? "można" : "nie wolno"}`}
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  pick(d, r);
                }}
              >
                <rect x={x + 2} y={y + 2} width={CW - 4} height={CH - 4} rx={8} fill={z ? OK : "transparent"} fillOpacity={z ? 0.1 : 0} stroke={cur ? B.text : "none"} strokeWidth={3} />
                <text x={x + CW / 2} y={y + CH / 2 + 10} textAnchor="middle" fontSize={z ? 28 : 26} fontWeight={700} fill={z ? OK : B.dim} fontFamily={FONT} pointerEvents="none">
                  {z ? "✓" : "·"}
                </text>
              </g>
            );
          }),
        )}
      </SvgPart>

      {/* wiersz dawcy i kolumna biorcy – obwódki */}
      <SvgPart id="wiersz-dawcy" anchor={[T_X - 80, T_Y + di * CH + CH / 2]}>
        <rect x={T_X - 80} y={T_Y + di * CH + 2} width={CW * 8 + 80} height={CH - 4} rx={10} fill="transparent" stroke={B.text} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="6 6" />
      </SvgPart>
      <SvgPart id="kolumna-biorcy" anchor={[T_X + bi * CW + CW / 2, T_Y - 40]}>
        <rect x={T_X + bi * CW + 2} y={T_Y - 44} width={CW - 4} height={CH * 8 + 44} rx={10} fill="transparent" stroke={B.text} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="6 6" />
      </SvgPart>

      {/* nagłówki */}
      {GRUPY.map((g, j) => (
        <text key={`c${g}`} x={T_X + j * CW + CW / 2} y={T_Y - 14} textAnchor="middle" fontSize={FS} fontWeight={j === bi ? 700 : 400} fill={j === bi ? B.text : B.muted} fontFamily={FONT} pointerEvents="none">
          {krotko(g)}
        </text>
      ))}
      {GRUPY.map((g, i) => (
        <text key={`r${g}`} x={T_X - 44} y={T_Y + i * CH + CH / 2 + 9} textAnchor="middle" fontSize={FS} fontWeight={i === di ? 700 : 400} fill={i === di ? B.text : B.muted} fontFamily={FONT} pointerEvents="none">
          {krotko(g)}
        </text>
      ))}
      <Label x={T_X + CW * 8} y={T_Y - 44} anchor="end" color={B.dim}>
        biorca →
      </Label>
      <Label x={24} y={630} color={B.muted}>
        − Rh ujemna, + Rh dodatnia
      </Label>
    </>
  );
}

/* ════════════════════════════ widok „narzad” ════════════════════════════ */

type Abo = "0" | "A" | "B" | "AB";
interface Osoba {
  nazwa: string;
  grupa: Abo;
  hla: [number, number][]; // [A, A], [B, B], [DR, DR]
  pilnosc: 1 | 2; // 2 = bardzo pilne
}
const LOCI = ["A", "B", "DR"] as const;
const DAWCA: Osoba = { nazwa: "Dawca", grupa: "A", hla: [[2, 24], [7, 44], [4, 15]], pilnosc: 1 };
const LISTA: Osoba[] = [
  { nazwa: "Pacjent 1", grupa: "B", hla: [[2, 3], [7, 44], [4, 11]], pilnosc: 1 },
  { nazwa: "Pacjent 2", grupa: "A", hla: [[1, 24], [8, 44], [4, 7]], pilnosc: 2 },
  { nazwa: "Pacjent 3", grupa: "0", hla: [[2, 24], [7, 44], [4, 15]], pilnosc: 1 },
  { nazwa: "Pacjent 4", grupa: "AB", hla: [[2, 24], [7, 35], [4, 15]], pilnosc: 1 },
  { nazwa: "Pacjent 5", grupa: "A", hla: [[2, 24], [7, 44], [1, 15]], pilnosc: 2 },
];

/** zgodność AB0 narządu: dawca nie może mieć antygenu, którego nie ma biorca */
const aboOk = (d: Abo, r: Abo) => (!d.includes("A") || r.includes("A")) && (!d.includes("B") || r.includes("B"));
/** czy znacznik biorcy (grupa l, wartość v) jest też u dawcy */
const wspolny = (l: number, v: number) => DAWCA.hla[l]!.includes(v);
/** liczba znaczników dawcy, które ma też biorca (0…6) */
function zgodnosc(o: Osoba) {
  let n = 0;
  DAWCA.hla.forEach((pair, l) => pair.forEach((v) => (o.hla[l]!.includes(v) ? (n += 1) : null)));
  return n;
}
/** wybór: zgodna grupa krwi → najwięcej zgodnych znaczników → pilniejsza potrzeba */
function wybierz(): number {
  let best = -1;
  LISTA.forEach((o, i) => {
    if (!aboOk(DAWCA.grupa, o.grupa)) return;
    if (best < 0) {
      best = i;
      return;
    }
    const b = LISTA[best]!;
    const zo = zgodnosc(o);
    const zb = zgodnosc(b);
    if (zo > zb || (zo === zb && o.pilnosc > b.pilnosc)) best = i;
  });
  return best;
}
const WYBRANY = wybierz();

const TOK_X = 280;
const tokX = (l: number, k: number) => TOK_X + l * 94 + k * 44;

function Znaczniki({ o, y, porownaj, dim }: { o: Osoba; y: number; porownaj: boolean; dim: boolean }) {
  return (
    <g pointerEvents="none" opacity={dim ? 0.45 : 1}>
      {o.hla.map((pair, l) =>
        pair.map((v, k) => {
          const z = porownaj && o !== DAWCA && wspolny(l, v);
          const x = tokX(l, k);
          return (
            <g key={`${l}${k}`}>
              <rect x={x} y={y} width={40} height={40} rx={8} fill={z ? OK : B.text} fillOpacity={z ? 0.16 : 0.06} stroke={z ? OK : B.line} strokeWidth={z ? 2.5 : 1.5} />
              <text x={x + 20} y={y + 28} textAnchor="middle" fontSize={24} fontWeight={700} fill={z ? OK : B.muted} fontFamily={FONT}>
                {v}
              </text>
            </g>
          );
        }),
      )}
    </g>
  );
}

function GrupaChip({ x, y, g, stan }: { x: number; y: number; g: Abo; stan: "zwykly" | "ok" | "nie" }) {
  const c = stan === "ok" ? OK : stan === "nie" ? NIE : B.text;
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={62} height={40} rx={20} fill={BLOOD} fillOpacity={0.22} stroke={stan === "zwykly" ? mix(BLOOD, "#ffffff", 0.3) : c} strokeWidth={stan === "zwykly" ? 1.5 : 2.5} />
      <text x={x + 31} y={y + 29} textAnchor="middle" fontSize={FS} fontWeight={700} fill={c} fontFamily={FONT}>
        {g}
      </text>
    </g>
  );
}

const ROW0 = 252;
const ROW_H = 76;

function Narzad() {
  const etap = clamp(Math.round(Number(useSceneValue<number>("etap", 0))), 0, 3);
  const sub = ["Lista oczekujących na nerkę", "Krok 1: zgodność grup krwi (AB0)", "Krok 2: zgodność tkankowa (HLA)", "Krok 3: wybór biorcy"][etap]!;

  return (
    <>
      <Head title="Kto dostanie nerkę?" sub={sub} subColor={etap > 0 ? B.text : B.muted} />

      {/* dawca */}
      <SvgPart id="dawca" anchor={[16, 112]}>
        <rect x={12} y={100} width={636} height={66} rx={14} fill={B.accent} fillOpacity={0.05} stroke={B.accent} strokeOpacity={0.45} />
        <Label x={28} y={132} weight={700}>
          Dawca
        </Label>
        <Label x={28} y={158} color={B.muted}>
          nerka
        </Label>
        <GrupaChip x={200} y={113} g={DAWCA.grupa} stan="zwykly" />
        <Znaczniki o={DAWCA} y={113} porownaj={false} dim={false} />
      </SvgPart>

      {/* nagłówki kolumn */}
      <g pointerEvents="none">
        <Label x={TOK_X} y={206} color={B.dim} fs={24}>
          znaczniki tkankowe (HLA)
        </Label>
        <Label x={200} y={238} color={B.dim} fs={24}>
          grupa
        </Label>
        {LOCI.map((l, i) => (
          <Label key={l} x={tokX(i, 0) + 42} y={238} anchor="middle" color={B.dim} fs={24}>
            {l}
          </Label>
        ))}
        {etap >= 2 && (
          <Label x={650} y={238} anchor="end" color={B.dim} fs={24}>
            zgodne
          </Label>
        )}
      </g>

      {LISTA.map((o, i) => {
        const y = ROW0 + i * ROW_H;
        const abo = aboOk(DAWCA.grupa, o.grupa);
        const odpada = etap >= 1 && !abo;
        const wybrany = etap >= 3 && i === WYBRANY;
        const z = zgodnosc(o);
        return (
          <g key={o.nazwa}>
            <rect
              x={12}
              y={y}
              width={636}
              height={ROW_H - 8}
              rx={14}
              fill={wybrany ? OK : B.panel}
              fillOpacity={wybrany ? 0.1 : 1}
              stroke={wybrany ? OK : B.line}
              strokeWidth={wybrany ? 3 : 1}
              pointerEvents="none"
            />
            <g opacity={odpada ? 0.5 : 1} pointerEvents="none">
              <Label x={28} y={y + 30} weight={700} color={odpada ? B.dim : B.text}>
                {o.nazwa}
              </Label>
            </g>
            {i === 1 ? (
              <SvgPart id="pilnosc" anchor={[180, y + 12]}>
                <Label x={28} y={y + 58} color={o.pilnosc === 2 ? B.sun : B.muted} fs={24}>
                  {o.pilnosc === 2 ? "bardzo pilne" : "pilne"}
                </Label>
              </SvgPart>
            ) : (
              <Label x={28} y={y + 58} color={odpada ? B.dim : o.pilnosc === 2 ? B.sun : B.muted} fs={24}>
                {o.pilnosc === 2 ? "bardzo pilne" : "pilne"}
              </Label>
            )}
            {i === 0 ? (
              <SvgPart id="grupa-krwi" anchor={[196, y + 4]}>
                <GrupaChip x={200} y={y + 14} g={o.grupa} stan={etap >= 1 ? (abo ? "ok" : "nie") : "zwykly"} />
              </SvgPart>
            ) : (
              <GrupaChip x={200} y={y + 14} g={o.grupa} stan={etap >= 1 ? (abo ? "ok" : "nie") : "zwykly"} />
            )}
            {i === 3 ? (
              <SvgPart id="hla" anchor={[TOK_X - 6, y + 10]}>
                <Znaczniki o={o} y={y + 14} porownaj={etap >= 2} dim={odpada} />
              </SvgPart>
            ) : (
              <Znaczniki o={o} y={y + 14} porownaj={etap >= 2} dim={odpada} />
            )}
            {etap >= 2 && (
              <Label x={640} y={y + 44} anchor="end" weight={700} color={odpada ? B.dim : z >= 5 ? OK : B.text}>
                {`${z}/6`}
              </Label>
            )}
            {odpada && (
              <line x1={24} y1={y + 34} x2={190} y2={y + 34} stroke={NIE} strokeWidth={2.5} opacity={0.8} pointerEvents="none" />
            )}
            {wybrany && (
              <SvgPart id="wybrany" anchor={[640, y + 8]}>
                <rect x={12} y={y} width={636} height={ROW_H - 8} rx={14} fill="transparent" />
              </SvgPart>
            )}
          </g>
        );
      })}
    </>
  );
}

/* ════════════════════════════ scena ════════════════════════════ */

export default function GrupyKrwi() {
  const widokRaw = useSceneValue<string>("widok", "ab0");
  const widok = widokRaw === "tabela" || widokRaw === "narzad" ? widokRaw : "ab0";
  const label =
    widok === "ab0"
      ? "Krwinka dawcy z antygenami A, B i D oraz osocze biorcy z przeciwciałami. Przeciwciała sklejają krwinki z obcym antygenem."
      : widok === "tabela"
        ? "Tabela zgodności krwinek czerwonych: wiersz – dawca, kolumna – biorca."
        : "Dobór biorcy nerki: zgodność grupy krwi, zgodność tkankowa i pilność.";
  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {widok === "ab0" ? <Ab0 /> : widok === "tabela" ? <Tabela /> : <Narzad />}
    </SvgStage>
  );
}
