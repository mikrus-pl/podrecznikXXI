/**
 * Klucz do oznaczania zwierząt (2D, SVG). U góry – schematyczne rysunki okazów, u dołu – klucz: jedno pytanie
 * o widoczną cechę naraz i przyciski z odpowiedziami. Cecha, o którą pyta klucz, świeci na rysunkach (limonka).
 *
 * Drzewo klucza (cechy z lekcji `bezkregowce-rozpoznawanie`, `kregowce-zmienno-i-stalocieplne`, `czlowiek-wsrod-zwierzat`):
 *   kregoslup?  nie → odnoza;  tak → pokrycie
 *   odnoza (ze stawami)?  tak (stawonogi) → pary;  nie → pierscienie
 *   pary odnóży:  3 → owady;  4 → pajęczaki;  5 i więcej → skorupiaki
 *   pierscienie?  tak → pierścienice;  nie (mięczaki) → muszla
 *   muszla:  jedna lub brak + głowa z czułkami → ślimaki;  dwie połówki, brak głowy → małże
 *   pokrycie skóry:  łuski i śluz → ryby;  naga, wilgotna → płazy;  suche rogowe łuski → gady;  pióra → ptaki;
 *                    włosy → ssaki (z `naczelne: true` – dalej pytanie o naczelne i o postawę: człowiek)
 * Okazy (przedstawiciele z lekcji): dżdżownica, pszczoła, pająk krzyżak, rak szlachetny, winniczek, szczeżuja,
 *   okoń, żaba trawna, jaszczurka zwinka, wróbel, wilk szary, szympans, człowiek.
 *
 * Tryby:
 *   okaz = "auto" – „cały klucz”: widać wszystkie okazy, które pasują do dotychczasowych odpowiedzi; każda odpowiedź
 *                   zawęża wybór, aż zostaje jedna grupa;
 *   okaz = <id>   – „zagadka”: jeden okaz do oznaczenia; zła odpowiedź nie przesuwa klucza, tylko podpowiada,
 *                   żeby jeszcze raz spojrzeć na podświetloną cechę. Nazwa okazu pojawia się dopiero na końcu.
 *
 * Elementy (id → YAML `parts`): "okaz" (rysunki), "pytanie" (pytanie klucza i odpowiedzi), "wynik" (karta grupy).
 * Stan (`params` / `state` / `controls`):
 *   okaz     ("auto")      – "auto" | "dzdzownica" | "pszczola" | "pajak" | "rak" | "winniczek" | "szczezuja" | "okon" |
 *                            "zaba" | "jaszczurka" | "wrobel" | "wilk" | "szympans" | "czlowiek",
 *   start    ("kregoslup") – pierwsze pytanie: "kregoslup" | "odnoza" (same bezkręgowce) | "pokrycie" (same kręgowce),
 *   naczelne (false)       – gałąź „ssaki → naczelne → człowiek”,
 *   sciezka  ("")          – odpowiedzi ustawione przez krok przewodnika, np. "staw/4" albo "z/wlosy/naczelny"
 *                            (identyfikatory odpowiedzi: bez, z, staw, bez-nog, 3, 4, 5, pierscienie, gladkie, jedna, dwie,
 *                            luski-sluz, naga, suche-luski, piora, wlosy, naczelny, inny-ssak, dwunozny, czworonozny).
 *   Uczeń klika dalej sam; zmiana kroku albo okazu wraca do ścieżki z YAML-u.
 */
import { useState, type CSSProperties } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT } from "./svg-wspolne";
import { BRAK, RYSUNKI, type Cecha, type OkazId } from "./klucz-zwierzat-wspolne";

type Grupa =
  | "pierscienice"
  | "owady"
  | "pajeczaki"
  | "skorupiaki"
  | "slimaki"
  | "malze"
  | "ryby"
  | "plazy"
  | "gady"
  | "ptaki"
  | "ssaki"
  | "naczelne"
  | "czlowiek";

interface Odp {
  id: string;
  label: string;
  /** nazwa etapu w ścieżce u góry panelu */
  etap: string;
  /** kolejne pytanie albo "=grupa" */
  dalej: string;
}
interface Pytanie {
  tekst: [string] | [string, string];
  cechy: Cecha[];
  odp: Odp[];
}

