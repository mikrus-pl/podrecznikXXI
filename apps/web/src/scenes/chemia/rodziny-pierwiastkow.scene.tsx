// zespół: c7
/**
 * Rodziny pierwiastków: modele powłokowe całej grupy albo całego okresu obok siebie (SVG, bez three.js) –
 * chemia kl. VII, lekcja `powloki-elektronowe-i-grupy`.
 *
 * Model powłokowy jak w `chemia/powloki-elektronowe`: różowe jądro z ładunkiem, okręgi = powłoki (K, L, M, N),
 * niebieskie kropki = elektrony. Dla Z ≤ 20 elektrony zajmują powłoki po kolei: K do 2, L do 8, M do 8, reszta na N.
 *
 *  Grupa (`uklad`: "grupa-1" | "grupa-2" | "grupa-17" | "grupa-18") – atomy jeden pod drugim, jak w kolumnie układu
 *    okresowego (Li, Na, K / Be, Mg, Ca / F, Cl / He, Ne, Ar). Obok każdego: nazwa, Z, zapis powłok i jedna
 *    właściwość z lekcji (reakcja z wodą, wygląd pierwiastka, aktywność). Liczba powłok rośnie, a liczba elektronów
 *    na ostatniej powłoce się powtarza.
 *  Okres (`uklad`: "okres-2" | "okres-3") – osiem atomów w dwóch rzędach po cztery. Pod każdym symbol w kolorze
 *    charakteru (metal / półmetal / niemetal / gaz szlachetny – te same kolory co w `chemia/uklad-okresowy`)
 *    i liczba elektronów walencyjnych. Kliknięcie atomu pokazuje u dołu jego zapis powłok.
 *  `walencyjne` – wyróżnia ostatnią powłokę i jej elektrony (akcent) oraz dopisuje wniosek w nagłówku.
 * Rozmiary atomów i odległości powłok są umowne (nie w skali).
 *
 * Elementy (id → YAML `parts`): "jadro", "powloki", "walencyjne", "konfiguracja", "wlasciwosci".
 * Stan (`params` / `controls` / `state`): uklad ("grupa-1"), walencyjne (false).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useStanKroku } from "../fizyka/rozpad-jadra-wspolne";
import { C, FONT } from "./svg-wspolne";

const W = 600;
const H = 560;
const FS = { big: 26, txt: 23, small: 21 } as const;

/* ───────────────────────── dane ───────────────────────── */

type Charakter = "metal" | "polmetal" | "niemetal" | "gaz";
const KOL: Record<Charakter, string> = { metal: "#a7adc2", polmetal: C.light, niemetal: C.mint, gaz: C.violet };
const NAZWA_CHAR: Record<Charakter, string> = { metal: "metal", polmetal: "półmetal", niemetal: "niemetal", gaz: "gaz szlachetny" };

type El = { z: number; sym: string; nazwa: string; ch: Charakter };
const PIERWIASTKI: El[] = [
  { z: 1, sym: "H", nazwa: "wodór", ch: "niemetal" },
  { z: 2, sym: "He", nazwa: "hel", ch: "gaz" },
  { z: 3, sym: "Li", nazwa: "lit", ch: "metal" },
  { z: 4, sym: "Be", nazwa: "beryl", ch: "metal" },
  { z: 5, sym: "B", nazwa: "bor", ch: "polmetal" },
  { z: 6, sym: "C", nazwa: "węgiel", ch: "niemetal" },
  { z: 7, sym: "N", nazwa: "azot", ch: "niemetal" },
  { z: 8, sym: "O", nazwa: "tlen", ch: "niemetal" },
  { z: 9, sym: "F", nazwa: "fluor", ch: "niemetal" },
  { z: 10, sym: "Ne", nazwa: "neon", ch: "gaz" },
  { z: 11, sym: "Na", nazwa: "sód", ch: "metal" },
  { z: 12, sym: "Mg", nazwa: "magnez", ch: "metal" },
  { z: 13, sym: "Al", nazwa: "glin", ch: "metal" },
  { z: 14, sym: "Si", nazwa: "krzem", ch: "polmetal" },
  { z: 15, sym: "P", nazwa: "fosfor", ch: "niemetal" },
  { z: 16, sym: "S", nazwa: "siarka", ch: "niemetal" },
  { z: 17, sym: "Cl", nazwa: "chlor", ch: "niemetal" },
  { z: 18, sym: "Ar", nazwa: "argon", ch: "gaz" },
  { z: 19, sym: "K", nazwa: "potas", ch: "metal" },
  { z: 20, sym: "Ca", nazwa: "wapń", ch: "metal" },
];
const EL = (z: number) => PIERWIASTKI[z - 1]!;
const LITERY = ["K", "L", "M", "N"];

