/**
 * Utrwalanie żywności – „cztery nogi stołu” (2D, SVG). Zespół: B3 (biologia LO kl. III, lekcje
 * `psucie-i-utrwalanie-zywnosci` i `fermentacja-w-kuchni-i-przemysle`).
 *
 * U góry stół „rozwój mikroorganizmów” na czterech nogach z lekcji: woda (aktywność wody a_w), temperatura
 * (szybki rozwój w strefie 5–60 °C), pH (bakterie gnilne potrzebują odczynu zbliżonego do obojętnego), tlen
 * (pleśnie i tlenowce). Wybrana metoda utrwalania podcina jedną albo kilka nóg (różowe cięcie) albo tylko
 * je osłabia (bursztynowe – chłodzenie); podcięty stół się przechyla. Pod nogami – wartości z lekcji
 * (a_w świeżego produktu 0,98–0,99, dżemu ok. 0,75, liofilizatu poniżej 0,20; pH kiszonki 3,5–3,8;
 * temperatury metod). Na dole „lupa”: co metoda robi z drobnoustrojami – bakterie (różowe pałeczki) dzielą się,
 * zwalniają, śpią, giną, wysychają albo przechodzą plazmolizę; przetrwalniki (bursztynowe owale z grubą
 * osłoną) przeżywają wszystko oprócz UHT; pleśń (strzępki); w kiszonce pracują bakterie mlekowe (miętowe).
 * Obok: trwałość, wpływ na smak i witaminy oraz przykłady – z tabeli w lekcji. Rysunek jest schematem
 * (drobnoustroje ogromnie powiększone, ich liczba umowna).
 *
 * Elementy (id → YAML `parts`): "blat", "woda", "temperatura", "ph", "tlen", "lupa", "bakterie", "przetrwalniki",
 *   "plesn", "bakterie-mlekowe", "trwalosc", "smak".
 * Stan (`params` / `state` / `controls`):
 *   metoda ("blat") – "blat" | "lodowka" | "mrozenie" | "pasteryzacja" | "uht" | "suszenie" | "liofilizacja" |
 *                     "kiszenie" | "cukier-sol" | "map".
 */
import { SvgPart, SvgStage, seeded, useSceneValue } from "../kit";
import { B } from "./svg-wspolne";
import { FS, Napis, VB_H, VB_W } from "./kosc-laboratorium-wspolne";

type Metoda = "blat" | "lodowka" | "mrozenie" | "pasteryzacja" | "uht" | "suszenie" | "liofilizacja" | "kiszenie" | "cukier-sol" | "map";
type Noga = "ok" | "slaba" | "cieta";
type NogaId = "woda" | "temperatura" | "ph" | "tlen";
type Bakterie = "dziela" | "wolno" | "uspione" | "zabite" | "odwodnione" | "plazmoliza" | "zahamowane";

interface Opis {
  tytul: string;
  nogi: Record<NogaId, [Noga, string]>;
  bakterie: Bakterie;
  przetrwalniki: boolean;
  plesn: 0 | 1 | 2;
  mlekowe?: boolean;
  los: [string, string];
  trwalosc: string;
  smak: [string, string];
  przyklad: string;
}

const AW = "a_w";
const ZYWE: Record<NogaId, [Noga, string]> = {
  woda: ["ok", `${AW} 0,98–0,99`],
  temperatura: ["ok", "22 °C"],
  ph: ["ok", "obojętne"],
  tlen: ["ok", "jest"],
};

