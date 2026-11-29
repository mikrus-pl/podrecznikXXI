/**
 * Bioinformatyka i sztuczna inteligencja (2D, SVG) – dwa widoki (`widok`):
 *
 *  "sekwencje" – komputer porównuje sekwencje DNA litera po literze i zaznacza różnice (różowe, jak mutacja
 *                w `biologia/dna-i-mutacje`; kolory liter też stamtąd). Trzy przykłady z lekcji (`przyklad`):
 *                "pacjent" – gen pacjenta i zdrowy wzorzec: 1 różnica = mutacja; pod spodem skala: ludzki genom
 *                            ma ponad 3 000 000 000 liter – przy 1 literze na sekundę, bez przerwy, to ok. 95 lat
 *                            (3·10⁹ s : 31 557 600 s/rok ≈ 95,1), komputer robi to w kilka godzin (jak w lekcji);
 *                "wirus"   – próbki wirusa z kolejnych miesięcy: zmiany się dziedziczą i dochodzą nowe (1 → 2 → 3) –
 *                            tak widać nowy wariant;
 *                "edna"    – próbka wody z rzeki i baza DNA gatunków: pstrąg 0 różnic – to jego DNA.
 *                Przycisk „Porównaj” (ok. 1,6 s) przesuwa „kursor” przez wszystkie 16 pozycji.
 *  "ai"        – jak model AI uczy się z opisanych zdjęć RTG (schemat: dwa płuca, zmiana = jasna plamka):
 *                trening na zdjęciach ze szpitala A, gdzie każde zdjęcie ze zmianą ma w rogu literę „P” (aparat
 *                przenośny) – model uczy się „skrótu”: patrzy na literę, nie na płuca. Test w szpitalu A: 10 z 10,
 *                w szpitalu B (bez litery „P”): 6 z 10 = 60% (jak w lekcji). Trening na zdjęciach z wielu szpitali bez
 *                oznaczeń – model patrzy na płuca: w szpitalu B 9 z 10 (jedną słabą zmianę przeoczył – decyduje lekarz).
 *                Trafność liczona z kafelków w scenie.
 *
 * Elementy (id → YAML `parts`):
 *   sekwencje: "wzorzec", "porownywane", "roznice", "wynik", "skala"
 *   ai:        "dane-treningowe", "uwaga-modelu", "test", "trafnosc"
 * Stan (`params` / `state` / `controls`):
 *   widok ("sekwencje") – "sekwencje" | "ai",
 *   przyklad ("pacjent") – "pacjent" | "wirus" | "edna",
 *   porownaj (false) – różnice zaznaczone (przycisk w scenie przełącza),
 *   dane ("A") – "A" (szpital A, z literą „P”) | "rozne" (wiele szpitali, bez oznaczeń),
 *   trening (false) – model wytrenowany (pokazuje, na co patrzy),
 *   test ("brak") – "brak" | "A" | "B".
 */
import { useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";
import { FS, H, Head, Label, SvgButton, W, useOnce, wrap } from "./gamety-wspolne";

/* ════════════════════════════ widok „sekwencje” ════════════════════════════ */

/** kolory liter – jak w `biologia/dna-i-mutacje` */
const KOLOR: Record<string, string> = { A: "#e6c84f", T: B.violet, G: B.mint, C: B.cyan };
const MUT = B.pink;
const N = 16;
const TILE = 36;
const X0 = 24;

/** zamiana liter na podanych pozycjach */
function zmien(s: string, zmiany: [number, string][]) {
  const a = s.split("");
  for (const [i, l] of zmiany) a[i] = l;
  return a.join("");
}

interface Wiersz {
  nazwa: string;
  seq: string;
}
interface Przyklad {
  sub: string;
  wiersze: Wiersz[];
  wynik: [string, string];
  stopka: string;
}
const W_PAC = "ATGGCTTACCGAGTCA";
const W_WIR = "ATGCGTACCTGAAGTC";
const W_EDNA = "GCTAGCATTCGGATAC";
const PRZYKLADY: Record<string, Przyklad> = {
  pacjent: {
    sub: "gen pacjenta i zdrowy wzorzec",
    wiersze: [
      { nazwa: "zdrowy wzorzec genu", seq: W_PAC },
      { nazwa: "DNA pacjenta", seq: zmien(W_PAC, [[8, "T"]]) },
    ],
    wynik: ["1 różnica – mutacja", "w genie pacjenta"],
    stopka: "",
  },
  wirus: {
    sub: "próbki wirusa z kolejnych miesięcy",
    wiersze: [
      { nazwa: "styczeń (wzorzec)", seq: W_WIR },
      { nazwa: "marzec", seq: zmien(W_WIR, [[5, "C"]]) },
      { nazwa: "maj", seq: zmien(W_WIR, [[5, "C"], [10, "A"]]) },
      { nazwa: "lipiec", seq: zmien(W_WIR, [[5, "C"], [10, "A"], [13, "T"]]) },
    ],
    wynik: ["zmiany: 1 → 2 → 3", "– nowy wariant"],
    stopka: "Zmiany się dziedziczą i dochodzą nowe – tak śledzi się warianty wirusa.",
  },
  edna: {
    sub: "próbka wody z rzeki i baza gatunków",
    wiersze: [
      { nazwa: "DNA z próbki wody", seq: W_EDNA },
      { nazwa: "baza: pstrąg", seq: W_EDNA },
      { nazwa: "baza: szczupak", seq: zmien(W_EDNA, [[1, "T"], [6, "G"], [9, "T"], [14, "G"]]) },
      { nazwa: "baza: traszka", seq: zmien(W_EDNA, [[0, "A"], [3, "G"], [5, "T"], [8, "C"], [11, "A"], [12, "C"], [15, "T"]]) },
      { nazwa: "baza: żaba", seq: zmien(W_EDNA, [[2, "C"], [4, "A"], [7, "C"], [10, "A"], [13, "G"], [15, "G"]]) },
    ],
    wynik: ["pstrąg: 0 różnic", "– w rzece żyje pstrąg"],
    stopka: "Tak z próbki wody poznaje się gatunki.",
  },
};

const ROW0 = 116;
const PITCH = 84;
const LAT = 3e9 / (365.25 * 24 * 3600); // ≈ 95,1

function Litera({ x, y, l, mut, dim }: { x: number; y: number; l: string; mut: boolean; dim: boolean }) {
  const c = KOLOR[l] ?? B.muted;
  return (
    <g pointerEvents="none" opacity={dim ? 0.55 : 1}>
      <rect x={x + 2} y={y} width={TILE - 4} height={40} rx={7} fill={mut ? MUT : c} fillOpacity={mut ? 0.3 : 0.16} stroke={mut ? MUT : c} strokeWidth={mut ? 3 : 1.4} />
      <text x={x + TILE / 2} y={y + 29} textAnchor="middle" fontSize={FS} fontWeight={700} fill={mut ? "#ffffff" : c} fontFamily={FONT}>
        {l}
      </text>
    </g>
  );
}

function Sekwencje() {
  const scene = useScene();
  const anim = scene.motion > 0;
  const pRaw = useSceneValue<string>("przyklad", "pacjent");
  const klucz = pRaw === "wirus" || pRaw === "edna" ? pRaw : "pacjent";
  const pr = PRZYKLADY[klucz]!;
  const porownaj = !!useSceneValue<boolean>("porownaj", false);
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;

  const p = useOnce(porownaj ? `on|${klucz}` : "off", 1600, anim);
  // ile pozycji już sprawdzono (0…16)
  const skan = porownaj ? (p >= 1 ? N : Math.floor(clamp(p, 0, 1) * N)) : 0;
  const ref = pr.wiersze[0]!.seq;
  const roznice = (s: string) => s.split("").filter((l, i) => i < skan && l !== ref[i]).length;

  let w1 = "Kliknij „Porównaj”";
  let w2 = "– komputer szuka różnic";
  let wc: string = B.muted;
  if (porownaj && p < 1) {
    w1 = "porównuję…";
    w2 = `pozycja ${Math.min(N, skan + 1)} z ${N}`;
  } else if (porownaj) {
    [w1, w2] = pr.wynik;
    wc = B.accent;
  }

  const stopka = wrap(pr.stopka, 612, 24);

  return (
    <>
      <Head title="Porównanie sekwencji DNA" sub={pr.sub} />
      {pr.wiersze.map((r, wi) => {
        const y = ROW0 + wi * PITCH;
        const n = roznice(r.seq);
        const body = (
          <g>
            <Label x={X0} y={y} color={wi === 0 ? B.text : B.muted} fs={24} weight={wi === 0 ? 700 : 400}>
              {r.nazwa}
            </Label>
            {r.seq.split("").map((l, i) => (
              <Litera key={i} x={X0 + i * TILE} y={y + 12} l={l} mut={wi > 0 && i < skan && l !== ref[i]} dim={porownaj && i >= skan} />
            ))}
            {wi > 0 && porownaj && (
              <text x={650} y={y + 41} textAnchor="end" fontSize={FS} fontWeight={700} fill={n === 0 ? B.accent : MUT} fontFamily={FONT} pointerEvents="none">
                {n}
              </text>
            )}
          </g>
        );
        if (wi === 0)
          return (
            <SvgPart key={wi} id="wzorzec" anchor={[X0 + N * TILE + 18, y + 30]}>
              {body}
            </SvgPart>
          );
        if (wi === 1)
          return (
            <SvgPart key={wi} id="porownywane" anchor={[X0 + N * TILE + 18, y + 30]}>
              {body}
            </SvgPart>
          );
        return <g key={wi}>{body}</g>;
      })}

      {/* kursor porównania */}
      {porownaj && p < 1 && (
        <rect
          x={X0 + Math.min(N - 1, skan) * TILE}
          y={ROW0 + 4}
          width={TILE}
          height={(pr.wiersze.length - 1) * PITCH + 56}
          rx={8}
          fill={B.text}
          fillOpacity={0.06}
          stroke={B.text}
          strokeOpacity={0.5}
          strokeWidth={2}
          pointerEvents="none"
        />
      )}
      <SvgPart id="roznice" anchor={[650 - 10, ROW0 - 6]}>
        <Label x={650} y={ROW0} anchor="end" color={B.dim} fs={24}>
          {porownaj ? "różnic" : ""}
        </Label>
      </SvgPart>

      {klucz === "pacjent" && (
        <SvgPart id="skala" anchor={[16, 296]}>
          <rect x={16} y={284} width={628} height={232} rx={16} fill={B.panel} stroke={B.line} />
          <Label x={36} y={322} weight={700}>
            Cały ludzki genom:
          </Label>
          <Label x={36} y={356} color={B.accent} weight={700} fs={30}>
            ponad 3 000 000 000 liter
          </Label>
          <Label x={36} y={398} color={B.muted}>
            Człowiek, 1 litera na sekundę, bez przerwy:
          </Label>
          <Label x={36} y={432} weight={700}>
            {`ok. ${Math.round(LAT)} lat`}
          </Label>
          <Label x={36} y={474} color={B.muted}>
            Program komputerowy:
          </Label>
          <Label x={36} y={504} weight={700}>
            kilka godzin
          </Label>
        </SvgPart>
      )}
      {klucz !== "pacjent" &&
        stopka.slice(0, 2).map((l, i) => (
          <Label key={i} x={24} y={(klucz === "edna" ? 532 : 470) + i * 30} color={B.muted} fs={24}>
            {porownaj && p >= 1 ? l : ""}
          </Label>
        ))}

      <SvgButton x={24} y={560} w={220} h={76} label={porownaj ? "Od nowa" : "Porównaj"} onPress={() => setValue.current("porownaj", !porownaj)} />
      <SvgPart id="wynik" anchor={[260, 568]}>
        <rect x={256} y={560} width={392} height={76} fill="transparent" />
        <Label x={264} y={590} weight={700} color={wc}>
          {w1}
        </Label>
        <Label x={264} y={622} color={porownaj && p >= 1 ? B.text : B.muted}>
          {w2}
        </Label>
      </SvgPart>
    </>
  );
}

/* ════════════════════════════ widok „ai” ════════════════════════════ */

type Plamka = 0 | 1 | 2; // brak, wyraźna, słaba
interface Zdj {
  plamka: Plamka;
  P: boolean;
  tlo: number; // odcień tła (inny aparat)
}
/** prawda według opisu lekarza: zmiana = jest plamka */
const choruje = (z: Zdj) => z.plamka > 0;

const TRENING: Record<"A" | "rozne", Zdj[]> = {
  A: [
    { plamka: 1, P: true, tlo: 0 },
    { plamka: 0, P: false, tlo: 0 },
    { plamka: 1, P: true, tlo: 0 },
    { plamka: 0, P: false, tlo: 0 },
    { plamka: 1, P: true, tlo: 0 },
    { plamka: 0, P: false, tlo: 0 },
  ],
  rozne: [
    { plamka: 1, P: false, tlo: 0 },
    { plamka: 0, P: false, tlo: 1 },
    { plamka: 1, P: false, tlo: 2 },
    { plamka: 0, P: false, tlo: 2 },
    { plamka: 1, P: false, tlo: 1 },
    { plamka: 0, P: false, tlo: 0 },
  ],
};
const CHORE = [1, 4, 6, 9];
const TEST: Record<"A" | "B", Zdj[]> = {
  A: Array.from({ length: 10 }, (_, i) => ({ plamka: CHORE.includes(i) ? 1 : 0, P: CHORE.includes(i), tlo: 0 }) as Zdj),
  B: Array.from({ length: 10 }, (_, i) => ({ plamka: i === 6 ? 2 : CHORE.includes(i) ? 1 : 0, P: false, tlo: 1 }) as Zdj),
};
/** co odpowiada model: wytrenowany w szpitalu A patrzy na literę „P”, z wielu szpitali – na wyraźną plamkę */
const model = (dane: "A" | "rozne", z: Zdj) => (dane === "A" ? z.P : z.plamka === 1);

const TLA = ["#14141d", "#1b1a26", "#11161d"];

function Rtg({ x, y, s, z, ring }: { x: number; y: number; s: number; z: Zdj; ring?: "P" | "plamka" | null }) {
  const k = s / 92;
  const px = x + 30 * k;
  const py = y + 50 * k;
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={s} height={s} rx={8 * k} fill={TLA[z.tlo]} stroke={B.line} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${x + 14 * k} ${y + (30 + i * 14) * k} Q${x + 46 * k} ${y + (22 + i * 14) * k} ${x + 78 * k} ${y + (30 + i * 14) * k}`} fill="none" stroke="#3a3a4c" strokeWidth={1.5} />
      ))}
      <ellipse cx={x + 30 * k} cy={y + 52 * k} rx={14 * k} ry={28 * k} fill="#5a5d70" fillOpacity={0.8} />
      <ellipse cx={x + 62 * k} cy={y + 52 * k} rx={14 * k} ry={28 * k} fill="#5a5d70" fillOpacity={0.8} />
      {z.plamka > 0 && <circle cx={px} cy={py} r={(z.plamka === 1 ? 6 : 4.5) * k} fill="#f4f2ff" fillOpacity={z.plamka === 1 ? 0.95 : 0.4} />}
      {z.P && (
        <text x={x + s - 9 * k} y={y + 20 * k} textAnchor="end" fontSize={18 * k + 6} fontWeight={700} fill="#d8d6e4" fontFamily={FONT}>
          P
        </text>
      )}
      {ring === "P" && z.P && <circle cx={x + s - 16 * k} cy={y + 14 * k} r={16 * k} fill="none" stroke={B.accent} strokeWidth={3} />}
      {ring === "plamka" && z.plamka > 0 && <circle cx={px} cy={py} r={15 * k} fill="none" stroke={B.accent} strokeWidth={3} />}
    </g>
  );
}

function Ai() {
  const daneRaw = useSceneValue<string>("dane", "A");
  const dane: "A" | "rozne" = daneRaw === "rozne" ? "rozne" : "A";
  const trening = !!useSceneValue<boolean>("trening", false);
  const testRaw = useSceneValue<string>("test", "brak");
  const test: "brak" | "A" | "B" = testRaw === "A" || testRaw === "B" ? testRaw : "brak";
  const zbior = test === "brak" ? [] : TEST[test];
  const trafione = zbior.filter((z) => model(dane, z) === choruje(z)).length;
  const proc = zbior.length ? Math.round((trafione / zbior.length) * 100) : 0;

  const sub = !trening ? "dane: zdjęcia opisane przez lekarzy" : test === "brak" ? "trening: model szuka wzoru" : `test: nowe zdjęcia ze szpitala ${test}`;
  let opis = "";
  if (test !== "brak") {
    if (dane === "A" && test === "A") opis = "Litera „P” zawsze była przy zmianie – model trafia, choć patrzy nie tam, gdzie trzeba.";
    else if (dane === "A") opis = "W szpitalu B nie ma litery „P” – model nie widzi żadnej zmiany.";
    else if (test === "B") opis = "Model patrzy na płuca. Jedną słabą zmianę przeoczył – ostatnie słowo ma lekarz.";
    else opis = "Model patrzy na płuca i rozpoznaje wszystkie zmiany.";
  }
  const opisL = wrap(opis, 612, 24);

  return (
    <>
      <Head title="Jak AI uczy się z przykładów" sub={sub} />

      <SvgPart id="dane-treningowe" anchor={[14, 116]}>
        <Label x={24} y={114} color={B.muted} fs={24}>
          {dane === "A" ? "trening: zdjęcia ze szpitala A" : "trening: wiele szpitali, bez oznaczeń"}
        </Label>
        {TRENING[dane].map((z, i) => (
          <g key={i}>
            <Rtg x={24 + i * 100} y={126} s={92} z={z} ring={trening ? (dane === "A" ? "P" : "plamka") : null} />
            <Label x={24 + i * 100 + 46} y={244} anchor="middle" color={choruje(z) ? B.sun : B.muted} fs={24}>
              {choruje(z) ? "zmiana" : "zdrowe"}
            </Label>
          </g>
        ))}
      </SvgPart>

      <SvgPart id="uwaga-modelu" anchor={[14, 274]}>
        <rect x={12} y={258} width={636} height={40} fill="transparent" />
        <Label x={24} y={286} color={trening ? B.accent : B.dim} weight={trening ? 700 : 400}>
          {trening ? (dane === "A" ? "model patrzy na: literę „P” w rogu" : "model patrzy na: plamkę w płucu") : "model jeszcze się nie uczył"}
        </Label>
      </SvgPart>

      <SvgPart id="test" anchor={[14, 344]}>
        <Label x={24} y={336} color={B.muted} fs={24}>
          {test === "brak" ? "test: jeszcze nie" : `test: 10 nowych zdjęć ze szpitala ${test}`}
        </Label>
        {zbior.map((z, i) => {
          const x = 24 + i * 61;
          const tak = model(dane, z);
          const ok = tak === choruje(z);
          return (
            <g key={i} pointerEvents="none">
              <Rtg x={x} y={350} s={56} z={z} />
              {tak && <rect x={x - 3} y={347} width={62} height={62} rx={9} fill="none" stroke={B.accent} strokeWidth={3} />}
              <text x={x + 28} y={440} textAnchor="middle" fontSize={FS} fontWeight={700} fill={ok ? B.accent : B.pink} fontFamily={FONT}>
                {ok ? "✓" : "✕"}
              </text>
            </g>
          );
        })}
        {test === "brak" && (
          <rect x={24} y={350} width={605} height={56} rx={10} fill="none" stroke={B.line} strokeDasharray="6 8" />
        )}
      </SvgPart>

      <SvgPart id="trafnosc" anchor={[14, 478]}>
        <rect x={12} y={460} width={636} height={120} fill="transparent" />
        {test !== "brak" && (
          <>
            <Label x={24} y={492} weight={700} fs={30} color={proc >= 90 ? B.accent : B.pink}>
              {`trafność: ${trafione} z ${zbior.length} = ${proc}%`}
            </Label>
            {opisL.slice(0, 2).map((l, i) => (
              <Label key={i} x={24} y={528 + i * 30} color={B.text} fs={24}>
                {l}
              </Label>
            ))}
          </>
        )}
      </SvgPart>
      <Label x={24} y={626} color={B.dim} fs={24}>
        {test === "brak" ? "zmiana = jasna plamka w płucu (schemat)" : "ramka – model: zmiana · ✓ ✕ – zgodnie z lekarzem"}
      </Label>
    </>
  );
}

/* ════════════════════════════ scena ════════════════════════════ */

export default function Bioinformatyka() {
  const widokRaw = useSceneValue<string>("widok", "sekwencje");
  const widok = widokRaw === "ai" ? "ai" : "sekwencje";
  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        widok === "sekwencje"
          ? "Porównanie sekwencji DNA litera po literze: różnice są zaznaczone."
          : "Model AI uczy się z opisanych zdjęć RTG i jest sprawdzany na nowych zdjęciach."
      }
    >
      {widok === "sekwencje" ? <Sekwencje /> : <Ai />}
    </SvgStage>
  );
}