const PYTANIA: Record<string, Pytanie> = {
  kregoslup: {
    tekst: ["Czy ma kręgosłup", "(szkielet wewnętrzny)?"],
    cechy: ["szkielet"],
    odp: [
      { id: "bez", label: "nie – bezkręgowiec", etap: "bezkręgowiec", dalej: "odnoza" },
      { id: "z", label: "tak – kręgowiec", etap: "kręgowiec", dalej: "pokrycie" },
    ],
  },
  odnoza: {
    tekst: ["Czy ma odnóża z odcinków", "połączonych stawami?"],
    cechy: ["nogi"],
    odp: [
      { id: "staw", label: "tak – to stawonóg", etap: "stawonóg", dalej: "pary" },
      { id: "bez-nog", label: "nie ma takich odnóży", etap: "bez odnóży", dalej: "pierscienie" },
    ],
  },
  pary: {
    tekst: ["Ile par odnóży krocznych?"],
    cechy: ["nogi"],
    odp: [
      { id: "3", label: "3 pary (6 nóg)", etap: "3 pary nóg", dalej: "=owady" },
      { id: "4", label: "4 pary (8 nóg)", etap: "4 pary nóg", dalej: "=pajeczaki" },
      { id: "5", label: "5 par (10 nóg) i więcej", etap: "5 par nóg", dalej: "=skorupiaki" },
    ],
  },
  pierscienie: {
    tekst: ["Czy ciało składa się", "z pierścieni (segmentów)?"],
    cechy: ["cialo"],
    odp: [
      { id: "pierscienie", label: "tak – z pierścieni", etap: "pierścienie", dalej: "=pierscienice" },
      { id: "gladkie", label: "nie – miękkie i gładkie", etap: "mięczak", dalej: "muszla" },
    ],
  },
  muszla: {
    tekst: ["Jaka muszla?", "Czy widać głowę z czułkami?"],
    cechy: ["muszla", "glowa"],
    odp: [
      { id: "jedna", label: "jedna muszla (lub brak), jest głowa", etap: "jedna muszla", dalej: "=slimaki" },
      { id: "dwie", label: "muszla z dwóch połówek, bez głowy", etap: "dwie połówki", dalej: "=malze" },
    ],
  },
  pokrycie: {
    tekst: ["Czym jest pokryta skóra?"],
    cechy: ["pokrycie"],
    odp: [
      { id: "luski-sluz", label: "łuski i śluz", etap: "łuski i śluz", dalej: "=ryby" },
      { id: "naga", label: "naga i wilgotna", etap: "naga skóra", dalej: "=plazy" },
      { id: "suche-luski", label: "suche, rogowe łuski", etap: "suche łuski", dalej: "=gady" },
      { id: "piora", label: "pióra", etap: "pióra", dalej: "=ptaki" },
      { id: "wlosy", label: "włosy (sierść)", etap: "ssak", dalej: "=ssaki" },
    ],
  },
  naczelne: {
    tekst: ["Oczy skierowane do przodu,", "płaskie paznokcie, chwytne dłonie?"],
    cechy: ["oczy"],
    odp: [
      { id: "naczelny", label: "tak – to naczelny", etap: "naczelny", dalej: "dwunoznosc" },
      { id: "inny-ssak", label: "nie – oczy po bokach, pazury", etap: "inny ssak", dalej: "=ssaki" },
    ],
  },
  dwunoznosc: {
    tekst: ["Czy stale chodzi wyprostowany", "na dwóch nogach?"],
    cechy: ["postawa"],
    odp: [
      { id: "dwunozny", label: "tak – trwała postawa dwunożna", etap: "dwunożny", dalej: "=czlowiek" },
      { id: "czworonozny", label: "nie – podpiera się rękami", etap: "czworonożny", dalej: "=naczelne" },
    ],
  },
};