/** Rozkład elektronów na powłoki dla Z ≤ 20: K do 2, L do 8, M do 8, reszta na N. */
function konfiguracja(z: number): number[] {
  const out: number[] = [];
  let zost = z;
  for (const max of [2, 8, 8, 2]) {
    if (zost <= 0) break;
    const n = Math.min(max, zost);
    out.push(n);
    zost -= n;
  }
  return out;
}

type Grupa = { naglowek: string; wniosek: string; z: number[]; cecha: Record<number, string> };
const GRUPY: Record<string, Grupa> = {
  "grupa-1": {
    naglowek: "Grupa 1 – litowce",
    wniosek: "każdy atom: 1 elektron walencyjny",
    z: [3, 11, 19],
    cecha: { 3: "z wodą: spokojnie", 11: "z wodą: gwałtownie", 19: "z wodą: bardzo gwałtownie" },
  },
  "grupa-2": {
    naglowek: "Grupa 2 – berylowce",
    wniosek: "każdy atom: 2 elektrony walencyjne",
    z: [4, 12, 20],
    cecha: { 4: "z wodą: nie reaguje", 12: "z wodą: powoli, gdy gorąca", 20: "z wodą: wyraźnie, na zimno" },
  },
  "grupa-17": {
    naglowek: "Grupa 17 – fluorowce",
    wniosek: "każdy atom: 7 elektronów walencyjnych",
    z: [9, 17],
    cecha: { 9: "F₂: jasnożółty gaz", 17: "Cl₂: żółtozielony gaz" },
  },
  "grupa-18": {
    naglowek: "Grupa 18 – gazy szlachetne",
    wniosek: "ostatnia powłoka pełna: 2 albo 8",
    z: [2, 10, 18],
    cecha: { 2: "bezbarwny gaz, nie reaguje", 10: "bezbarwny gaz, nie reaguje", 18: "bezbarwny gaz, nie reaguje" },
  },
};
const OKRESY: Record<string, { naglowek: string; wniosek: string; z: number[] }> = {
  "okres-2": { naglowek: "Okres 2: od litu do neonu", wniosek: "2 powłoki; walencyjnych: od 1 do 8", z: [3, 4, 5, 6, 7, 8, 9, 10] },
  "okres-3": { naglowek: "Okres 3: od sodu do argonu", wniosek: "3 powłoki; walencyjnych: od 1 do 8", z: [11, 12, 13, 14, 15, 16, 17, 18] },
};

/* ───────────────────────── rysunek atomu ───────────────────────── */

function Powloka({ cx, cy, r, ile, wal }: { cx: number; cy: number; r: number; ile: number; wal: boolean }) {
  const przes = ile === 4 || ile === 8 ? Math.PI / ile : 0;
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="transparent" strokeWidth={12} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={wal ? C.accent : C.muted} strokeOpacity={wal ? 0.9 : 0.55} strokeWidth={wal ? 2.2 : 1.3} />
      {Array.from({ length: ile }, (_, k) => {
        const a = -Math.PI / 2 + (k * 2 * Math.PI) / ile + przes;
        const ex = cx + Math.cos(a) * r;
        const ey = cy + Math.sin(a) * r;
        return (
          <g key={k}>
            {wal && <circle cx={ex} cy={ey} r={9} fill="none" stroke={C.accent} strokeWidth={2} />}
            <circle cx={ex} cy={ey} r={5.5} fill={C.elektron} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />
          </g>
        );
      })}
    </>
  );
}

/** Model powłokowy atomu. `kotwice` – czy przy tym atomie stoją znaczniki elementów (tylko jeden atom w scenie). */
function ModelAtomu({ cx, cy, z, promienie, wal, rj, kotwice }: { cx: number; cy: number; z: number; promienie: number[]; wal: boolean; rj: number; kotwice: boolean }) {
  const konf = konfiguracja(z);
  const n = konf.length;
  const rOst = promienie[n - 1]!;
  return (
    <>
      {n > 1 && (
        <SvgPart id="powloki" anchor={kotwice ? [cx - promienie[n - 2]! * 0.71, cy + promienie[n - 2]! * 0.71] : undefined}>
          {konf.slice(0, n - 1).map((ile, i) => (
            <Powloka key={i} cx={cx} cy={cy} r={promienie[i]!} ile={ile} wal={false} />
          ))}
        </SvgPart>
      )}
      <SvgPart id="walencyjne" anchor={kotwice ? [cx + rOst * 0.71, cy - rOst * 0.71] : undefined}>
        <Powloka cx={cx} cy={cy} r={rOst} ile={konf[n - 1]!} wal={wal} />
      </SvgPart>
      <SvgPart id="jadro" anchor={kotwice ? [cx - rj - 10, cy - rj - 10] : undefined}>
        <circle cx={cx} cy={cy} r={rj} fill={C.proton} stroke="rgba(255,255,255,0.5)" strokeWidth={1.2} />
        <text x={cx} y={cy + rj * 0.36} textAnchor="middle" fontSize={rj * 0.95} fontWeight={700} fill={C.ink} fontFamily={FONT}>
          {z}+
        </text>
      </SvgPart>
    </>
  );
}