const METODY: Record<Metoda, Opis> = {
  blat: {
    tytul: "Świeży produkt na blacie",
    nogi: ZYWE,
    bakterie: "dziela",
    przetrwalniki: true,
    plesn: 2,
    los: ["bakterie dzielą się", "co 20–30 minut"],
    trwalosc: "ok. doby",
    smak: ["po dobie: kwaśnieje,", "gnije, pleśnieje"],
    przyklad: "świeże mleko, maliny",
  },
  lodowka: {
    tytul: "Chłodzenie (0–4 °C)",
    nogi: { ...ZYWE, temperatura: ["slaba", "0–4 °C"] },
    bakterie: "wolno",
    przetrwalniki: true,
    plesn: 1,
    los: ["dzielą się bardzo wolno –", "zimnolubne wciąż pracują"],
    trwalosc: "kilka dni",
    smak: ["niemal bez strat", "witamin i smaku"],
    przyklad: "mleko, mięso, sałatki",
  },
  mrozenie: {
    tytul: "Mrożenie (−18 °C)",
    nogi: { ...ZYWE, woda: ["cieta", "lód"], temperatura: ["cieta", "−18 °C"] },
    bakterie: "uspione",
    przetrwalniki: true,
    plesn: 0,
    los: ["uśpione, ale nie zabite –", "po rozmrożeniu się budzą"],
    trwalosc: "kilka miesięcy",
    smak: ["witaminy zachowane; lód", "może zmiękczyć owoce"],
    przyklad: "warzywa, owoce, ryby",
  },
  pasteryzacja: {
    tytul: "Pasteryzacja (72 °C, ok. 15 s)",
    nogi: { ...ZYWE, temperatura: ["cieta", "72 °C"] },
    bakterie: "zabite",
    przetrwalniki: true,
    plesn: 0,
    los: ["formy aktywne zabite,", "przetrwalniki przeżyły"],
    trwalosc: "1–2 tygodnie w lodówce",
    smak: ["naturalny smak,", "niewielkie straty witamin"],
    przyklad: "mleko, soki chłodnicze",
  },
  uht: {
    tytul: "UHT (135–150 °C, 2–4 s)",
    nogi: { ...ZYWE, temperatura: ["cieta", "135–150 °C"] },
    bakterie: "zabite",
    przetrwalniki: false,
    plesn: 0,
    los: ["zabite też przetrwalniki;", "jałowy, szczelny karton"],
    trwalosc: "3–6 miesięcy bez lodówki",
    smak: ["lekko „gotowany” posmak,", "umiarkowane straty witamin"],
    przyklad: "mleko w kartonach",
  },
  suszenie: {
    tytul: "Suszenie ciepłym powietrzem",
    nogi: { ...ZYWE, woda: ["cieta", `${AW} bardzo niska`] },
    bakterie: "odwodnione",
    przetrwalniki: true,
    plesn: 0,
    los: ["bez wolnej wody", "nie mogą się dzielić"],
    trwalosc: "wiele miesięcy",
    smak: ["kurczy się i ciemnieje,", "traci sporo witaminy C"],
    przyklad: "rodzynki, śliwki, grzyby",
  },
  liofilizacja: {
    tytul: "Liofilizacja (mróz + próżnia)",
    nogi: { ...ZYWE, woda: ["cieta", `${AW} < 0,20`] },
    bakterie: "odwodnione",
    przetrwalniki: true,
    plesn: 0,
    los: ["lód sublimuje – bez wody", "drobnoustroje nie rosną"],
    trwalosc: "lata",
    smak: ["kształt, aromat", "i 90–95% witamin"],
    przyklad: "owoce, żywność na wyprawy",
  },
  kiszenie: {
    tytul: "Kiszenie (fermentacja mlekowa)",
    nogi: { ...ZYWE, ph: ["cieta", "pH 3,5–3,8"], tlen: ["cieta", "brak"] },
    bakterie: "zahamowane",
    przetrwalniki: true,
    plesn: 0,
    mlekowe: true,
    los: ["gnilne zahamowane,", "pracują bakterie mlekowe"],
    trwalosc: "miesiące",
    smak: ["kwaskowaty; zostaje", "witamina C i żywe bakterie"],
    przyklad: "kapusta i ogórki kiszone",
  },
  "cukier-sol": {
    tytul: "Dużo cukru albo soli",
    nogi: { ...ZYWE, woda: ["cieta", `${AW} ok. 0,75`] },
    bakterie: "plazmoliza",
    przetrwalniki: true,
    plesn: 1,
    los: ["plazmoliza: woda ucieka", "z komórek bakterii"],
    trwalosc: "wiele miesięcy",
    smak: ["słodkie albo słone –", "w diecie z umiarem"],
    przyklad: "dżemy, konfitury, śledzie",
  },
  map: {
    tytul: "Próżnia albo MAP (N₂ + CO₂)",
    nogi: { ...ZYWE, tlen: ["cieta", "brak"], temperatura: ["slaba", "0–4 °C"] },
    bakterie: "wolno",
    przetrwalniki: true,
    plesn: 0,
    los: ["bez O₂ pleśnie i tlenowce", "nie rosną; CO₂ zakwasza"],
    trwalosc: "kilkukrotnie dłuższa",
    smak: ["świeży smak i witaminy", "bez gotowania"],
    przyklad: "sery, wędliny, orzechy",
  },
};