const WYNIK: Record<Grupa, { nazwa: string; rodzaj: string; cechy: string[]; przyklady: string; hl: Cecha[] }> = {
  pierscienice: {
    nazwa: "Pierścienice",
    rodzaj: "bezkręgowce",
    cechy: ["ciało z wielu pierścieni (segmentów)", "brak nóg, skrzydeł i muszli", "wilgotna skóra, u dżdżownicy siodełko"],
    przyklady: "dżdżownica ziemna, pijawka lekarska",
    hl: ["cialo", "nogi"],
  },
  owady: {
    nazwa: "Owady",
    rodzaj: "stawonogi",
    cechy: ["3 części ciała: głowa, tułów, odwłok", "3 pary nóg (6), wyrastają z tułowia", "1 para czułków, zwykle skrzydła"],
    przyklady: "pszczoła, biedronka, motyl, mrówka",
    hl: ["cialo", "nogi", "czulki", "skrzydla"],
  },
  pajeczaki: {
    nazwa: "Pajęczaki",
    rodzaj: "stawonogi",
    cechy: ["2 części ciała: głowotułów i odwłok", "4 pary nóg (8)", "brak czułków i brak skrzydeł"],
    przyklady: "krzyżak, kątnik, kleszcz, skorpion",
    hl: ["cialo", "nogi", "czulki"],
  },
  skorupiaki: {
    nazwa: "Skorupiaki",
    rodzaj: "stawonogi",
    cechy: ["głowotułów w twardym pancerzu i odwłok", "rak: 5 par nóg, 1. para to szczypce", "2 pary czułków"],
    przyklady: "rak, krab, krewetka, stonoga murowa",
    hl: ["cialo", "nogi", "czulki"],
  },
  slimaki: {
    nazwa: "Ślimaki",
    rodzaj: "mięczaki",
    cechy: ["głowa z czułkami (oczy na dłuższych)", "szeroka noga do pełzania", "jedna, skręcona muszla (lub jej brak)"],
    przyklady: "winniczek, wstężyk gajowy, pomrów",
    hl: ["muszla", "glowa", "noga"],
  },
  malze: {
    nazwa: "Małże",
    rodzaj: "mięczaki",
    cechy: ["muszla z dwóch połówek", "brak głowy i czułków", "noga jak klin; filtrują wodę"],
    przyklady: "szczeżuja wielka, skójka, omułek",
    hl: ["muszla", "glowa", "noga"],
  },
  ryby: {
    nazwa: "Ryby",
    rodzaj: "kręgowce · zmiennocieplne",
    cechy: ["łuski i śluz", "płetwy zamiast kończyn", "oddychają skrzelami"],
    przyklady: "okoń, szczupak, łosoś, rekin",
    hl: ["pokrycie", "konczyny"],
  },
  plazy: {
    nazwa: "Płazy",
    rodzaj: "kręgowce · zmiennocieplne",
    cechy: ["naga, wilgotna skóra bez łusek", "4 kończyny bez pazurów", "płuca i skóra; kijanki – skrzela"],
    przyklady: "żaba trawna, ropucha szara, traszka",
    hl: ["pokrycie", "konczyny"],
  },
  gady: {
    nazwa: "Gady",
    rodzaj: "kręgowce · zmiennocieplne",
    cechy: ["sucha skóra z rogowymi łuskami", "kończyny z pazurami (u węży brak)", "oddychają płucami"],
    przyklady: "jaszczurka zwinka, zaskroniec, żółw błotny",
    hl: ["pokrycie", "konczyny"],
  },
  ptaki: {
    nazwa: "Ptaki",
    rodzaj: "kręgowce · stałocieplne",
    cechy: ["pióra i rogowy dziób", "przednie kończyny to skrzydła", "jaja w twardej skorupce"],
    przyklady: "wróbel, sikorka, bocian biały, pingwin",
    hl: ["pokrycie", "konczyny"],
  },
  ssaki: {
    nazwa: "Ssaki",
    rodzaj: "kręgowce · stałocieplne",
    cechy: ["włosy (sierść), małżowiny uszne", "gruczoły mleczne – młode piją mleko", "oddychają płucami"],
    przyklady: "wilk szary, jeż, nietoperz, delfin",
    hl: ["pokrycie", "konczyny"],
  },
  naczelne: {
    nazwa: "Naczelne",
    rodzaj: "ssaki",
    cechy: ["oczy z przodu – widzenie przestrzenne", "płaskie paznokcie, chwytne dłonie", "szympans chodzi, podpierając się rękami"],
    przyklady: "szympans, bonobo, goryl, orangutan",
    hl: ["oczy", "postawa"],
  },
  czlowiek: {
    nazwa: "Człowiek rozumny",
    rodzaj: "ssaki · naczelne",
    cechy: ["trwała postawa dwunożna", "kręgosłup w kształcie litery S", "wolne ręce, precyzyjny chwyt"],
    przyklady: "Homo sapiens – jedyny żyjący gatunek",
    hl: ["postawa", "oczy"],
  },
};

