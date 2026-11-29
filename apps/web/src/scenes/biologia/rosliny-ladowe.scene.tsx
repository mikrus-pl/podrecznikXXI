/**
 * Rośliny lądowe (2D, SVG) – od mchów i paproci do roślin nasiennych.
 * Widok „grupy”: cztery rośliny z lekcji (mech płonnik, paproć narecznica, sosna zwyczajna, jabłoń) – jedna naraz,
 *   w tej samej ramce (umownie: NIE w skali, prawdziwy rozmiar podpisany). Pod rysunkiem cztery cechy z tabeli lekcji:
 *   organy podziemne, pobieranie i przewodzenie wody, sposób rozmnażania, czy do zapłodnienia potrzeba wody.
 *   Przełącznik `pokaz` nakłada na rysunek drogę wody albo rozsiewanie (przycisk w scenie: zarodniki / nagie nasiona /
 *   kwiat → owoc; start – pauza – dalej – jeszcze raz, po końcu stoi).
 * Widok „lupa” (laboratorium – obserwacja makroskopowa): igły sosny i świerka, łuska szyszki z nagimi nasionami,
 *   liść, kwiat i przekrojony owoc jabłoni, pęd mchu, liść paproci od spodu oraz szkic porównawczy
 *   „nasiona nagie – nasiona okryte”.
 *
 * Elementy (id → YAML `parts`):
 *   grupy: "ped", "podziemne", "rozsiewanie", "cechy";
 *   lupa: "igly", "luska", "nasiono", "skrzydelko", "blaszka", "nerwy", "ogonek", "platki", "preciki", "slupek",
 *         "dzialki", "owocnia", "gniazdo", "zarodnia", "listki", "chwytniki", "zarodnie".
 *   Kliknięcie elementu z innego okazu (tryb „Odkrywaj”) samo przełącza rysunek na właściwy okaz.
 * Stan (`controls` / `state` / `params`):
 *   widok  ("grupy")   – "grupy" | "lupa",
 *   grupa  ("mech")    – "mech" | "paproc" | "sosna" | "jablon",
 *   pokaz  ("budowa")  – "budowa" | "woda" | "rozmnazanie",
 *   koniec (false)     – stan końcowy rozsiewania bez animacji (dla kroków przewodnika),
 *   okaz   ("igly")    – "igly" | "luska" | "lisc" | "kwiat" | "owoc" | "mech" | "paproc" | "szkic".
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";
import { Guzik, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { KOMORY, LiscPaproci, Lupa, Luska, PedMchu, Podpis, PrzekrojJablka, R, SpodLiscia, Wiersz, osLiscia, zarodnieNaOdcinku } from "./rosliny-ladowe-wspolne";

type Pt = [number, number];
type Grupa = "mech" | "paproc" | "sosna" | "jablon";
type Pokaz = "budowa" | "woda" | "rozmnazanie";
type Okaz = "igly" | "luska" | "lisc" | "kwiat" | "owoc" | "mech" | "paproc" | "szkic";
const GRUPY: readonly Grupa[] = ["mech", "paproc", "sosna", "jablon"];
const OKAZY: readonly Okaz[] = ["igly", "luska", "lisc", "kwiat", "owoc", "mech", "paproc", "szkic"];

const OPIS_GRUPY: Record<Grupa, { guzik: string; tytul: string; rozmiar: string; cechy: [string, string, string, string]; start: string }> = {
  mech: {
    guzik: "mech",
    tytul: "mchy · rośliny zarodnikowe",
    rozmiar: "naprawdę: kilka cm",
    cechy: ["chwytniki, brak korzeni", "całą powierzchnią ciała", "zarodniki z zarodni", "tak – kropla wody"],
    start: "Wysyp zarodniki",
  },
  paproc: {
    guzik: "paproć",
    tytul: "paprocie · rośliny zarodnikowe",
    rozmiar: "naprawdę: do ok. 1 m",
    cechy: ["korzenie i kłącze", "tkanki przewodzące", "zarodniki spod liści", "tak"],
    start: "Wysyp zarodniki",
  },
  sosna: {
    guzik: "sosna",
    tytul: "nagonasienne · rośliny nasienne",
    rozmiar: "naprawdę: ponad 30 m",
    cechy: ["korzenie", "tkanki przewodzące", "nagie nasiona w szyszce", "nie: pyłek niesie wiatr"],
    start: "Wysyp nasiona",
  },
  jablon: {
    guzik: "jabłoń",
    tytul: "okrytonasienne · rośliny nasienne",
    rozmiar: "naprawdę: kilka metrów",
    cechy: ["korzenie", "tkanki przewodzące", "nasiona ukryte w owocu", "nie: pyłek niosą owady"],
    start: "Kwiat → owoc",
  },
};
const NAZWY_CECH = ["pod ziemią", "woda", "rozmnażanie", "woda do zapłodnienia?"] as const;

const OPIS_OKAZU: Record<Okaz, [string, string, string]> = {
  igly: ["Igły – liście nagonasiennych", "Wąskie, sztywne, pokryte woskiem – tracą mało wody.", "Sosna: po dwie z krótkopędu. Świerk: pojedynczo."],
  luska: ["Łuska szyszki sosny", "Nasiona leżą na łusce odkryte – są nagie.", "Skrzydełko niesie je z wiatrem. Owocu nie ma."],
  lisc: ["Liść jabłoni", "Szeroka, płaska blaszka z siecią nerwów", "i ogonek liściowy."],
  kwiat: ["Kwiat jabłoni (przekrój, schemat)", "W środku słupek, wokół pręciki z pyłkiem,", "płatki korony i zielone działki kielicha."],
  owoc: ["Jabłko przekrojone w poprzek", "Owocnia otacza gniazdo nasienne – pięć komór.", "Nasiona są okryte: stąd „okrytonasienne”."],
  mech: ["Pęd mchu (płonnik)", "Drobne listki, chwytniki zamiast korzeni.", "Zarodnia z zarodnikami – nasion brak."],
  paproc: ["Liść paproci od spodu", "Brązowe kropki to skupienia zarodni.", "Są w nich zarodniki – nasion brak."],
  szkic: ["Szkic: gdzie leżą nasiona?", "Nagonasienne – na łusce szyszki, odkryte.", "Okrytonasienne – wewnątrz owocu."],
};

/** okaz, na którym widać dany element (tryb „Odkrywaj”) */
const OKAZ_ELEMENTU: Record<string, Okaz> = {
  igly: "igly",
  luska: "luska",
  skrzydelko: "luska",
  blaszka: "lisc",
  nerwy: "lisc",
  ogonek: "lisc",
  platki: "kwiat",
  preciki: "kwiat",
  slupek: "kwiat",
  dzialki: "kwiat",
  owocnia: "owoc",
  gniazdo: "owoc",
  zarodnia: "mech",
  listki: "mech",
  chwytniki: "mech",
  zarodnie: "paproc",
};
const ELEMENTY_GRUP = ["ped", "podziemne", "rozsiewanie", "cechy"];