const NOGI: { id: NogaId; x: number; nazwa: string }[] = [
  { id: "woda", x: 130, nazwa: "woda" },
  { id: "temperatura", x: 250, nazwa: "temperatura" },
  { id: "ph", x: 370, nazwa: "pH" },
  { id: "tlen", x: 490, nazwa: "tlen" },
];

const KOL = {
  blat: "#3a3550",
  noga: "#b9b5cf",
  ciecie: B.pink,
  slaba: B.sun,
  bakteria: B.pink,
  spiaca: "#8a90b8",
  martwa: "#5f5d76",
  przetrwalnik: "#d9a441",
  plesn: "#e4a6c0",
  mlekowa: B.mint,
} as const;

/** napis z „a_w” jako a z indeksem w */
function ZIndeksem({ x, y, text, color, size = FS.small, anchor = "middle", weight = 400 }: { x: number; y: number; text: string; color: string; size?: number; anchor?: "start" | "middle" | "end"; weight?: number }) {
  const parts = text.split(AW);
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={color} fontWeight={weight} fontFamily="Inter Variable, Inter, system-ui, sans-serif" pointerEvents="none">
      {parts.map((p, i) => (
        <tspan key={i}>
          {i > 0 && (
            <>
              <tspan>a</tspan>
              <tspan dy={5} fontSize={size * 0.7}>
                w
              </tspan>
              <tspan dy={-5}> </tspan>
            </>
          )}
          {i > 0 ? p.replace(/^ /, "") : p}
        </tspan>
      ))}
    </text>
  );
}

const LUPA = { x: 150, y: 450, r: 114 };
const rnd = seeded(17);
const wLupie = (n: number, rMax: number) =>
  Array.from({ length: n }, () => {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * rMax;
    return { x: LUPA.x + r * Math.cos(a), y: LUPA.y + r * Math.sin(a), rot: rnd() * 180 };
  });
const POZ_B = wLupie(14, 88);
const POZ_P = [
  { x: LUPA.x - 52, y: LUPA.y + 46, rot: 20 },
  { x: LUPA.x + 58, y: LUPA.y - 40, rot: 70 },
  { x: LUPA.x + 30, y: LUPA.y + 70, rot: 130 },
];
const POZ_M = wLupie(10, 84);

function Bakteria({ x, y, rot, stan }: { x: number; y: number; rot: number; stan: Bakterie }) {
  const t = `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)})`;
  if (stan === "zabite")
    return (
      <g transform={t}>
        <rect x={-11} y={-4.5} width={22} height={9} rx={4.5} fill="none" stroke={KOL.martwa} strokeWidth={1.5} strokeDasharray="3 3" />
        <path d="M-4,-4 l8,8 M4,-4 l-8,8" stroke={KOL.martwa} strokeWidth={1.5} />
      </g>
    );
  if (stan === "odwodnione") return <path transform={t} d="M-11,0 q3,-4 6,0 t6,0 t6,0 t5,0" fill="none" stroke={KOL.spiaca} strokeWidth={3} strokeLinecap="round" />;
  if (stan === "plazmoliza")
    return (
      <g transform={t}>
        <rect x={-11} y={-4.5} width={22} height={9} rx={4.5} fill="none" stroke={KOL.bakteria} strokeWidth={1.5} />
        <ellipse cx={0} cy={0} rx={5} ry={2.6} fill={KOL.bakteria} />
      </g>
    );
  const kolor = stan === "uspione" ? KOL.spiaca : KOL.bakteria;
  return <rect transform={t} x={-11} y={-4.5} width={22} height={9} rx={4.5} fill={kolor} opacity={stan === "zahamowane" ? 0.55 : 1} />;
}