const OKAZY: { id: OkazId; nazwa: string; pelna: string }[] = [
  { id: "dzdzownica", nazwa: "dżdżownica", pelna: "dżdżownica ziemna" },
  { id: "pszczola", nazwa: "pszczoła", pelna: "pszczoła miodna" },
  { id: "pajak", nazwa: "pająk", pelna: "pająk krzyżak" },
  { id: "rak", nazwa: "rak", pelna: "rak szlachetny" },
  { id: "winniczek", nazwa: "winniczek", pelna: "ślimak winniczek" },
  { id: "szczezuja", nazwa: "szczeżuja", pelna: "szczeżuja wielka" },
  { id: "okon", nazwa: "okoń", pelna: "okoń" },
  { id: "zaba", nazwa: "żaba", pelna: "żaba trawna" },
  { id: "jaszczurka", nazwa: "jaszczurka", pelna: "jaszczurka zwinka" },
  { id: "wrobel", nazwa: "wróbel", pelna: "wróbel" },
  { id: "wilk", nazwa: "wilk", pelna: "wilk szary" },
  { id: "szympans", nazwa: "szympans", pelna: "szympans" },
  { id: "czlowiek", nazwa: "człowiek", pelna: "człowiek" },
];

/** Do jakiej grupy prowadzi klucz dla danego okazu. */
function grupaOkazu(id: OkazId, naczelne: boolean): Grupa {
  switch (id) {
    case "dzdzownica":
      return "pierscienice";
    case "pszczola":
      return "owady";
    case "pajak":
      return "pajeczaki";
    case "rak":
      return "skorupiaki";
    case "winniczek":
      return "slimaki";
    case "szczezuja":
      return "malze";
    case "okon":
      return "ryby";
    case "zaba":
      return "plazy";
    case "jaszczurka":
      return "gady";
    case "wrobel":
      return "ptaki";
    case "wilk":
      return "ssaki";
    case "szympans":
      return naczelne ? "naczelne" : "ssaki";
    case "czlowiek":
      return naczelne ? "czlowiek" : "ssaki";
  }
}

/** Dokąd prowadzi odpowiedź (z uwzględnieniem gałęzi naczelnych). */
function cel(q: string, o: Odp, naczelne: boolean) {
  if (naczelne && q === "pokrycie" && o.id === "wlosy") return "naczelne";
  return o.dalej;
}

/** Grupy osiągalne z danego pytania. */
function osiagalne(q: string, naczelne: boolean, acc = new Set<Grupa>()): Set<Grupa> {
  for (const o of PYTANIA[q]!.odp) {
    const d = cel(q, o, naczelne);
    if (d.startsWith("=")) acc.add(d.slice(1) as Grupa);
    else osiagalne(d, naczelne, acc);
  }
  return acc;
}

/** Odpowiedź prowadząca z pytania `q` do grupy `g` (albo null). */
function odpDla(q: string, g: Grupa, naczelne: boolean): string | null {
  for (const o of PYTANIA[q]!.odp) {
    const d = cel(q, o, naczelne);
    if (d === `=${g}`) return o.id;
    if (!d.startsWith("=") && osiagalne(d, naczelne).has(g)) return o.id;
  }
  return null;
}

/** Przejście ścieżki: gdzie jesteśmy i jakie etapy minęliśmy. */
function przejdz(start: string, sciezka: string[], naczelne: boolean) {
  let q: string | null = start;
  let grupa: Grupa | null = null;
  const etapy: string[] = [];
  const uzyte: string[] = [];
  for (const a of sciezka) {
    if (!q) break;
    const o: Odp | undefined = PYTANIA[q]!.odp.find((x) => x.id === a);
    if (!o) break;
    uzyte.push(a);
    etapy.push(o.etap);
    const d = cel(q, o, naczelne);
    if (d.startsWith("=")) {
      grupa = d.slice(1) as Grupa;
      q = null;
    } else q = d;
  }
  return { q, grupa, etapy, uzyte };
}

const W = 600;
const ILL_H = 282;
const PANEL_Y = 288;

/** Siatka miniatur: liczba kolumn dla n okazów. */
function kolumny(n: number) {
  if (n <= 3) return Math.max(1, n);
  if (n === 4) return 2;
  if (n <= 6) return 3;
  if (n <= 12) return 4;
  return 5;
}