const T = 3; // czas rozsiewania (s)
const GRUNT = 350;

const pl = (a: Pt[]) => a.map((q) => q.join(",")).join(" ");

/** Droga wody: niebieska linia z grotami. */
function DrogaWody({ pts }: { pts: Pt[] }) {
  const groty: ReactElement[] = [];
  for (let i = 1; i < pts.length; i += 2) {
    const a = pts[i - 1]!;
    const b = pts[i]!;
    const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    groty.push(<path key={i} d="M-7,-8 L5,0 L-7,8" transform={`translate(${b[0]} ${b[1]}) rotate(${ang})`} fill="none" stroke={R.woda} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />);
  }
  return (
    <g pointerEvents="none">
      <polyline points={pl(pts)} fill="none" stroke={R.woda} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={0.9} />
      {groty}
    </g>
  );
}

const korzenie = (x: number, konce: Pt[]) =>
  konce.map(([ex, ey], i) => <path key={i} d={`M${x},${GRUNT} Q${(x + ex) / 2},${GRUNT + 14} ${ex},${ey}`} fill="none" stroke={R.drewno} strokeWidth={i % 2 ? 3 : 5} strokeLinecap="round" />);

export default function RoslinyLadowe() {
  const scene = useScene();
  const rawWidok = useSceneValue<string>("widok", "grupy");
  const rawGrupa = useSceneValue<string>("grupa", "mech");
  const rawPokaz = useSceneValue<string>("pokaz", "budowa");
  const rawOkaz = useSceneValue<string>("okaz", "igly");
  const koniec = !!useSceneValue("koniec", false);

  const grupa: Grupa = GRUPY.includes(rawGrupa as Grupa) ? (rawGrupa as Grupa) : "mech";
  const pokaz: Pokaz = rawPokaz === "woda" || rawPokaz === "rozmnazanie" ? rawPokaz : "budowa";
  let okaz: Okaz = OKAZY.includes(rawOkaz as Okaz) ? (rawOkaz as Okaz) : "igly";
  let widok: "grupy" | "lupa" = rawWidok === "lupa" ? "lupa" : "grupy";
  const a = scene.active;
  if (a && OKAZ_ELEMENTU[a]) {
    widok = "lupa";
    okaz = OKAZ_ELEMENTU[a]!;
  } else if (a === "nasiono") {
    widok = "lupa";
    if (okaz !== "luska" && okaz !== "owoc" && okaz !== "szkic") okaz = "luska";
  } else if (a && ELEMENTY_GRUP.includes(a)) widok = "grupy";

  const play = usePlay(`${grupa}|${pokaz}`, T, scene.motion > 0);
  const k = koniec ? 1 : clamp(play.t / T, 0, 1);
  const G = OPIS_GRUPY[grupa];

  /* ───── widok „grupy” ───── */
  const rysunekGrupy = () => {
    const rozm = pokaz === "rozmnazanie";
    const wodaOn = pokaz === "woda";
    if (grupa === "mech") {
      const kap: Pt = [260, GRUNT - 150 - 76];
      return (
        <>
          <SvgPart id="ped" anchor={[118, 250]}>
            <PedMchu x={180} y0={GRUNT} h={120} />
            <PedMchu x={260} y0={GRUNT} h={150} zarodnia />
            <PedMchu x={340} y0={GRUNT} h={105} />
            <Podpis x={400} y={262} to={[362, 268]}>
              listki
            </Podpis>
          </SvgPart>
          <SvgPart id="podziemne" anchor={[250, 408]}>
            <rect x={120} y={GRUNT + 2} width={240} height={76} fill="transparent" />
            <Podpis x={30} y={402} to={[168, 384]}>
              chwytniki
            </Podpis>
          </SvgPart>
          <SvgPart id="rozsiewanie" anchor={[222, 124]}>
            <ellipse cx={kap[0]} cy={kap[1]} rx={16} ry={22} fill="transparent" />
            <Podpis x={292} y={132} to={[274, 126]}>
              zarodnia
            </Podpis>
            {rozm &&
              k > 0 &&
              Array.from({ length: 11 }, (_, i) => {
                const ang = ((-160 + i * 14) * Math.PI) / 180;
                const d = k * (46 + (i % 3) * 30);
                return <circle key={i} cx={kap[0] + Math.cos(ang) * d * 1.5} cy={kap[1] - 14 + Math.sin(ang) * d * 0.7 + k * k * 30} r={3.5} fill={R.zarodnik} />;
              })}
            {rozm &&
              [180, 340].map((x, i) => (
                <path key={i} d={`M${x},${GRUNT - (i ? 105 : 120) - 34} q-11,17 0,24 q11,-7 0,-24 Z`} fill={R.woda} />
              ))}
          </SvgPart>
          {wodaOn && (
            <g pointerEvents="none">
              {[180, 260, 340].flatMap((x, j) =>
                [0, 1, 2].flatMap((r) =>
                  [-1, 1].map((sg) => {
                    const y = GRUNT - 24 - r * 36 - j * 4;
                    return (
                      <g key={`${j}${r}${sg}`}>
                        <circle cx={x + sg * 36} cy={y} r={5} fill={R.woda} />
                        <line x1={x + sg * 29} y1={y + 2} x2={x + sg * 12} y2={y + 6} stroke={R.woda} strokeWidth={2} />
                      </g>
                    );
                  }),
                ),
              )}
            </g>
          )}
        </>
      );
    }
    if (grupa === "paproc") {
      const A: Pt = [236, GRUNT + 22];
      const liscie: [Pt, Pt, Pt][] = [
        [[210, GRUNT + 22], [150, 300], [96, 168]],
        [A, [228, 250], [262, 124]],
        [[262, GRUNT + 22], [352, 320], [396, 182]],
      ];
      const sori = zarodnieNaOdcinku(500, 212, 0.52);
      return (
        <>
          <SvgPart id="ped" anchor={[150, 150]}>
            {liscie.map(([p, c, q], i) => (
              <LiscPaproci key={i} a={p} c={c} b={q} L={i === 1 ? 38 : 32} />
            ))}
            {/* młody liść zwinięty jak pastorał */}
            <path d={`M300,${GRUNT + 20} Q318,330 326,296 a17,17 0 1 0 -22,-12 a9,9 0 1 0 12,6`} fill="none" stroke={R.zielen} strokeWidth={6} strokeLinecap="round" />
          </SvgPart>
          <SvgPart id="podziemne" anchor={[330, 396]}>
            {[170, 200, 232, 262, 292].map((x, i) => (
              <path key={i} d={`M${x},${GRUNT + 30} q${i % 2 ? 8 : -8},22 ${i % 2 ? -4 : 4},44`} fill="none" stroke={R.drewno} strokeWidth={2.5} strokeLinecap="round" />
            ))}
            <line x1={160} y1={GRUNT + 28} x2={306} y2={GRUNT + 22} stroke={R.drewno} strokeWidth={20} strokeLinecap="round" />
            <Podpis x={30} y={382} to={[152, 378]}>
              kłącze
            </Podpis>
            <Podpis x={30} y={424} to={[166, 414]}>
              korzenie
            </Podpis>
          </SvgPart>
          <SvgPart id="rozsiewanie" anchor={[440, 170]}>
            <circle cx={500} cy={212} r={64} fill="rgba(255,255,255,0.04)" stroke={B.muted} strokeWidth={2.5} />
            <line x1={440} y1={234} x2={372} y2={262} stroke={B.muted} strokeWidth={1.5} strokeDasharray="4 5" />
            <SpodLiscia cx={500} cy={212} s={0.52} />
            <Wiersz x={500} y={302} anchor="middle" color={B.text} size={22}>
              zarodnie
            </Wiersz>
            <Wiersz x={500} y={327} anchor="middle" size={20}>
              (spód liścia)
            </Wiersz>
            {rozm &&
              k > 0 &&
              sori
                .filter((_, i) => i % 2 === 0)
                .map(([x, y], i) => <circle key={i} cx={x + k * ((i % 3) - 1) * 26} cy={y + k * (40 + (i % 4) * 22)} r={3.2} fill={R.zarodnik} />)}
          </SvgPart>
          {wodaOn && <DrogaWody pts={[[236, GRUNT + 72], [236, GRUNT + 26], ...osLiscia(liscie[1]![0], liscie[1]![1], liscie[1]![2], 6).slice(1)]} />}
        </>
      );
    }
    if (grupa === "sosna") {
      const korona: [number, number, number, number][] = [
        [300, 176, 92, 46],
        [244, 228, 72, 32],
        [362, 242, 66, 30],
      ];
      const szyszki: Pt[] = [
        [236, 252],
        [374, 266],
        [316, 214],
      ];
      return (
        <>
          <SvgPart id="ped" anchor={[196, 130]}>
            <rect x={288} y={194} width={24} height={GRUNT - 194} fill={R.drewno} />
            {korona.map(([cx, cy, rx, ry], j) => (
              <g key={j}>
                <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={R.zielenCiemna} fillOpacity={0.75} stroke={R.zielen} strokeWidth={2} />
                {Array.from({ length: 22 }, (_, i) => {
                  const an = (i / 22) * 2 * Math.PI + j;
                  const c = Math.cos(an);
                  const s = Math.sin(an);
                  return <line key={i} x1={cx + c * rx * 0.86} y1={cy + s * ry * 0.86} x2={cx + c * (rx + 11)} y2={cy + s * (ry + 11)} stroke={R.zielen} strokeWidth={2.5} strokeLinecap="round" />;
                })}
              </g>
            ))}
            <Podpis x={150} y={164} anchor="end" to={[204, 174]}>
              igły
            </Podpis>
          </SvgPart>
          <SvgPart id="podziemne" anchor={[330, 396]}>
            {korzenie(300, [
              [214, 402],
              [258, 424],
              [300, 428],
              [338, 422],
              [362, 398],
            ])}
            <Podpis x={30} y={414} to={[210, 402]}>
              korzenie
            </Podpis>
          </SvgPart>
          <SvgPart id="rozsiewanie" anchor={[420, 222]}>
            {szyszki.map(([x, y], i) => (
              <ellipse key={i} cx={x} cy={y} rx={9} ry={15} fill={R.drewno} stroke={R.drewnoCiemne} strokeWidth={1.5} />
            ))}
            <Podpis x={446} y={306} to={[382, 276]}>
              szyszka
            </Podpis>
            {rozm &&
              k > 0 &&
              [0, 1, 2, 3].map((i) => {
                const [sx, sy] = szyszki[i % 3]!;
                const x = sx + (sx < 300 ? -1 : 1) * k * (60 + i * 30);
                const y = sy + (GRUNT - 8 - sy) * k * k;
                return (
                  <g key={i} transform={`rotate(${k * 300 + i * 40} ${x} ${y})`}>
                    <ellipse cx={x + 12} cy={y} rx={15} ry={6.5} fill={R.skrzydelko} fillOpacity={0.8} />
                    <ellipse cx={x - 4} cy={y} rx={7} ry={5.5} fill={R.nasiono} stroke={B.accent} strokeWidth={1.5} />
                  </g>
                );
              })}
          </SvgPart>
          {wodaOn && <DrogaWody pts={[[300, GRUNT + 74], [300, GRUNT + 10], [300, 300], [300, 240], [300, 200], [300, 164]]} />}
        </>
      );
    }
    // jabłoń
    const miejsca: Pt[] = [
      [238, 190],
      [300, 150],
      [356, 196],
      [262, 250],
      [338, 256],
    ];
    return (
      <>
        <SvgPart id="ped" anchor={[196, 130]}>
          <rect x={288} y={280} width={24} height={GRUNT - 280} fill={R.drewno} />
          <path d="M300,300 L262,250 M300,300 L338,256" stroke={R.drewno} strokeWidth={8} strokeLinecap="round" />
          <circle cx={300} cy={205} r={92} fill={R.zielen} fillOpacity={0.4} stroke={R.zielen} strokeWidth={2} />
          {[
            [250, 150],
            [345, 150],
            [215, 225],
            [385, 226],
            [300, 205],
            [300, 262],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={15} ry={8} transform={`rotate(${i * 50} ${x} ${y})`} fill={R.zielen} fillOpacity={0.8} />
          ))}
        </SvgPart>
        <SvgPart id="podziemne" anchor={[330, 396]}>
          {korzenie(300, [
            [214, 402],
            [258, 424],
            [300, 428],
            [338, 422],
            [362, 398],
          ])}
          <Podpis x={30} y={414} to={[210, 402]}>
            korzenie
          </Podpis>
        </SvgPart>
        <SvgPart id="rozsiewanie" anchor={[420, 150]}>
          {miejsca.map(([x, y], i) => (
            <g key={i}>
              {k < 1 && (
                <g opacity={1 - k}>
                  {[0, 1, 2, 3, 4].map((p) => {
                    const an = ((p * 72 - 90) * Math.PI) / 180;
                    return <circle key={p} cx={x + Math.cos(an) * 7} cy={y + Math.sin(an) * 7} r={6} fill={R.platek} />;
                  })}
                  <circle cx={x} cy={y} r={4} fill={R.pylek} />
                </g>
              )}
              {k > 0 && <circle cx={x} cy={y + 4 * k} r={4 + 9 * k} fill={R.owoc} stroke="#7a2f28" strokeWidth={1.5} />}
            </g>
          ))}
          <Podpis x={150} y={150} anchor="end" to={[226, 186]}>
            {k >= 1 ? "owoc" : "kwiat"}
          </Podpis>
          {k >= 1 && (
            <>
              <circle cx={500} cy={222} r={62} fill="rgba(255,255,255,0.04)" stroke={B.muted} strokeWidth={2.5} />
              <line x1={440} y1={212} x2={370} y2={200} stroke={B.muted} strokeWidth={1.5} strokeDasharray="4 5" />
              <PrzekrojJablka x={500} y={222} s={0.31} zaznacz />
              <Wiersz x={500} y={312} anchor="middle" color={B.text} size={22}>
                nasiona w owocu
              </Wiersz>
            </>
          )}
        </SvgPart>
        {wodaOn && <DrogaWody pts={[[300, GRUNT + 74], [300, GRUNT + 10], [300, 320], [300, 290], [300, 250], [300, 200]]} />}
      </>
    );
  };

  const grupy = () => (
    <>
      {GRUPY.map((g, i) => {
        const on = g === grupa;
        const x = 10 + i * 146;
        const wybierz = () => {
          if (!on) scene.setValue("grupa", g);
        };
        return (
          <g
            key={g}
            role="button"
            tabIndex={0}
            aria-label={`Pokaż: ${OPIS_GRUPY[g].guzik}`}
            aria-pressed={on}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              wybierz();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                wybierz();
              }
            }}
          >
            <rect x={x} y={8} width={140} height={54} rx={27} fill={B.accent} fillOpacity={on ? 0.2 : 0.03} stroke={on ? B.accent : B.line} strokeWidth={on ? 2.5 : 1.5} />
            <text x={x + 70} y={43} textAnchor="middle" fontSize={23} fontWeight={on ? 700 : 400} fill={on ? B.accent : B.text} fontFamily={FONT} pointerEvents="none">
              {OPIS_GRUPY[g].guzik}
            </text>
          </g>
        );
      })}
      <Wiersz x={14} y={98} color={B.text} size={23} weight={700}>
        {G.tytul}
      </Wiersz>
      <Wiersz x={586} y={128} anchor="end" size={20}>
        {G.rozmiar}
      </Wiersz>
      <rect x={6} y={GRUNT} width={588} height={84} rx={6} fill={R.drewno} fillOpacity={0.1} pointerEvents="none" />
      <line x1={6} y1={GRUNT} x2={594} y2={GRUNT} stroke={R.drewno} strokeOpacity={0.7} strokeWidth={2} pointerEvents="none" />
      {rysunekGrupy()}
      {pokaz === "rozmnazanie" && !koniec && <Guzik x={384} y={GRUNT + 22} w={206} h={52} fs={21} label={napisGuzika(play.faza, G.start, "Jeszcze raz")} onClick={play.toggle} />}
      <SvgPart id="cechy" anchor={[584, 448]}>
        {NAZWY_CECH.map((n, i) => {
          const x = 8 + (i % 2) * 294;
          const y = 440 + Math.floor(i / 2) * 79;
          const on = (pokaz === "budowa" && i === 0) || (pokaz === "woda" && i === 1) || (pokaz === "rozmnazanie" && i >= 2);
          return (
            <g key={n}>
              <rect x={x} y={y} width={290} height={75} rx={12} fill={on ? B.accent : "#ffffff"} fillOpacity={on ? 0.1 : 0.04} stroke={on ? B.accent : B.line} strokeWidth={on ? 2 : 1} />
              <Wiersz x={x + 12} y={y + 28} size={20}>
                {n}
              </Wiersz>
              <Wiersz x={x + 12} y={y + 58} size={20} color={B.text} weight={700}>
                {G.cechy[i]}
              </Wiersz>
            </g>
          );
        })}
      </SvgPart>
    </>
  );

  /* ───── widok „lupa” ───── */
  const rysunekOkazu = () => {
    switch (okaz) {
      case "igly":
        return (
          <SvgPart id="igly" anchor={[300, 110]}>
            {/* sosna: dwie igły z jednego krótkopędu */}
            <line x1={40} y1={400} x2={250} y2={330} stroke={R.drewno} strokeWidth={14} strokeLinecap="round" />
            <rect x={136} y={330} width={16} height={34} rx={5} fill={R.drewnoCiemne} transform="rotate(-8 144 347)" />
            <line x1={142} y1={334} x2={84} y2={108} stroke={R.zielen} strokeWidth={8} strokeLinecap="round" />
            <line x1={146} y1={334} x2={186} y2={104} stroke={R.zielen} strokeWidth={8} strokeLinecap="round" />
            <Podpis x={176} y={300} to={[156, 344]} size={21}>
              krótkopęd
            </Podpis>
            <Wiersz x={150} y={432} anchor="middle" color={B.text} size={22} weight={700}>
              sosna: po 2 igły
            </Wiersz>
            {/* świerk: igły pojedynczo */}
            <line x1={340} y1={360} x2={570} y2={330} stroke={R.drewno} strokeWidth={14} strokeLinecap="round" />
            {Array.from({ length: 9 }, (_, i) => {
              const x = 356 + i * 25;
              const y = 357 - i * 3.2;
              const up = i % 2 === 0;
              return <line key={i} x1={x} y1={y + (up ? -6 : 6)} x2={x + (up ? 14 : 20)} y2={y + (up ? -92 : 48)} stroke={R.zielen} strokeWidth={7} strokeLinecap="round" />;
            })}
            <Wiersz x={455} y={432} anchor="middle" color={B.text} size={22} weight={700}>
              świerk: pojedynczo
            </Wiersz>
          </SvgPart>
        );
      case "luska":
        return (
          <>
            <SvgPart id="luska" anchor={[300, 96]}>
              <Luska x={180} y={84} />
              <Podpis x={432} y={150} to={[404, 172]}>
                łuska szyszki
              </Podpis>
              {/* cała otwarta szyszka (mała) */}
              <ellipse cx={510} cy={318} rx={34} ry={56} fill={R.drewno} fillOpacity={0.4} stroke={R.drewno} strokeWidth={2} />
              {[-36, -18, 0, 18, 36].map((dy) => (
                <path key={dy} d={`M${510 - 30},${318 + dy} q10,12 20,0 q10,12 20,0 q10,12 20,0`} fill="none" stroke={R.drewnoCiemne} strokeWidth={2} />
              ))}
              <Wiersz x={510} y={404} anchor="middle" size={20}>
                szyszka
              </Wiersz>
            </SvgPart>
            <SvgPart id="skrzydelko" anchor={[236, 190]}>
              <rect x={226} y={170} width={148} height={150} fill="transparent" />
              <Podpis x={14} y={236} to={[236, 250]}>
                skrzydełko
              </Podpis>
            </SvgPart>
            <SvgPart id="nasiono" anchor={[300, 398]}>
              <rect x={254} y={326} width={92} height={50} fill="transparent" />
              <Podpis x={14} y={380} to={[262, 352]}>
                nagie nasiono
              </Podpis>
            </SvgPart>
          </>
        );
      case "lisc":
        return (
          <>
            <SvgPart id="blaszka" anchor={[226, 150]}>
              <path d="M300,84 C420,120 448,286 300,356 C152,286 180,120 300,84 Z" fill={R.zielen} fillOpacity={0.4} stroke={R.zielen} strokeWidth={3} />
              <Podpis x={14} y={112} to={[232, 172]}>
                blaszka liściowa
              </Podpis>
            </SvgPart>
            <SvgPart id="nerwy" anchor={[392, 150]}>
              <line x1={300} y1={96} x2={300} y2={356} stroke={R.zielenJasna} strokeWidth={4} />
              {[130, 170, 210, 250, 290].map((y, i) => {
                const w = [70, 96, 104, 92, 58][i]!;
                return (
                  <g key={y} stroke={R.zielenJasna} strokeLinecap="round" fill="none">
                    <path d={`M300,${y + 26} Q${300 - w * 0.5},${y + 6} ${300 - w},${y - 12}`} strokeWidth={2.5} />
                    <path d={`M300,${y + 26} Q${300 + w * 0.5},${y + 6} ${300 + w},${y - 12}`} strokeWidth={2.5} />
                    <path d={`M${300 - w * 0.55},${y + 4} l${-w * 0.2},18 M${300 + w * 0.55},${y + 4} l${w * 0.2},18 M${300 - w * 0.3},${y + 14} l-6,-22 M${300 + w * 0.3},${y + 14} l6,-22`} strokeWidth={1.3} />
                  </g>
                );
              })}
              <Podpis x={490} y={236} to={[392, 232]}>
                nerwy
              </Podpis>
            </SvgPart>
            <SvgPart id="ogonek" anchor={[270, 400]}>
              <line x1={300} y1={356} x2={304} y2={430} stroke={R.zielenCiemna} strokeWidth={8} strokeLinecap="round" />
              <Podpis x={346} y={412} to={[308, 400]}>
                ogonek liściowy
              </Podpis>
            </SvgPart>
          </>
        );
      case "kwiat":
        return (
          <>
            <SvgPart id="platki" anchor={[132, 190]}>
              <ellipse cx={300} cy={190} rx={62} ry={104} fill={R.platek} fillOpacity={0.18} stroke={R.platek} strokeOpacity={0.5} />
              <ellipse cx={196} cy={246} rx={56} ry={122} transform="rotate(-38 196 246)" fill={R.platek} fillOpacity={0.4} stroke={R.platek} strokeWidth={2} />
              <ellipse cx={404} cy={246} rx={56} ry={122} transform="rotate(38 404 246)" fill={R.platek} fillOpacity={0.4} stroke={R.platek} strokeWidth={2} />
              <Podpis x={14} y={106} to={[138, 176]}>
                płatki korony
              </Podpis>
            </SvgPart>
            <SvgPart id="dzialki" anchor={[214, 404]}>
              <path d="M268,362 L196,398 L286,384 Z M332,362 L404,398 L314,384 Z" fill={R.zielen} stroke={R.zielenCiemna} strokeWidth={1.5} />
              <line x1={300} y1={380} x2={300} y2={436} stroke={R.zielenCiemna} strokeWidth={8} strokeLinecap="round" />
              <Podpis x={14} y={432} to={[214, 392]}>
                działki kielicha
              </Podpis>
            </SvgPart>
            <SvgPart id="preciki" anchor={[400, 196]}>
              {[-104, -70, -40, 40, 70, 104].map((d, i) => {
                const top = 232 - Math.abs(d) * 0.1 + (i % 2) * 14;
                return (
                  <g key={d}>
                    <path d={`M${300 + d * 0.22},362 Q${300 + d * 0.9},320 ${300 + d},${top}`} fill="none" stroke={R.zielenJasna} strokeWidth={2.5} />
                    <ellipse cx={300 + d} cy={top - 6} rx={8} ry={12} fill={R.pylek} stroke={R.drewnoCiemne} />
                  </g>
                );
              })}
              <Podpis x={586} y={106} anchor="end" to={[408, 208]}>
                pręciki z pyłkiem
              </Podpis>
            </SvgPart>
            <SvgPart id="slupek" anchor={[300, 168]}>
              <line x1={300} y1={316} x2={300} y2={200} stroke={R.zielen} strokeWidth={7} />
              <circle cx={300} cy={196} r={9} fill={R.zielenJasna} stroke={R.zielenCiemna} />
              <ellipse cx={300} cy={340} rx={27} ry={32} fill={R.zielen} stroke={R.zielenCiemna} strokeWidth={2} />
              {[-9, 9].map((d) => (
                <ellipse key={d} cx={300 + d} cy={342} rx={5} ry={8} fill={R.miazsz} />
              ))}
              <Podpis x={586} y={420} anchor="end" to={[324, 348]}>
                słupek (z zalążnią)
              </Podpis>
            </SvgPart>
          </>
        );
      case "owoc":
        return (
          <>
            <SvgPart id="owocnia" anchor={[176, 250]}>
              <PrzekrojJablka x={300} y={258} />
              <Podpis x={14} y={100} to={[196, 176]}>
                owocnia
              </Podpis>
            </SvgPart>
            <SvgPart id="gniazdo" anchor={[392, 200]}>
              <circle cx={300} cy={258} r={86} fill="transparent" />
              <Podpis x={586} y={100} anchor="end" to={[360, 212]}>
                gniazdo nasienne
              </Podpis>
            </SvgPart>
            <SvgPart id="nasiono" anchor={[430, 400]}>
              {KOMORY.map((q, i) => (
                <circle key={i} cx={300 + q.x} cy={258 + q.y} r={16} fill="transparent" />
              ))}
              <Podpis x={586} y={432} anchor="end" to={[300 + KOMORY[2]!.x + 4, 258 + KOMORY[2]!.y + 8]}>
                nasiono
              </Podpis>
            </SvgPart>
          </>
        );
      case "mech":
        return (
          <>
            <SvgPart id="listki" anchor={[212, 250]}>
              <line x1={60} y1={360} x2={540} y2={360} stroke={R.drewno} strokeOpacity={0.7} strokeWidth={2} />
              <PedMchu x={300} y0={360} h={150} s={1.25} zarodnia />
              <Podpis x={380} y={260} to={[328, 258]}>
                listki
              </Podpis>
            </SvgPart>
            <SvgPart id="zarodnia" anchor={[252, 112]}>
              <ellipse cx={300} cy={360 - 150 - 95} rx={20} ry={28} fill="transparent" />
              <Podpis x={340} y={120} to={[316, 116]}>
                zarodnia
              </Podpis>
            </SvgPart>
            <SvgPart id="chwytniki" anchor={[372, 404]}>
              <rect x={260} y={362} width={80} height={70} fill="transparent" />
              <Podpis x={60} y={412} to={[284, 400]}>
                chwytniki
              </Podpis>
            </SvgPart>
          </>
        );
      case "paproc":
        return (
          <SvgPart id="zarodnie" anchor={[300, 110]}>
            <SpodLiscia cx={300} cy={262} s={1.9} />
            <Podpis x={586} y={106} anchor="end" to={[zarodnieNaOdcinku(300, 262, 1.9)[20]![0], zarodnieNaOdcinku(300, 262, 1.9)[20]![1]]}>
              zarodnie
            </Podpis>
          </SvgPart>
        );
      default:
        return (
          <>
            <SvgPart id="luska" anchor={[150, 96]}>
              <Luska x={62} y={100} s={0.74} zaznacz />
              <Wiersz x={150} y={392} anchor="middle" color={B.text} size={22} weight={700}>
                sosna
              </Wiersz>
              <Wiersz x={150} y={420} anchor="middle" size={21}>
                nasiona nagie
              </Wiersz>
            </SvgPart>
            <SvgPart id="nasiono" anchor={[300, 250]}>
              <PrzekrojJablka x={442} y={224} s={0.8} zaznacz />
              <Wiersz x={442} y={392} anchor="middle" color={B.text} size={22} weight={700}>
                jabłoń
              </Wiersz>
              <Wiersz x={442} y={420} anchor="middle" size={21}>
                nasiona okryte owocnią
              </Wiersz>
            </SvgPart>
          </>
        );
    }
  };

  const lupa = () => {
    const [tytul, w1, w2] = OPIS_OKAZU[okaz];
    return (
      <>
        <Lupa x={30} y={34} />
        <Wiersz x={66} y={46} color={B.text} size={24} weight={700}>
          {tytul}
        </Wiersz>
        {rysunekOkazu()}
        <rect x={6} y={452} width={588} height={144} rx={14} fill={B.panel} stroke={B.line} pointerEvents="none" />
        <Wiersz x={22} y={492} color={B.accent} size={22} weight={700}>
          Co widać pod lupą?
        </Wiersz>
        <Wiersz x={22} y={530} color={B.text} size={21}>
          {w1}
        </Wiersz>
        <Wiersz x={22} y={564} color={B.text} size={21}>
          {w2}
        </Wiersz>
      </>
    );
  };

  const opis =
    widok === "grupy"
      ? `${G.tytul}. Pod ziemią: ${G.cechy[0]}; woda: ${G.cechy[1]}; rozmnażanie: ${G.cechy[2]}; woda do zapłodnienia: ${G.cechy[3]}.`
      : `Pod lupą. ${OPIS_OKAZU[okaz].join(" ")}`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      {widok === "grupy" ? grupy() : lupa()}
    </SvgStage>
  );
}