/** Zapis powłok „K² L⁸ M¹” – ostatnia powłoka w akcencie, gdy `wal`. */
function Zapis({ x, y, z, wal, size }: { x: number; y: number; z: number; wal: boolean; size: number }) {
  const konf = konfiguracja(z);
  return (
    <text x={x} y={y} fontSize={size} fontWeight={600} fill={C.text} fontFamily={FONT}>
      {konf.map((n, i) => (
        <tspan key={i} fill={wal && i === konf.length - 1 ? C.accent : C.text}>
          {LITERY[i]}
          <tspan dy={-size * 0.42} fontSize={size * 0.7}>
            {n}
          </tspan>
          <tspan dy={size * 0.42}>{i < konf.length - 1 ? "  " : ""}</tspan>
        </tspan>
      ))}
    </text>
  );
}

const walencyjneZ = (z: number) => {
  const k = konfiguracja(z);
  return k[k.length - 1]!;
};

/* ───────────────────────── widok: grupa ───────────────────────── */

function WidokGrupy({ g, wal }: { g: Grupa; wal: boolean }) {
  const top = 96;
  const dol = 548;
  const h = (dol - top) / g.z.length;
  const promienie = [24, 40, 56, 72];
  return (
    <>
      <text x={24} y={44} fontSize={FS.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {g.naglowek}
      </text>
      <text x={24} y={78} fontSize={FS.small} fill={wal ? C.accent : C.muted} fontFamily={FONT}>
        {wal ? g.wniosek : "atomy z jednej kolumny układu okresowego"}
      </text>
      {g.z.map((z, i) => {
        const cy = top + h * (i + 0.5);
        const e = EL(z);
        const nWal = walencyjneZ(z);
        return (
          <g key={z}>
            <ModelAtomu cx={108} cy={cy} z={z} promienie={promienie} wal={wal} rj={15} kotwice={i === g.z.length - 1} />
            <SvgPart id="konfiguracja" anchor={i === 0 ? [W - 24, cy - 26] : undefined}>
              <text x={212} y={cy - 18} fontSize={FS.txt} fontWeight={700} fill={C.text} fontFamily={FONT}>
                {e.nazwa} ({e.sym}), Z = {z}
              </text>
              <Zapis x={212} y={cy + 16} z={z} wal={wal} size={FS.txt} />
              <text x={W - 24} y={cy + 16} textAnchor="end" fontSize={FS.small} fontWeight={600} fill={wal ? C.accent : C.muted} fontFamily={FONT}>
                {wal ? `walencyjne: ${nWal}` : ""}
              </text>
            </SvgPart>
            <SvgPart id="wlasciwosci" anchor={i === 0 ? [W - 24, cy + 40] : undefined}>
              <text x={212} y={cy + 48} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
                {g.cecha[z]}
              </text>
            </SvgPart>
          </g>
        );
      })}
    </>
  );
}

/* ───────────────────────── widok: okres ───────────────────────── */

function WidokOkresu({ o, wal, klucz }: { o: { naglowek: string; wniosek: string; z: number[] }; wal: boolean; klucz: string }) {
  const [wybrany, setWybrany] = useStanKroku<number>(klucz, () => 0);
  const promienie = o.z[0]! > 10 ? [20, 35, 50] : [24, 44];
  const komW = W / 4;
  const rzedy = [196, 416];
  const wyb = wybrany ? EL(wybrany) : null;
  return (
    <>
      <text x={24} y={44} fontSize={FS.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {o.naglowek}
      </text>
      <text x={24} y={78} fontSize={FS.small} fill={wal ? C.accent : C.muted} fontFamily={FONT}>
        {wal ? o.wniosek : "kliknij atom, żeby zobaczyć zapis powłok"}
      </text>
      {o.z.map((z, i) => {
        const e = EL(z);
        const kol = KOL[e.ch];
        const cx = komW * (i % 4) + komW / 2;
        const cy = rzedy[Math.floor(i / 4)]! - 46;
        const on = wybrany === z;
        const yS = cy + promienie[promienie.length - 1]! + 40;
        const wybierz = () => setWybrany(z);
        return (
          <g
            key={z}
            role="button"
            tabIndex={0}
            aria-label={`${e.nazwa} – pokaż zapis powłok`}
            aria-pressed={on}
            style={{ cursor: "pointer" }}
            onClickCapture={wybierz}
            onKeyDown={(ev) => {
              if (ev.key === "Enter" || ev.key === " ") {
                ev.preventDefault();
                wybierz();
              }
            }}
          >
            <rect x={cx - komW / 2 + 6} y={cy - 66} width={komW - 12} height={yS - cy + 86} rx={14} fill={kol} fillOpacity={0.09} stroke={on ? C.accent : kol} strokeOpacity={on ? 1 : 0.3} strokeWidth={on ? 2.4 : 1.2} />
            <ModelAtomu cx={cx} cy={cy} z={z} promienie={promienie} wal={wal} rj={13} kotwice={i === 0} />
            <SvgPart id="wlasciwosci" anchor={i === 7 ? [cx + 44, yS - 30] : undefined}>
              <text x={cx - 12} y={yS} textAnchor="middle" fontSize={FS.big} fontWeight={700} fill={kol} fontFamily={FONT} pointerEvents="none">
                {e.sym}
              </text>
            </SvgPart>
            <SvgPart id="konfiguracja" anchor={i === 3 ? [cx + 30, yS - 40] : undefined}>
              <circle cx={cx + 30} cy={yS - 8} r={15} fill={wal ? C.accent : "transparent"} fillOpacity={wal ? 0.16 : 1} stroke={wal ? C.accent : C.muted} strokeWidth={1.6} />
              <text x={cx + 30} y={yS - 1} textAnchor="middle" fontSize={FS.small} fontWeight={700} fill={wal ? C.accent : C.text} fontFamily={FONT} pointerEvents="none">
                {walencyjneZ(z)}
              </text>
            </SvgPart>
          </g>
        );
      })}
      {wyb ? (
        <g pointerEvents="none">
          <text x={24} y={510} fontSize={FS.txt} fontWeight={700} fill={C.text} fontFamily={FONT}>
            {wyb.nazwa} ({wyb.sym}), Z = {wyb.z}:
          </text>
          <Zapis x={24} y={545} z={wyb.z} wal={wal} size={FS.txt} />
          <text x={W - 24} y={545} textAnchor="end" fontSize={FS.txt} fontWeight={600} fill={KOL[wyb.ch]} fontFamily={FONT}>
            {NAZWA_CHAR[wyb.ch]}
          </text>
        </g>
      ) : (
        <g pointerEvents="none">
          <text x={W / 2} y={514} textAnchor="middle" fontSize={FS.small} fontFamily={FONT}>
            <tspan fill={KOL.metal}>metale</tspan>
            <tspan fill={C.muted}> · </tspan>
            <tspan fill={KOL.polmetal}>półmetale</tspan>
            <tspan fill={C.muted}> · </tspan>
            <tspan fill={KOL.niemetal}>niemetale</tspan>
            <tspan fill={C.muted}> · </tspan>
            <tspan fill={KOL.gaz}>gazy szlachetne</tspan>
          </text>
          <text x={W / 2} y={546} textAnchor="middle" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
            liczba w kółku = elektrony walencyjne
          </text>
        </g>
      )}
    </>
  );
}

export default function RodzinyPierwiastkow() {
  const scene = useScene();
  const uklad = String(useSceneValue("uklad", "grupa-1"));
  const wal = !!useSceneValue("walencyjne", false);
  const g = GRUPY[uklad];
  const o = OKRESY[uklad];
  const opis = g
    ? `${g.naglowek}: ${g.z.map((z) => `${EL(z).nazwa} ${konfiguracja(z).join(", ")}`).join("; ")}.`
    : `${(o ?? OKRESY["okres-3"]!).naglowek}.`;
  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Modele powłokowe atomów. ${opis}`}>
      {g ? <WidokGrupy g={g} wal={wal} /> : <WidokOkresu o={o ?? OKRESY["okres-3"]!} wal={wal} klucz={`${uklad}|${scene.step}`} />}
    </SvgStage>
  );
}