function Przycisk({
  x,
  y,
  w,
  h,
  label,
  onClick,
  fs = 22,
  blad = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  onClick: () => void;
  fs?: number;
  blad?: boolean;
}) {
  const kol = blad ? B.pink : B.accent;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={kol} fillOpacity={blad ? 0.12 : 0.1} stroke={kol} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={600} fill={blad ? B.pink : B.text} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

function Tekst({ x, y, children, size = 22, color = B.text, weight = 400, anchor = "start" }: { x: number; y: number; children: string; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={anchor} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

export default function KluczZwierzat() {
  const scene = useScene();
  const rawOkaz = useSceneValue<string>("okaz", "auto");
  const rawStart = useSceneValue<string>("start", "kregoslup");
  const naczelne = !!useSceneValue("naczelne", false);
  const sciezkaYaml = String(useSceneValue<string>("sciezka", "") ?? "");

  const okaz = OKAZY.find((o) => o.id === rawOkaz) ?? null;
  const start = rawStart === "odnoza" || rawStart === "pokrycie" ? rawStart : "kregoslup";
  const poczatek = sciezkaYaml.split("/").map((s) => s.trim()).filter(Boolean);

  // ścieżka ucznia – wraca do ścieżki z YAML-u przy zmianie kroku, okazu albo początku klucza
  const klucz = `${okaz?.id ?? "auto"}|${start}|${naczelne}|${scene.step}|${sciezkaYaml}`;
  const [st, setSt] = useState<{ klucz: string; sciezka: string[]; blad: string | null }>({ klucz, sciezka: poczatek, blad: null });
  if (st.klucz !== klucz) setSt({ klucz, sciezka: poczatek, blad: null });
  const sciezka = st.klucz === klucz ? st.sciezka : poczatek;
  const blad = st.klucz === klucz ? st.blad : null;

  const stan = przejdz(start, sciezka, naczelne);
  const cel0 = okaz ? grupaOkazu(okaz.id, naczelne) : null;
  const poprawna = okaz && stan.q && cel0 ? odpDla(stan.q, cel0, naczelne) : null;

  const odpowiedz = (id: string) => {
    if (okaz && poprawna && id !== poprawna) {
      setSt({ klucz, sciezka: stan.uzyte, blad: id });
      return;
    }
    setSt({ klucz, sciezka: [...stan.uzyte, id], blad: null });
  };
  const wstecz = () => setSt({ klucz, sciezka: stan.uzyte.slice(0, -1), blad: null });
  const odNowa = () => setSt({ klucz, sciezka: [], blad: null });

  // okazy na rysunku
  const pasujace = okaz
    ? [okaz]
    : OKAZY.filter((o) => {
        const g = grupaOkazu(o.id, naczelne);
        if (!naczelne && (o.id === "szympans" || o.id === "czlowiek")) return false;
        if (stan.grupa) return g === stan.grupa;
        return osiagalne(stan.q!, naczelne).has(g);
      });
  const hl = new Set<Cecha>(stan.grupa ? WYNIK[stan.grupa].hl : stan.q ? PYTANIA[stan.q]!.cechy : []);
  const ruch = scene.motion > 0;

  const n = pasujace.length;
  const cols = kolumny(n);
  const rows = Math.ceil(n / cols);
  const duzy = n === 1;
  const cellW = W / cols;
  const cellH = ILL_H / rows;
  const etykieta = duzy ? 0 : 26;
  const skala = duzy ? 1.18 : Math.min((cellW - 8) / 300, (cellH - etykieta - 6) / 200);
  // rzędy miniatur wyśrodkowane w pionie
  const rowH = duzy ? ILL_H : Math.min(cellH, 200 * skala + etykieta + 14);
  const offY = duzy ? 0 : (ILL_H - rows * rowH) / 2;
  const notatka = duzy
    ? [...hl]
        .map((c) => BRAK[pasujace[0]!.id]?.[c])
        .filter((t): t is string => !!t)
        .slice(0, 2)
        .join(" · ")
    : "";

  const rysunki = pasujace.map((o, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    // ostatni rząd wyśrodkowany
    const wRzedzie = r === rows - 1 ? n - r * cols : cols;
    const ox = (W - wRzedzie * cellW) / 2 + c * cellW;
    const cx = ox + cellW / 2;
    const top = duzy ? 2 : offY + r * rowH + 4;
    const x = cx - 150 * skala;
    const styl: CSSProperties = { transform: `translate(${x}px, ${top}px) scale(${skala})`, transition: ruch ? "transform 0.45s ease" : undefined };
    const Rys = RYSUNKI[o.id];
    return (
      <g key={o.id}>
        <g style={styl}>
          <Rys hl={hl} k={Math.min(2.4, 1 / skala)} />
        </g>
        {!duzy && (
          <Tekst x={cx} y={top + 200 * skala + 22} size={22} color={B.muted} anchor="middle">
            {o.nazwa}
          </Tekst>
        )}
      </g>
    );
  });

  // ścieżka (u góry panelu)
  const glowaSciezki = okaz ? (stan.grupa ? okaz.pelna : "Okaz do oznaczenia") : "Klucz";
  let etapyTxt = stan.etapy;
  let sciezkaTxt = [glowaSciezki, ...etapyTxt].join(" › ");
  // zmieści się obok przycisku „Wstecz” (ok. 36 znaków)
  while (sciezkaTxt.length > 36 && etapyTxt.length > 1) {
    etapyTxt = etapyTxt.slice(1);
    sciezkaTxt = [glowaSciezki, "…", ...etapyTxt].join(" › ");
  }

  const q = stan.q ? PYTANIA[stan.q]! : null;
  const wynik = stan.grupa ? WYNIK[stan.grupa] : null;

  const przyciski = () => {
    if (!q) return null;
    const linie = q.tekst.length;
    const top = linie === 1 ? 388 : 414;
    const two = q.odp.length > 3;
    const h = 62;
    const gap = 8;
    return q.odp.map((o, i) => {
      const col = two ? i % 2 : 0;
      const row = two ? Math.floor(i / 2) : i;
      const w = two ? 276 : 568;
      const x = two ? 16 + col * 292 : 16;
      return <Przycisk key={o.id} x={x} y={top + row * (h + gap)} w={w} h={h} label={o.label} onClick={() => odpowiedz(o.id)} blad={blad === o.id} />;
    });
  };

  const opis = wynik
    ? `${okaz ? okaz.pelna + ": " : ""}${wynik.nazwa} (${wynik.rodzaj}). ${wynik.cechy.join("; ")}.`
    : `${q?.tekst.join(" ")} Odpowiedzi: ${q?.odp.map((o) => o.label).join(", ")}.`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      <SvgPart id="okaz" anchor={[22, 22]}>
        <rect x={0} y={0} width={W} height={ILL_H} fill="transparent" />
        {rysunki}
        {notatka && (
          <Tekst x={300} y={274} size={22} color={B.accent} anchor="middle">
            {notatka}
          </Tekst>
        )}
      </SvgPart>

      <rect x={4} y={PANEL_Y} width={592} height={308} rx={16} fill={B.panel} stroke={B.line} pointerEvents="none" />
      <Tekst x={20} y={326} size={22} color={blad ? B.pink : B.muted}>
        {blad ? "Przyjrzyj się podświetlonej cesze." : sciezkaTxt}
      </Tekst>
      {stan.uzyte.length > 0 && <Przycisk x={462} y={294} w={126} h={48} fs={21} label="‹ Wstecz" onClick={wstecz} />}

      {q && (
        <SvgPart id="pytanie" anchor={[574, 364]}>
          <rect x={10} y={344} width={580} height={246} fill="transparent" />
          {q.tekst.map((t, i) => (
            <Tekst key={i} x={20} y={372 + i * 28} size={24} weight={700}>
              {t}
            </Tekst>
          ))}
          {przyciski()}
        </SvgPart>
      )}

      {wynik && (
        <SvgPart id="wynik" anchor={[574, 400]}>
          <rect x={10} y={344} width={580} height={246} fill="transparent" />
          <Tekst x={20} y={376} size={30} weight={700} color={B.accent}>
            {wynik.nazwa}
          </Tekst>
          <Tekst x={584} y={374} size={22} color={B.muted} anchor="end">
            {wynik.rodzaj}
          </Tekst>
          {wynik.cechy.map((c, i) => (
            <Tekst key={i} x={20} y={414 + i * 32} size={23}>
              {`• ${c}`}
            </Tekst>
          ))}
          <Tekst x={20} y={512} size={22} color={B.muted}>
            {`np. ${wynik.przyklady}`}
          </Tekst>
          <Przycisk x={16} y={528} w={200} h={56} label="Od nowa" onClick={odNowa} />
        </SvgPart>
      )}
    </SvgStage>
  );
}