export default function UtrwalanieZywnosci() {
  const mIn = String(useSceneValue<string>("metoda", "blat"));
  const metoda: Metoda = mIn in METODY ? (mIn as Metoda) : "blat";
  const M = METODY[metoda];

  const ciete = NOGI.filter((n) => M.nogi[n.id][0] === "cieta");
  const slabe = NOGI.filter((n) => M.nogi[n.id][0] === "slaba");
  const sx = ciete.length ? ciete.reduce((s, n) => s + n.x, 0) / ciete.length - 310 : 0;
  const przechyl = ciete.length ? (sx < 0 ? -1 : 1) * Math.min(6, 3 * ciete.length) : 0;
  const stanStolu = ciete.length
    ? M.bakterie === "zabite"
      ? M.przetrwalniki
        ? "podcięta noga: przeżyły przetrwalniki"
        : "podcięta noga: drobnoustroje zabite"
      : "podcięta noga: rozwój wstrzymany"
    : slabe.length
      ? "osłabiona noga: psucie zwalnia"
      : "stół stoi pewnie: psucie trwa";

  const nB = M.bakterie === "dziela" ? 14 : M.bakterie === "wolno" || M.bakterie === "zahamowane" ? 7 : 9;
  const dzielace = M.bakterie === "dziela" ? [0, 3, 6, 9] : [];

  return (
    <SvgStage viewBox={`0 0 ${VB_W} ${VB_H}`} role="img" aria-label={`${M.tytul}. ${M.los.join(" ")}. Trwałość: ${M.trwalosc}.`}>
      <Napis x={20} y={36} size={FS.big} color={B.text} weight={700}>
        {M.tytul}
      </Napis>

      {/* nogi stołu */}
      {NOGI.map((n) => {
        const [stan, wart] = M.nogi[n.id];
        const kol = stan === "cieta" ? KOL.ciecie : stan === "slaba" ? KOL.slaba : B.muted;
        return (
          <SvgPart key={n.id} id={n.id} anchor={[n.x + 34, 132]}>
            {stan === "cieta" ? (
              <>
                <rect x={n.x - 15} y={100} width={30} height={52} rx={4} fill={KOL.noga} />
                <rect x={n.x - 15} y={176} width={30} height={56} rx={4} fill={KOL.noga} />
                <path d={`M${n.x - 26},${160} l10,6 l10,-6 l10,6 l10,-6 l10,6`} fill="none" stroke={KOL.ciecie} strokeWidth={3.5} strokeLinejoin="round" />
              </>
            ) : stan === "slaba" ? (
              <rect x={n.x - 9} y={100} width={18} height={132} rx={4} fill={KOL.noga} opacity={0.55} stroke={KOL.slaba} strokeWidth={2.5} strokeDasharray="7 5" />
            ) : (
              <rect x={n.x - 15} y={100} width={30} height={132} rx={4} fill={KOL.noga} />
            )}
            <Napis x={n.x} y={260} size={FS.txt} anchor="middle" color={B.text} weight={700}>
              {n.nazwa}
            </Napis>
            <ZIndeksem x={n.x} y={286} text={wart} color={kol} weight={stan === "ok" ? 400 : 700} />
          </SvgPart>
        );
      })}

      {/* blat */}
      <SvgPart id="blat" anchor={[548, 70]}>
        <g transform={`rotate(${przechyl} ${sx < 0 ? 470 : 150} 88)`}>
          <rect x={62} y={70} width={476} height={34} rx={8} fill={KOL.blat} stroke={ciete.length ? KOL.ciecie : B.muted} strokeWidth={2} />
          <Napis x={300} y={94} size={FS.small} anchor="middle" color={B.text} weight={700}>
            rozwój mikroorganizmów
          </Napis>
        </g>
      </SvgPart>
      <Napis x={20} y={316} size={FS.small} color={ciete.length ? KOL.ciecie : slabe.length ? KOL.slaba : B.text} weight={700}>
        {stanStolu}
      </Napis>

      {/* lupa z drobnoustrojami */}
      <SvgPart id="lupa" anchor={[LUPA.x - LUPA.r + 10, LUPA.y - LUPA.r + 18]}>
        <line x1={LUPA.x + 82} y1={LUPA.y + 82} x2={LUPA.x + 122} y2={LUPA.y + 122} stroke={B.muted} strokeWidth={12} strokeLinecap="round" />
        <circle cx={LUPA.x} cy={LUPA.y} r={LUPA.r} fill="#121126" stroke={B.muted} strokeWidth={4} />
      </SvgPart>
      {M.plesn > 0 && (
        <SvgPart id="plesn" anchor={[LUPA.x - 66, LUPA.y - 62]}>
          {(M.plesn === 2 ? [0, 1] : [0]).map((k) => {
            const x = LUPA.x - 70 + k * 96;
            const y = LUPA.y - 40 + k * 70;
            return (
              <path
                key={k}
                d={`M${x},${y} q14,-10 28,-4 q14,6 26,-6 M${x + 28},${y - 4} q2,-16 12,-24 M${x + 54},${y - 10} q10,10 8,24 M${x + 12},${y - 8} q-6,-14 2,-24`}
                fill="none"
                stroke={KOL.plesn}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            );
          })}
        </SvgPart>
      )}
      <SvgPart id="przetrwalniki" anchor={[LUPA.x + 92, LUPA.y + 44]}>
        {POZ_P.map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}>
            <ellipse rx={10} ry={6.5} fill={M.przetrwalniki ? KOL.przetrwalnik : "none"} stroke={M.przetrwalniki ? "#f3d48a" : KOL.martwa} strokeWidth={3} strokeDasharray={M.przetrwalniki ? undefined : "3 3"} />
            {!M.przetrwalniki && <path d="M-4,-4 l8,8 M4,-4 l-8,8" stroke={KOL.martwa} strokeWidth={1.5} />}
          </g>
        ))}
      </SvgPart>
      <SvgPart id="bakterie" anchor={[LUPA.x - 92, LUPA.y + 30]}>
        {POZ_B.slice(0, nB).map((b, i) => (
          <g key={i}>
            <Bakteria x={b.x} y={b.y} rot={b.rot} stan={M.bakterie} />
            {dzielace.includes(i) && (
              <Bakteria x={b.x + 23 * Math.cos((b.rot * Math.PI) / 180)} y={b.y + 23 * Math.sin((b.rot * Math.PI) / 180)} rot={b.rot} stan={M.bakterie} />
            )}
          </g>
        ))}
      </SvgPart>
      {M.mlekowe && (
        <SvgPart id="bakterie-mlekowe" anchor={[LUPA.x + 4, LUPA.y - 92]}>
          {POZ_M.map((b, i) => (
            <g key={i} transform={`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.rot.toFixed(0)})`}>
              <rect x={-9} y={-3.5} width={8} height={7} rx={3.5} fill={KOL.mlekowa} />
              <rect x={1} y={-3.5} width={8} height={7} rx={3.5} fill={KOL.mlekowa} />
            </g>
          ))}
        </SvgPart>
      )}

      {/* opis po prawej */}
      <Napis x={292} y={350} size={FS.small}>
        pod lupą:
      </Napis>
      <Napis x={292} y={376} size={FS.small} color={B.text} weight={700}>
        {M.los[0]}
      </Napis>
      <Napis x={292} y={400} size={FS.small} color={B.text} weight={700}>
        {M.los[1]}
      </Napis>
      <SvgPart id="trwalosc" anchor={[578, 430]}>
        <Napis x={292} y={440} size={FS.small}>
          trwałość:
        </Napis>
        <Napis x={292} y={466} size={FS.small} color={B.accent} weight={700}>
          {M.trwalosc}
        </Napis>
      </SvgPart>
      <SvgPart id="smak" anchor={[578, 500]}>
        <Napis x={292} y={506} size={FS.small}>
          smak i witaminy:
        </Napis>
        <Napis x={292} y={530} size={FS.small} color={B.text}>
          {M.smak[0]}
        </Napis>
        <Napis x={292} y={554} size={FS.small} color={B.text}>
          {M.smak[1]}
        </Napis>
      </SvgPart>
      <ZIndeksem x={292} y={590} text={`np. ${M.przyklad}`} color={B.dim} anchor="start" />
    </SvgStage>
  );
}
