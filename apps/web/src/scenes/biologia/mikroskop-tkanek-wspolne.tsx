/**
 * Preparaty tkanek człowieka dla sceny `biologia/mikroskop-tkanek` – czyste funkcje (bez Reacta i bez three.js).
 *
 * Każdy preparat to generator rysunku w MIKROMETRACH: środek pola widzenia = punkt (0, 0), oś y w dół.
 * Układ komórek jest „losowany” powtarzalnie z położenia (funkcja skrótu `hh`), więc po zmianie obiektywu
 * widać te same komórki – tylko większy albo mniejszy wycinek. Szczegóły (prążki, rzęski, kanaliki, ziarna Nissla)
 * pojawiają się dopiero przy większym powiększeniu, tak jak w prawdziwym mikroskopie.
 *
 * Wielkości (µm) jak w podręcznikach histologii: erytrocyt 7,5; leukocyt 9–14; włókno mięśnia szkieletowego 45–70,
 * prążek (sarkomer) 2,5; komórka mięśnia gładkiego ok. 7 × 110; kardiomiocyt ok. 18 × 90; osteon 140–200, kanał 25–40;
 * komórka tłuszczowa ok. 90; nabłonek walcowaty ok. 24 wysokości; rzęski ok. 7; ciało neuronu ruchowego ok. 50.
 * Umowne jest tylko pole widzenia: ok. 3 razy mniejsze niż w szkolnym mikroskopie (żeby komórki były widoczne
 * na ekranie telefonu). Proporcje między obiektywami (4× : 10× : 40×) są prawdziwe.
 */

export type Pt = [number, number];
export type Obj = 4 | 10 | 40;
export const OBJS: Obj[] = [4, 10, 40];
/** promień pola widzenia w µm (umowny) */
export const FIELD: Record<Obj, number> = { 4: 750, 10: 300, 40: 75 };
/** promień kółka pola widzenia w jednostkach viewBox */
export const VIEW_R = 255;
/** podziałka dla obiektywu (µm) */
export const SCALE_UM: Record<Obj, number> = { 4: 200, 10: 100, 40: 20 };

export const PREPARATY = [
  "nablonek-plaski",
  "nablonek-walcowaty",
  "nablonek-migawkowy",
  "nablonek-wielowarstwowy",
  "miesien-szkieletowy",
  "miesien-gladki",
  "miesien-sercowy",
  "kosc",
  "chrzastka",
  "tluszczowa",
  "krew",
  "nerwowa",
] as const;
export type Preparat = (typeof PREPARATY)[number];
export const isPreparat = (s: unknown): s is Preparat => typeof s === "string" && (PREPARATY as readonly string[]).includes(s);

/** nazwa preparatu (opis dla czytnika ekranu i podpis w scenie) */
export const NAZWA: Record<Preparat, string> = {
  "nablonek-plaski": "nabłonek jednowarstwowy płaski – płuco",
  "nablonek-walcowaty": "nabłonek walcowaty z mikrokosmkami – jelito cienkie",
  "nablonek-migawkowy": "nabłonek migawkowy z rzęskami – tchawica",
  "nablonek-wielowarstwowy": "nabłonek wielowarstwowy – naskórek",
  "miesien-szkieletowy": "tkanka mięśniowa poprzecznie prążkowana szkieletowa",
  "miesien-gladki": "tkanka mięśniowa gładka",
  "miesien-sercowy": "tkanka mięśniowa poprzecznie prążkowana serca",
  kosc: "tkanka kostna – przekrój poprzeczny",
  chrzastka: "tkanka chrzęstna",
  tluszczowa: "tkanka tłuszczowa",
  krew: "krew – rozmaz",
  nerwowa: "tkanka nerwowa – neuron i komórki glejowe",
};

/* ───────────────────────── tryb „rozpoznaj preparat” ───────────────────────── */

export const ODPOWIEDZI = [
  "nablonek",
  "miesien-szkieletowy",
  "miesien-gladki",
  "miesien-sercowy",
  "kosc",
  "chrzastka",
  "tluszczowa",
  "krew",
  "nerwowa",
] as const;
export type Odp = (typeof ODPOWIEDZI)[number];
export const isOdp = (s: unknown): s is Odp => typeof s === "string" && (ODPOWIEDZI as readonly string[]).includes(s);
export const odpowiedzDla = (p: Preparat): Odp => (p.startsWith("nablonek") ? "nablonek" : (p as Odp));

export const ODP: Record<Odp, { nazwa: string; cecha: string }> = {
  nablonek: { nazwa: "tkanka nabłonkowa", cecha: "komórki ściśle przylegają do siebie w warstwach, prawie bez substancji międzykomórkowej" },
  "miesien-szkieletowy": { nazwa: "tkanka mięśniowa szkieletowa", cecha: "długie włókna z poprzecznymi prążkami i wieloma jądrami przy brzegu" },
  "miesien-gladki": { nazwa: "tkanka mięśniowa gładka", cecha: "wrzecionowate komórki z jednym jądrem pośrodku i bez prążków" },
  "miesien-sercowy": { nazwa: "tkanka mięśniowa serca", cecha: "rozgałęzione komórki z prążkami, wstawkami i jądrem w środku" },
  kosc: { nazwa: "tkanka kostna", cecha: "kręgi blaszek (osteony) wokół kanałów i komórki w jamkach" },
  chrzastka: { nazwa: "tkanka chrzęstna", cecha: "gładkie, jednolite tło i jamki z 1–3 komórkami" },
  tluszczowa: { nazwa: "tkanka tłuszczowa", cecha: "duże jasne komórki jak pierścionki – jądro zepchnięte na brzeg" },
  krew: { nazwa: "krew", cecha: "mnóstwo luźnych krążków bez jądra i nieliczne komórki z jądrem" },
  nerwowa: { nazwa: "tkanka nerwowa", cecha: "duża gwiaździsta komórka z wypustkami i drobne jądra komórek glejowych" },
};

/** wskazówka po błędnej odpowiedzi – nie zdradza nazwy, kieruje wzrok na cechę rozpoznawczą */
export const WSKAZOWKA: Record<Preparat, string> = {
  "nablonek-plaski": "czy ściany pęcherzyków są zbudowane z cieniutkich, płaskich komórek?",
  "nablonek-walcowaty": "czy wysokie komórki stoją ciasno, jedna przy drugiej, w jednym szeregu?",
  "nablonek-migawkowy": "spójrz na górny brzeg komórek stojących ciasno w szeregu – co z nich wystaje?",
  "nablonek-wielowarstwowy": "ile warstw ciasno ułożonych komórek widzisz od dołu do góry?",
  "miesien-szkieletowy": "ustaw 40× – czy widać prążki? Gdzie leżą jądra: w środku czy przy brzegu?",
  "miesien-gladki": "ile jąder ma jedna komórka i gdzie ono leży? Czy przy 40× widać prążki?",
  "miesien-sercowy": "czy komórki się rozgałęziają? Szukaj ciemnych poprzecznych kresek między nimi.",
  kosc: "ustaw 10× – czy widać kręgi jak słoje ściętego drzewa?",
  chrzastka: "ile komórek siedzi w każdym jasnym okienku? Jak wygląda tło?",
  tluszczowa: "gdzie w tych dużych, jasnych komórkach leży jądro?",
  krew: "czy małe krążki mają jądro? Czy leżą luźno, czy tworzą tkankę jak cegły?",
  nerwowa: "ile wypustek odchodzi od dużej komórki w środku pola?",
};

/* ───────────────────────── cechy rozpoznawcze (elementy `parts`) ───────────────────────── */

export interface Cecha {
  id: string;
  /** krótki podpis w scenie */
  label: string;
  /** przy jakich obiektywach cechę widać (i można ją wskazać) */
  objs: Obj[];
}

export const CECHY: Record<Preparat, Cecha[]> = {
  "nablonek-plaski": [
    { id: "pecherzyk", label: "pęcherzyk (powietrze)", objs: [4, 10, 40] },
    { id: "komorka-plaska", label: "płaska komórka", objs: [10, 40] },
    { id: "jadro", label: "spłaszczone jądro", objs: [40] },
    { id: "naczynie", label: "naczynie włosowate", objs: [40] },
  ],
  "nablonek-walcowaty": [
    { id: "kosmek", label: "kosmek jelitowy", objs: [4, 10] },
    { id: "komorki-walcowate", label: "komórki walcowate", objs: [10, 40] },
    { id: "mikrokosmki", label: "mikrokosmki", objs: [40] },
    { id: "jadro", label: "jądro", objs: [40] },
    { id: "komorka-kubkowa", label: "komórka kubkowa", objs: [40] },
    { id: "naczynie", label: "naczynie krwionośne", objs: [40] },
  ],
  "nablonek-migawkowy": [
    { id: "rzeski", label: "rzęski", objs: [10, 40] },
    { id: "komorki-walcowate", label: "komórki walcowate", objs: [10, 40] },
    { id: "komorka-kubkowa", label: "komórka kubkowa", objs: [40] },
    { id: "sluz", label: "śluz z pyłem", objs: [40] },
    { id: "naczynie", label: "naczynie krwionośne", objs: [10, 40] },
  ],
  "nablonek-wielowarstwowy": [
    { id: "warstwy", label: "wiele warstw", objs: [10, 40] },
    { id: "warstwa-podstawna", label: "warstwa podstawna", objs: [10, 40] },
    { id: "warstwa-rogowa", label: "warstwa zrogowaciała", objs: [10, 40] },
    { id: "naczynie", label: "naczynie w skórze właściwej", objs: [10, 40] },
  ],
  "miesien-szkieletowy": [
    { id: "wlokno", label: "włókno mięśniowe", objs: [4, 10, 40] },
    { id: "jadra-brzezne", label: "jądro przy błonie", objs: [10, 40] },
    { id: "prazki", label: "poprzeczne prążki", objs: [40] },
  ],
  "miesien-gladki": [
    { id: "komorka-wrzecionowata", label: "komórka wrzecionowata", objs: [40] },
    { id: "jadro-srodkowe", label: "jedno jądro pośrodku", objs: [10, 40] },
  ],
  "miesien-sercowy": [
    { id: "komorka-serca", label: "komórka rozgałęziona", objs: [40] },
    { id: "wstawka", label: "wstawka", objs: [40] },
    { id: "jadra-serca", label: "jądro w środku", objs: [10, 40] },
    { id: "prazki", label: "prążki", objs: [40] },
  ],
  kosc: [
    { id: "osteon", label: "osteon", objs: [4, 10, 40] },
    { id: "kanal-osteonu", label: "kanał osteonu", objs: [10, 40] },
    { id: "blaszki", label: "blaszki kostne", objs: [10, 40] },
    { id: "komorka-kostna", label: "komórka kostna w jamce", objs: [40] },
  ],
  chrzastka: [
    { id: "jamka-chrzestna", label: "jamka z 2 komórkami", objs: [10, 40] },
    { id: "komorka-chrzestna", label: "komórka chrzęstna", objs: [40] },
    { id: "substancja-miedzykomorkowa", label: "gładka substancja", objs: [10, 40] },
  ],
  tluszczowa: [
    { id: "komorka-tluszczowa", label: "komórka tłuszczowa", objs: [10, 40] },
    { id: "kropla-tluszczu", label: "kropla tłuszczu", objs: [10, 40] },
    { id: "jadro-z-boku", label: "jądro na brzegu", objs: [40] },
  ],
  krew: [
    { id: "erytrocyt", label: "erytrocyt – bez jądra", objs: [10, 40] },
    { id: "leukocyt", label: "leukocyt – z jądrem", objs: [10, 40] },
    { id: "limfocyt", label: "limfocyt", objs: [40] },
    { id: "plytki", label: "płytki krwi", objs: [40] },
    { id: "osocze", label: "tło – osocze", objs: [40] },
  ],
  nerwowa: [
    { id: "cialo-komorki", label: "ciało komórki", objs: [10, 40] },
    { id: "jadro-neuronu", label: "jądro z jąderkiem", objs: [40] },
    { id: "dendryty", label: "dendryt", objs: [10, 40] },
    { id: "akson", label: "akson", objs: [10, 40] },
    { id: "glej", label: "jądro komórki glejowej", objs: [40] },
  ],
};

/* ───────────────────────── barwniki ───────────────────────── */

export type Barwnik = "he" | "niebieski" | "brak";
export const isBarwnik = (s: unknown): s is Barwnik => s === "he" || s === "niebieski" || s === "brak";
export const BARWNIK_NAZWA: Record<Barwnik, string> = { he: "barwnik: róż i fiolet", niebieski: "barwnik: błękit", brak: "bez barwnika" };

export interface Paleta {
  bg0: string;
  bg1: string;
  bg2: string;
  paper: string;
  nuc: string;
  nucPale: string;
  cyto: string;
  edge: string;
  muscle: string;
  band: string;
  matrix: string;
  matrixDark: string;
  fiber: string;
  rbc: string;
  rbcPale: string;
  mucus: string;
  dark: string;
  cart: string;
  cartDark: string;
  neuron: string;
  wbc: string;
  lymph: string;
  plt: string;
}
export type Kolor = keyof Paleta;

/** Te same kształty w trzech barwieniach: kolor zależy od barwnika, a nie od tkanki. */
export const PALETY: Record<Barwnik, Paleta> = {
  // hematoksylina i eozyna (jądra fioletowe, cytoplazma i włókna różowe); rozmaz krwi – jak po barwieniu Giemsy
  he: {
    bg0: "#fbf8fa",
    bg1: "#f1e9ee",
    bg2: "#c9bac5",
    paper: "#f9f5f8",
    nuc: "#4b3a8e",
    nucPale: "#c4b6e2",
    cyto: "#e8a7c4",
    edge: "#c16b97",
    muscle: "#e08cb4",
    band: "#a9467d",
    matrix: "#f3cddd",
    matrixDark: "#d697b6",
    fiber: "#d891b4",
    rbc: "#d9506f",
    rbcPale: "#efa9b8",
    mucus: "#ede7f3",
    dark: "#5a3f6c",
    cart: "#ddd0ec",
    cartDark: "#bea4dc",
    neuron: "#cf8fc0",
    wbc: "#e8d1e7",
    lymph: "#b6c7ee",
    plt: "#7653ac",
  },
  // błękit metylenowy – wszystko w odcieniach niebieskiego
  niebieski: {
    bg0: "#f7fafd",
    bg1: "#e8eef8",
    bg2: "#bdc8dd",
    paper: "#f5f8fc",
    nuc: "#1f3c8f",
    nucPale: "#b3c5ec",
    cyto: "#a7c0ee",
    edge: "#5f82d0",
    muscle: "#95b1ea",
    band: "#3f63b8",
    matrix: "#d4e0f6",
    matrixDark: "#9db4e4",
    fiber: "#99b1e2",
    rbc: "#8aa5d8",
    rbcPale: "#c6d4ee",
    mucus: "#e4eaf7",
    dark: "#273b74",
    cart: "#c5ccf1",
    cartDark: "#97a4e2",
    neuron: "#8ba8e3",
    wbc: "#d1dcf4",
    lymph: "#a6bdeb",
    plt: "#34509f",
  },
  // bez barwnika – tkanki są prawie przezroczyste, widać tylko słabe różnice
  brak: {
    bg0: "#f6f6f4",
    bg1: "#ecece9",
    bg2: "#c6c6c2",
    paper: "#f4f4f2",
    nuc: "#bdbdbf",
    nucPale: "#dedede",
    cyto: "#e6e6e3",
    edge: "#cfcfcb",
    muscle: "#e3e2de",
    band: "#cfcec9",
    matrix: "#eaeae6",
    matrixDark: "#d9d8d3",
    fiber: "#d9d8d3",
    rbc: "#e6d8b9",
    rbcPale: "#eee5d2",
    mucus: "#efefed",
    dark: "#acacaa",
    cart: "#e8e8ea",
    cartDark: "#dcdce0",
    neuron: "#e0dfdc",
    wbc: "#ebebe9",
    lymph: "#e6e6e6",
    plt: "#c9c9c9",
  },
};

/* ───────────────────────── rysunek ───────────────────────── */

export type Wypelnienie = Kolor | "pat-prazki" | "pat-prazki-serce" | "pat-krew";
export interface Layer {
  d: string;
  fill?: Wypelnienie;
  stroke?: Kolor;
  /** grubość kreski w jednostkach viewBox (stała przy każdym powiększeniu) albo w µm, gdy `um` */
  sw?: number;
  um?: boolean;
  op?: number;
  rule?: "evenodd";
}
export interface FeatGeo {
  /** punkt, który wskazuje podpis (µm) */
  at: Pt;
  /** obrys cechy do podświetlenia (ścieżka w µm) */
  ring: string;
  /** kierunek, w którym odsunąć podpis (domyślnie: od środka pola na zewnątrz) */
  dir?: Pt;
}
export interface Drawing {
  layers: Layer[];
  feats: Record<string, FeatGeo>;
  /** kierunek włókien (rad) – do obrócenia wzoru prążków */
  theta: number;
}

/* ───────────────────────── geometria ───────────────────────── */

const fx = (n: number) => String(Math.round(n * 10) / 10);
const P = (p: Pt) => `${fx(p[0])} ${fx(p[1])}`;
export function circ(x: number, y: number, r: number) {
  return `M${fx(x - r)} ${fx(y)}a${fx(r)} ${fx(r)} 0 1 0 ${fx(2 * r)} 0a${fx(r)} ${fx(r)} 0 1 0 ${fx(-2 * r)} 0Z`;
}
export function ell(x: number, y: number, rx: number, ry: number, a: number) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const deg = fx((a * 180) / Math.PI);
  const p1 = `${fx(x + rx * c)} ${fx(y + rx * s)}`;
  const p2 = `${fx(x - rx * c)} ${fx(y - rx * s)}`;
  return `M${p1}A${fx(rx)} ${fx(ry)} ${deg} 1 0 ${p2}A${fx(rx)} ${fx(ry)} ${deg} 1 0 ${p1}Z`;
}
/**
 * Jeden kierunek obiegu dla wszystkich wielokątów: nakładające się kształty w jednej ścieżce (ciało neuronu
 * i jego wypustki) przy regule „nonzero” sumują się, zamiast wycinać w sobie dziury.
 */
function orient(pts: Pt[]): Pt[] {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]!;
    const q = pts[(i + 1) % pts.length]!;
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a < 0 ? [...pts].reverse() : pts;
}
export const poly = (pts: Pt[]) => `M${orient(pts).map(P).join("L")}Z`;
export const line = (pts: Pt[]) => `M${pts.map(P).join("L")}`;
const seg = (a: Pt, b: Pt) => `M${P(a)}L${P(b)}`;
/** kropka – rysowana kreską o zaokrąglonych końcach (oszczędny zapis dla tysięcy drobnych jąder) */
const dot = (x: number, y: number) => `M${fx(x)} ${fx(y)}h0`;
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const lerp2 = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** gładka zamknięta krzywa przez środki boków wielokąta (rogi zaokrąglone) */
export function blob(raw: Pt[]) {
  const pts = orient(raw);
  const n = pts.length;
  let s = `M${P(mid(pts[n - 1]!, pts[0]!))}`;
  for (let i = 0; i < n; i++) s += `Q${P(pts[i]!)} ${P(mid(pts[i]!, pts[(i + 1) % n]!))}`;
  return s + "Z";
}
/** wielokąt z zaokrąglonymi rogami: t – jaka część boku idzie na łuk (0,5 = jak `blob`) */
function rounded(raw: Pt[], t: number) {
  const pts = orient(raw);
  const n = pts.length;
  let s = "";
  for (let i = 0; i < n; i++) {
    const p = pts[i]!;
    const a = lerp2(p, pts[(i + n - 1) % n]!, t);
    const b = lerp2(p, pts[(i + 1) % n]!, t);
    s += `${i ? "L" : "M"}${P(a)}Q${P(p)} ${P(b)}`;
  }
  return s + "Z";
}
const shrink = (pts: Pt[], c: Pt, f: number): Pt[] => pts.map((p) => [c[0] + (p[0] - c[0]) * f, c[1] + (p[1] - c[1]) * f]);
const angDiff = (a: number, b: number) => {
  let d = (a - b) % (2 * Math.PI);
  if (d > Math.PI) d -= 2 * Math.PI;
  if (d < -Math.PI) d += 2 * Math.PI;
  return d;
};

/** zwężająca się wypustka (dendryt, akson) jako wielokąt wokół łamanej */
function taper(pts: Pt[], w0: number, w1: number) {
  const n = pts.length;
  const L = [0];
  for (let i = 1; i < n; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  const tot = L[n - 1]! || 1;
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)]!;
    const b = pts[Math.min(n - 1, i + 1)]!;
    const dl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / dl;
    const ny = (b[0] - a[0]) / dl;
    const w = (w0 + (w1 - w0) * (L[i]! / tot)) / 2;
    left.push([pts[i]![0] + nx * w, pts[i]![1] + ny * w]);
    right.push([pts[i]![0] - nx * w, pts[i]![1] - ny * w]);
  }
  return poly([...left, ...right.reverse()]);
}

/** powtarzalna „losowość” zależna od położenia: liczba z [0, 1) */
export function hh(a: number, b: number, c = 0) {
  let h = Math.imul(a | 0, 0x27d4eb2d) ^ Math.imul((b | 0) + 0x3c6ef372, 0x165667b1) ^ Math.imul((c | 0) + 0x5bd1e995, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
const hr = (a: number, b: number, c: number, lo: number, hi: number) => lo + (hi - lo) * hh(a, b, c);

/** generator liczb losowych (mulberry32) – do jednorazowych układów (kafel rozmazu krwi, neurony) */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface HexCell {
  q: number;
  r: number;
  c: Pt;
  /** 6 narożników wspólnych z sąsiadami (komórki przylegają bez szpar) */
  poly: Pt[];
}
const HEX_DIRS: Pt[] = [
  [1, 0],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [0, -1],
  [1, -1],
];
/**
 * „Plaster miodu” z poruszonymi środkami: komórki o wspólnych bokach (pęcherzyki płucne, komórki tłuszczowe, osteony).
 * Narożnik = środek ciężkości trójkąta trzech sąsiednich środków, więc sąsiedzi mają te same narożniki.
 */
function hexCells(s: number, jit: number, radius: number, salt: number, origin: Pt, jitScale: (q: number, r: number) => number = () => 1) {
  const center = (q: number, r: number): Pt => {
    const j = jit * s * jitScale(q, r);
    return [origin[0] + s * (q + r / 2) + (hh(q, r, salt) - 0.5) * 2 * j, origin[1] + ((s * Math.sqrt(3)) / 2) * r + (hh(q, r, salt + 1) - 0.5) * 2 * j];
  };
  const out: HexCell[] = [];
  const M = Math.ceil(radius / (s * 0.85)) + 2;
  for (let r = -M; r <= M; r++)
    for (let q = -M - Math.ceil(r / 2) - 1; q <= M - Math.floor(r / 2) + 1; q++) {
      const c = center(q, r);
      if (Math.hypot(c[0], c[1]) > radius) continue;
      const nb = HEX_DIRS.map(([dq, dr]) => center(q + dq, r + dr));
      const poly: Pt[] = nb.map((n, k) => {
        const m = nb[(k + 1) % 6]!;
        return [(c[0] + n[0] + m[0]) / 3, (c[1] + n[1] + m[1]) / 3];
      });
      out.push({ q, r, c, poly });
    }
  return out;
}

/** odległość od punktu c wzdłuż kierunku dir do brzegu wielokąta */
function rayDist(c: Pt, dir: Pt, pts: Pt[]) {
  let best = Infinity;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i]!;
    const b = pts[(i + 1) % pts.length]!;
    const ex = b[0] - a[0];
    const ey = b[1] - a[1];
    const den = dir[0] * ey - dir[1] * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = ((a[0] - c[0]) * ey - (a[1] - c[1]) * ex) / den;
    const u = ((a[0] - c[0]) * dir[1] - (a[1] - c[1]) * dir[0]) / den;
    if (t > 0 && u >= 0 && u <= 1) best = Math.min(best, t);
  }
  return best === Infinity ? 0 : best;
}

/** łamana z długościami – do układania komórek nabłonka wzdłuż powierzchni */
interface Walk {
  pts: Pt[];
  L: number[];
  total: number;
}
function walk(pts: Pt[]): Walk {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  return { pts, L, total: L[L.length - 1]! };
}
/** punkt i normalna do środka (w lewo od kierunku marszu… tu: (-ty, tx)) w odległości s od początku */
function walkAt(w: Walk, s: number): { p: Pt; n: Pt } {
  const d = Math.min(Math.max(s, 0), w.total);
  let i = 1;
  while (i < w.pts.length - 1 && w.L[i]! < d) i++;
  const a = w.pts[i - 1]!;
  const b = w.pts[i]!;
  const seg = w.L[i]! - w.L[i - 1]! || 1;
  const u = (d - w.L[i - 1]!) / seg;
  const tx = (b[0] - a[0]) / seg;
  const ty = (b[1] - a[1]) / seg;
  return { p: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], n: [-ty, tx] };
}
const add = (p: Pt, n: Pt, k: number): Pt => [p[0] + n[0] * k, p[1] + n[1] * k];

/** pole widzenia z zapasem (µm) */
const reach = (o: Obj) => FIELD[o] * 1.08 + 12;

/* ───────────────────────── 1. nabłonek jednowarstwowy płaski – pęcherzyki płucne ───────────────────────── */

function genPlaski(o: Obj): Drawing {
  const G = reach(o);
  const s = 170;
  const cells = hexCells(s, 0.2, G + s, 11, [-s / 2, 0], (q, r) => (Math.abs(q) <= 1 && Math.abs(r) <= 1 ? 0 : 1));
  const holes: string[] = [circ(0, 0, G + 40)];
  const outl: string[] = [];
  const nuc: string[] = [];
  const rbc: string[] = [];
  const nucW = o === 4 ? 2.4 : 1.9;
  for (const c of cells) {
    const h = rounded(shrink(c.poly, c.c, 0.955), 0.22);
    holes.push(h);
    if (o !== 4) outl.push(h);
    for (let k = 0; k < 3; k++) {
      const A = c.poly[(k + 5) % 6]!;
      const B = c.poly[k]!;
      const m = mid(A, B);
      if (Math.hypot(m[0], m[1]) > G + 60) continue;
      if (c.q === 0 && c.r === 0 && k === 0) continue; // ściana w środku pola – niżej, ręcznie
      const ang = Math.atan2(B[1] - A[1], B[0] - A[0]);
      const nx = -Math.sin(ang);
      const ny = Math.cos(ang);
      const salt = c.q * 1013 + c.r * 37 + k * 7;
      const n = hh(salt, 1, 12) < 0.55 ? 1 : 2;
      const t0 = hh(salt, 2, 12);
      for (let i = 0; i < n; i++) {
        const t = n === 1 ? 0.3 + 0.4 * t0 : (i === 0 ? 0.2 : 0.66) + 0.12 * hh(salt, 3 + i, 12);
        const side = hh(salt, 5 + i, 12) < 0.5 ? -1 : 1;
        const p = lerp2(A, B, t);
        nuc.push(ell(p[0] + nx * side * 2.6, p[1] + ny * side * 2.6, 6.4, nucW, ang));
      }
      if (hh(salt, 9, 12) < 0.45) {
        const p = lerp2(A, B, n === 1 ? (t0 < 0.5 ? 0.8 : 0.16) : 0.45);
        rbc.push(circ(p[0], p[1], 3.3));
      }
    }
  }
  // ściana między dwoma pęcherzykami w środku pola: dwa spłaszczone jądra i naczynie włosowate z krwinką
  nuc.push(ell(2.6, -16, 6.4, nucW, Math.PI / 2));
  nuc.push(ell(-2.5, 38, 6.0, nucW, Math.PI / 2));
  rbc.push(circ(0, 18, 3.3));
  const c00 = cells.find((c) => c.q === 0 && c.r === 0)!;
  return {
    theta: 0,
    layers: [
      { d: holes.join(""), fill: "cyto", rule: "evenodd" },
      { d: outl.join(""), stroke: "edge", sw: o === 40 ? 1.2 : 0.7, op: 0.8 },
      { d: rbc.join(""), fill: "rbc" },
      { d: nuc.join(""), fill: "nuc" },
    ],
    feats: {
      pecherzyk: { at: o === 40 ? [-46, -14] : [-85, 0], ring: rounded(shrink(c00.poly, c00.c, 0.955), 0.22) },
      "komorka-plaska": { at: [0, -32], ring: poly([[-7.5, -47], [7.5, -47], [7.5, 9], [-7.5, 9]]) },
      jadro: { at: [2.6, -16], ring: ell(2.6, -16, 9.5, 4.2, Math.PI / 2) },
      naczynie: { at: [0, 18], ring: circ(0, 18, 7) },
    },
  };
}

/* ───────────────────────── 2. nabłonek walcowaty z mikrokosmkami – jelito cienkie ───────────────────────── */

function villusPts(x0: number, W: number, tip: number, base: number, step: number): Pt[] {
  const r = W / 2;
  const cy = tip + r;
  const pts: Pt[] = [];
  for (let y = base; y > cy; y -= step) pts.push([x0 - r, y]);
  const nA = Math.ceil((Math.PI * r) / step);
  for (let i = 0; i <= nA; i++) {
    const th = Math.PI + (i / nA) * Math.PI;
    pts.push([x0 + r * Math.cos(th), cy + r * Math.sin(th)]);
  }
  for (let y = cy + step; y <= base; y += step) pts.push([x0 + r, y]);
  return pts;
}

function genWalcowaty(o: Obj): Drawing {
  const G = reach(o);
  const BASE = 430;
  const H = 24;
  const CW = 6.6;
  const core: string[] = [];
  const cyto: string[] = [];
  const edges: string[] = [];
  const nuc: string[] = [];
  const mucus: string[] = [];
  const brush: string[] = [];
  const brushLines: string[] = [];
  const nucLine: string[] = [];
  const rbc: string[] = [];
  const vessel: string[] = [];
  const feats: Record<string, FeatGeo> = {};

  // błona śluzowa pod kosmkami: krypty i mięśniówka (widać je tylko przy 4×)
  core.push(poly([[-G - 40, BASE - 4], [G + 40, BASE - 4], [G + 40, 620], [-G - 40, 620]]));
  const muscle = o === 4 ? poly([[-G - 40, 620], [G + 40, 620], [G + 40, G + 60], [-G - 40, G + 60]]) : "";
  const crypt: string[] = [];
  const cryptLumen: string[] = [];
  const muscleNuc: string[] = [];
  if (o === 4) {
    for (let i = -14; i <= 14; i++) {
      const x = i * 58 + hr(i, 0, 25, -8, 8);
      if (Math.abs(x) > G) continue;
      crypt.push(ell(x, 520, 22, 72, Math.PI / 2 + hr(i, 1, 25, -0.08, 0.08)));
      cryptLumen.push(ell(x, 520, 4, 58, Math.PI / 2));
    }
    for (let y = 630; y < G + 40; y += 9)
      for (let x = -G; x < G; x += 40) {
        const xx = x + hr(Math.round(x), Math.round(y), 26, 0, 30);
        if (Math.hypot(xx, y) > G + 10) continue;
        muscleNuc.push(seg([xx - 6, y], [xx + 6, y]));
      }
  }

  for (let i = -6; i <= 6; i++) {
    const x0 = i === 0 ? 0 : i * 175 + hr(i, 0, 21, -18, 18);
    const W = i === 0 ? 112 : hr(i, 1, 21, 96, 124);
    const tip = i === 0 ? -40 : hr(i, 2, 21, -70, 170);
    if (Math.abs(x0) - W / 2 > G + 10) continue;
    const pts = villusPts(x0, W, tip, BASE, 3);
    core.push(poly(pts));
    const w = walk(pts);
    const r = W / 2;
    const cyv = tip + r;
    const sApex = BASE - cyv + (Math.PI * r) / 2;
    if (o !== 40) {
      // pasmo nabłonka (bez granic komórek – przy małym powiększeniu ich nie widać)
      const inner: Pt[] = [];
      const mids: Pt[] = [];
      for (let s = 0; s <= w.total; s += 3) {
        const { p, n } = walkAt(w, s);
        inner.push(add(p, n, H));
        mids.push(add(p, n, H * 0.62));
      }
      cyto.push(poly([...pts, ...inner.reverse()]));
      if (o === 10) brush.push(line(pts));
      else nucLine.push(line(mids));
    }
    const n = Math.max(1, Math.round(w.total / CW));
    const bnd = (j: number) => (j <= 0 || j >= n ? (j * w.total) / n : ((j + (hh(i, j, 23) - 0.5) * 0.25) * w.total) / n);
    const jApex = Math.floor((sApex / w.total) * n);
    for (let j = 0; j < n; j++) {
      const sa = bnd(j);
      const sb = bnd(j + 1);
      const A = walkAt(w, sa);
      const B = walkAt(w, sb);
      const M = walkAt(w, (sa + sb) / 2);
      if (Math.hypot(M.p[0], M.p[1]) > G + 20) continue;
      const nearApex = i === 0 && Math.abs(j - jApex) < 9;
      const goblet = (i === 0 && j === jApex + 4) || (!nearApex && hh(i, j, 24) < 0.13);
      const ang = Math.atan2(M.n[1], M.n[0]);
      const cell: Pt[] = [A.p, B.p, add(B.p, B.n, H), add(A.p, A.n, H)];
      if (o === 40) {
        cyto.push(poly(cell));
        edges.push(poly(cell));
      }
      if (o === 4) continue;
      if (goblet) {
        const mc = add(M.p, M.n, 8.5);
        mucus.push(ell(mc[0], mc[1], 7.5, 3.1, ang));
        const nc = add(M.p, M.n, 20);
        nuc.push(ell(nc[0], nc[1], 2.4, 1.6, ang));
        if (i === 0 && j === jApex + 4) feats["komorka-kubkowa"] = { at: mc, ring: poly(cell) };
      } else {
        const nc = add(M.p, M.n, H * 0.62);
        nuc.push(ell(nc[0], nc[1], 4.6, 1.7, ang));
        if (i === 0 && j === jApex - 3) feats["jadro"] = { at: nc, ring: ell(nc[0], nc[1], 7.6, 3.8, ang) };
        if (o === 40) {
          brush.push(poly([A.p, B.p, add(B.p, B.n, -1.7), add(A.p, A.n, -1.7)]));
          for (let s = sa + 0.4; s < sb - 0.2; s += 0.75) {
            const q = walkAt(w, s);
            brushLines.push(seg(q.p, add(q.p, q.n, -1.7)));
          }
        }
      }
    }
    // naczynie włosowate w osi kosmka
    if (o !== 4) {
      const vc: Pt = i === 0 ? [11, 40] : [x0 + hr(i, 3, 21, -10, 10), cyv + hr(i, 4, 21, 30, 200)];
      vessel.push(circ(vc[0], vc[1], 6.5));
      rbc.push(circ(vc[0] - 1, vc[1] - 1.5, 3.1), circ(vc[0] + 2, vc[1] + 2.5, 3.0));
    }
    if (i === 0) {
      feats["kosmek"] = { at: [0, 150], ring: line(pts) };
      const band = (s0: number, s1: number, d0: number, d1: number) => {
        const a: Pt[] = [];
        const b: Pt[] = [];
        for (let s = s0; s <= s1; s += 2) {
          const q = walkAt(w, s);
          a.push(add(q.p, q.n, d0));
          b.push(add(q.p, q.n, d1));
        }
        return poly([...a, ...b.reverse()]);
      };
      const lab = walkAt(w, sApex + 12);
      feats["komorki-walcowate"] = { at: add(lab.p, lab.n, 12), ring: band(sApex - 14, sApex + 22, 0, H) };
      const mk = walkAt(w, sApex - 16);
      feats["mikrokosmki"] = { at: add(mk.p, mk.n, -1), ring: band(sApex - 32, sApex + 4, -2.8, 0.6) };
      feats["naczynie"] = { at: [11, 40], ring: circ(11, 40, 9) };
    }
  }
  // jądra komórek tkanki łącznej w osi kosmków
  const coreNuc: string[] = [];
  if (o !== 4)
    for (let gx = -G; gx < G; gx += 13)
      for (let gy = -G; gy < Math.min(BASE, G); gy += 13) {
        const ix = Math.round(gx / 13);
        const iy = Math.round(gy / 13);
        if (hh(ix, iy, 27) > 0.42) continue;
        const x = gx + hr(ix, iy, 28, 0, 13);
        const y = gy + hr(ix, iy, 29, 0, 13);
        // w którym kosmku?
        const vi = Math.round(x / 175);
        const x0 = vi === 0 ? 0 : vi * 175 + hr(vi, 0, 21, -18, 18);
        const W = vi === 0 ? 112 : hr(vi, 1, 21, 96, 124);
        const tip = vi === 0 ? -40 : hr(vi, 2, 21, -70, 170);
        const r = W / 2;
        const cyv = tip + r;
        const inside = y >= cyv ? Math.abs(x - x0) < r - H - 3 : Math.hypot(x - x0, y - cyv) < r - H - 3;
        if (!inside || Math.hypot(x - 11, y - 40) < 10) continue;
        coreNuc.push(ell(x, y, 2.3, 1.7, hh(ix, iy, 30) * Math.PI));
      }

  return {
    theta: 0,
    layers: [
      { d: core.join(""), fill: "matrix" },
      ...(o === 4
        ? [
            { d: muscle, fill: "muscle" as const },
            { d: muscleNuc.join(""), stroke: "nuc" as const, sw: 1 },
            { d: crypt.join(""), fill: "cyto" as const },
            { d: cryptLumen.join(""), fill: "paper" as const },
          ]
        : []),
      { d: vessel.join(""), stroke: "edge", sw: o === 40 ? 1.2 : 0.7 },
      { d: rbc.join(""), fill: "rbc" },
      { d: coreNuc.join(""), fill: "nuc", op: 0.9 },
      { d: cyto.join(""), fill: "cyto" },
      { d: edges.join(""), stroke: "edge", sw: 0.8, op: 0.75 },
      { d: mucus.join(""), fill: "mucus", stroke: "edge", sw: 0.7 },
      ...(o === 40
        ? [
            { d: brush.join(""), fill: "muscle" as const },
            { d: brushLines.join(""), stroke: "band" as const, sw: 0.7, op: 0.6 },
          ]
        : o === 10
          ? [{ d: brush.join(""), stroke: "band" as const, sw: 1.4 }]
          : [{ d: nucLine.join(""), stroke: "nuc" as const, sw: 1.1, op: 0.85 }]),
      { d: nuc.join(""), fill: "nuc" },
    ],
    feats,
  };
}

/* ───────────────────────── chrząstka (też w ścianie tchawicy) ───────────────────────── */

interface Chondro {
  terr: string[];
  lac: string[];
  cell: string[];
  nuc: string[];
}
function chondroGroups(o: Obj, G: number, accept: (x: number, y: number) => boolean, flat: (y: number) => boolean, salt: number, out: Chondro) {
  const S = 40;
  const M = Math.ceil(G / S) + 1;
  for (let i = -M; i <= M; i++)
    for (let j = -M; j <= M; j++) {
      const p: Pt = [i * S + (hh(i, j, salt) - 0.5) * 0.7 * S, j * S + (hh(i, j, salt + 1) - 0.5) * 0.7 * S];
      if (Math.hypot(p[0], p[1]) > G + 12 || !accept(p[0], p[1])) continue;
      const h = hh(i, j, salt + 2);
      const isFlat = flat(p[1]);
      const n = isFlat ? 1 : h < 0.3 ? 1 : h < 0.7 ? 2 : h < 0.92 ? 3 : 4;
      const a = isFlat ? hr(i, j, salt + 3, -0.15, 0.15) : hh(i, j, salt + 3) * Math.PI;
      const offs: Pt[] =
        n === 1
          ? [[0, 0]]
          : n === 2
            ? [[-5.4, 0], [5.4, 0]]
            : n === 3
              ? hh(i, j, salt + 4) < 0.5
                ? [[-10.6, 0], [0, 0], [10.6, 0]]
                : [[-5.4, -3.6], [5.4, -3.6], [0, 5.4]]
              : [[-5.4, -4.6], [5.4, -4.6], [-5.4, 4.6], [5.4, 4.6]];
      addChondro(o, p, a, offs, isFlat, out);
    }
}
function addChondro(o: Obj, p: Pt, a: number, offs: Pt[], isFlat: boolean, out: Chondro) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const ex = Math.max(...offs.map((q) => Math.abs(q[0])));
  const ey = Math.max(...offs.map((q) => Math.abs(q[1])));
  if (o !== 4) out.terr.push(ell(p[0], p[1], ex + (isFlat ? 11 : 10.5), ey + (isFlat ? 6 : 9.8), a));
  for (const [ox, oy] of offs) {
    const q: Pt = [p[0] + ox * c - oy * s, p[1] + ox * s + oy * c];
    if (o === 4) {
      out.lac.push(dot(q[0], q[1]));
      continue;
    }
    if (isFlat) {
      out.lac.push(ell(q[0], q[1], 6.2, 2.4, a));
      out.cell.push(ell(q[0] + 0.3, q[1] + 0.2, 5.0, 1.7, a));
      out.nuc.push(ell(q[0] + 0.3, q[1] + 0.2, 2.2, 1.1, a));
    } else {
      out.lac.push(ell(q[0], q[1], 5.0, 4.2, a));
      out.cell.push(ell(q[0] + 0.4 * c, q[1] + 0.4 * s + 0.3, 3.9, 3.2, a));
      out.nuc.push(circ(q[0] + 0.5 * c, q[1] + 0.5 * s + 0.3, 1.55));
    }
  }
}
function chondroLayers(o: Obj, ch: Chondro): Layer[] {
  if (o === 4) return [{ d: ch.lac.join(""), stroke: "paper", sw: 2.6 }];
  return [
    { d: ch.terr.join(""), fill: "cartDark", op: 0.55 },
    { d: ch.lac.join(""), fill: "paper" },
    { d: ch.cell.join(""), fill: "cyto", op: 0.92 },
    { d: ch.nuc.join(""), fill: "nuc" },
  ];
}

/* ───────────────────────── 3. nabłonek migawkowy – tchawica ───────────────────────── */

function genMigawkowy(o: Obj): Drawing {
  const G = reach(o);
  const ys = (x: number) => 2.5 * Math.sin(x / 47 + 0.6);
  const H = 34;
  const yb = (x: number) => ys(x) + H;
  const CW = 6.8;
  const CART = 362;
  const bx = (i: number) => (i + (hh(i, 0, 31) - 0.5) * 0.3) * CW;
  const cyto: string[] = [];
  const edges: string[] = [];
  const nuc: string[] = [];
  const mucus: string[] = [];
  const cilia: string[] = [];
  const basal: string[] = [];
  const feats: Record<string, FeatGeo> = {};
  const i0 = Math.floor(-G / CW) - 1;
  const i1 = Math.ceil(G / CW) + 1;
  const isGoblet = (i: number) => i === -2 || (Math.abs(i) > 6 && hh(i, 1, 31) < 0.16);
  if (o === 4) {
    const top: Pt[] = [];
    const bot: Pt[] = [];
    for (let x = -G - 10; x <= G + 10; x += 6) {
      top.push([x, ys(x)]);
      bot.push([x, yb(x)]);
    }
    cyto.push(poly([...top, ...bot.reverse()]));
  }
  for (let i = i0; i < i1; i++) {
    const xa = bx(i);
    const xb = bx(i + 1);
    const xm = (xa + xb) / 2;
    const goblet = isGoblet(i);
    const cell: Pt[] = [[xa, ys(xa)], [xb, ys(xb)], [xb, yb(xb)], [xa, yb(xa)]];
    if (o === 4) {
      if (hh(i, 2, 31) < 0.5) nuc.push(dot(xm, ys(xm) + H * 0.55));
      continue;
    }
    cyto.push(poly(cell));
    if (o === 40) edges.push(poly(cell));
    if (goblet) {
      const my = ys(xm) + 10;
      mucus.push(ell(xm, my, 9, 3.3, Math.PI / 2), ell(xm, ys(xm) - 0.6, 2.4, 1.3, 0));
      nuc.push(ell(xm, ys(xm) + 27, 2.6, 1.5, 0));
      if (i === -2) feats["komorka-kubkowa"] = { at: [xm, my], ring: poly(cell) };
    } else {
      nuc.push(ell(xm, ys(xm) + H * hr(i, 2, 31, 0.42, 0.62), 4.5, 1.85, Math.PI / 2));
      if (o === 40) {
        basal.push(seg([xa + 0.3, ys(xa + 0.3)], [xb - 0.3, ys(xb - 0.3)]));
        for (let x = xa + 0.5; x < xb - 0.3; x += 0.8) {
          const b = Math.sin(x / 8.5);
          const y = ys(x);
          cilia.push(line([[x, y - 0.3], [x + 0.7 * b, y - 3.6], [x + 1.6 * b, y - 7.2]]));
        }
      } else {
        cilia.push(poly([[xa, ys(xa) - 7.2], [xb, ys(xb) - 7.2], [xb, ys(xb)], [xa, ys(xa)]]));
      }
    }
    if (hh(i, 3, 31) < 0.4) nuc.push(circ(xm + 1.4, yb(xm) - 3.3, 2.3)); // komórki podstawne
  }
  // warstwa śluzu z pyłkami na rzęskach
  const muc: string[] = [];
  const dust: string[] = [];
  if (o !== 4) {
    const top: Pt[] = [];
    const bot: Pt[] = [];
    for (let x = -G - 10; x <= G + 10; x += 3) {
      top.push([x, ys(x) - 15 - 2 * Math.sin(x / 13)]);
      bot.push([x, ys(x) - 8.4]);
    }
    muc.push(poly([...top, ...bot.reverse()]));
    for (let x = -G; x < G; x += 9) {
      const ix = Math.round(x / 9);
      if (hh(ix, 0, 33) > 0.38) continue;
      const xx = x + hr(ix, 1, 33, 0, 9);
      dust.push(circ(xx, ys(xx) - hr(ix, 2, 33, 10, 13.5), hr(ix, 3, 33, 0.7, 1.4)));
    }
  }
  // błona podstawna i tkanka łączna pod nabłonkiem
  const bm: Pt[] = [];
  for (let x = -G - 10; x <= G + 10; x += 4) bm.push([x, yb(x)]);
  const lp = poly([...bm, [G + 10, CART], [-G - 10, CART]]);
  const fibers: string[] = [];
  const fibroNuc: string[] = [];
  const vessels: string[] = [];
  const rbc: string[] = [];
  const glands: string[] = [];
  const glandLumen: string[] = [];
  const nFib = o === 40 ? 26 : o === 10 ? 110 : 90;
  const r = rng(301);
  for (let f = 0; f < nFib; f++) {
    const x = (r() - 0.5) * 2 * G;
    const y = H + 6 + r() * (CART - H - 30);
    if (Math.hypot(x, y) > G + 20) continue;
    const a = (r() - 0.5) * 0.7;
    const pts: Pt[] = [];
    for (let k = 0; k < 6; k++) pts.push([x + Math.cos(a) * k * 9, y + Math.sin(a) * k * 9 + Math.sin(k * 1.7 + f) * 1.6]);
    fibers.push(line(pts));
  }
  for (let gx = -G; gx < G; gx += 16)
    for (let gy = H + 4; gy < CART - 4; gy += 16) {
      const ix = Math.round(gx / 16);
      const iy = Math.round(gy / 16);
      if (hh(ix, iy, 34) > 0.33) continue;
      const x = gx + hr(ix, iy, 35, 0, 16);
      const y = gy + hr(ix, iy, 36, 0, 16);
      if (Math.hypot(x, y) > G + 10 || Math.hypot(x - 26.5, y - 58.5) < 11) continue;
      if (o === 4) fibroNuc.push(dot(x, y));
      else fibroNuc.push(ell(x, y, 3.4, 1.1, hr(ix, iy, 37, -0.4, 0.4)));
    }
  vessels.push(circ(26.5, 58.5, 6.5));
  rbc.push(circ(25.2, 57.2, 3.1), circ(28.2, 60.6, 3.0));
  for (let gx = -G; gx < G; gx += 70)
    for (let gy = 90; gy < CART - 20; gy += 70) {
      const ix = Math.round(gx / 70);
      const iy = Math.round(gy / 70);
      const x = gx + hr(ix, iy, 38, 0, 50);
      const y = gy + hr(ix, iy, 39, 0, 40);
      if (Math.hypot(x, y) > G + 10) continue;
      if (hh(ix, iy, 40) < 0.35) {
        const vr = hr(ix, iy, 41, 6, 12);
        vessels.push(circ(x, y, vr));
        rbc.push(circ(x - vr * 0.3, y, 3), circ(x + vr * 0.3, y + 1.5, 3));
      }
    }
  // gruczoły (widać przy 10× i 4×)
  for (let gx = -G; gx < G; gx += 55)
    for (let gy = 150; gy < CART - 30; gy += 55) {
      const ix = Math.round(gx / 55);
      const iy = Math.round(gy / 55);
      if (hh(ix, iy, 42) > 0.5) continue;
      const x = gx + hr(ix, iy, 43, 0, 30);
      const y = gy + hr(ix, iy, 44, 0, 25);
      if (Math.hypot(x, y) > G + 20) continue;
      glands.push(circ(x, y, 18));
      glandLumen.push(circ(x, y, 2.6));
      if (o !== 4)
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * 2 * Math.PI + hh(ix, iy, 45);
          fibroNuc.push(circ(x + Math.cos(a) * 12.5, y + Math.sin(a) * 12.5, 2));
        }
    }
  // ochrzęstna i chrząstka szklista (pierścień tchawicy) – przy 4×
  const cartLayers: Layer[] = [];
  if (G > CART) {
    const ch: Chondro = { terr: [], lac: [], cell: [], nuc: [] };
    chondroGroups(o, G, (_x, y) => y > CART + 40, (y) => y < CART + 85, 51, ch);
    const peri: string[] = [];
    for (let x = -G; x < G; x += 13)
      for (let y = CART + 4; y < CART + 36; y += 9) if (hh(Math.round(x), Math.round(y), 52) < 0.5) peri.push(o === 4 ? dot(x, y) : ell(x, y, 4.6, 1.1, 0));
    cartLayers.push(
      { d: poly([[-G - 10, CART], [G + 10, CART], [G + 10, CART + 38], [-G - 10, CART + 38]]), fill: "matrix" },
      { d: poly([[-G - 10, CART + 38], [G + 10, CART + 38], [G + 10, G + 40], [-G - 10, G + 40]]), fill: "cart" },
      { d: peri.join(""), ...(o === 4 ? { stroke: "nuc" as const, sw: 1.3 } : { fill: "nuc" as const }) },
      ...chondroLayers(o, ch),
    );
  }

  const xr = (x0: number, x1: number, d0: (x: number) => number, d1: (x: number) => number) => {
    const a: Pt[] = [];
    const b: Pt[] = [];
    for (let x = x0; x <= x1 + 0.01; x += 2) {
      a.push([x, d0(x)]);
      b.push([x, d1(x)]);
    }
    return poly([...a, ...b.reverse()]);
  };
  feats["rzeski"] = { at: [8, ys(8) - 4], ring: xr(-24, 24, (x) => ys(x) - 8.4, (x) => ys(x) + 0.5) };
  feats["komorki-walcowate"] = { at: [27, ys(27) + 17], ring: xr(bx(1), bx(5), ys, yb) };
  feats["sluz"] = { at: [-37, ys(-37) - 11.5], ring: xr(-52, -22, (x) => ys(x) - 16.5, (x) => ys(x) - 7.8) };
  feats["naczynie"] = { at: [26.5, 58.5], ring: circ(26.5, 58.5, 9) };

  const dotNuc = o === 4;
  return {
    theta: 0,
    layers: [
      { d: lp, fill: "matrix" },
      { d: fibers.join(""), stroke: "fiber", sw: o === 40 ? 0.8 : 0.5, op: 0.7 },
      { d: glands.join(""), fill: "cyto", stroke: "edge", sw: 0.6 },
      { d: glandLumen.join(""), fill: "paper" },
      { d: vessels.join(""), stroke: "edge", sw: o === 40 ? 1.2 : 0.7 },
      { d: rbc.join(""), fill: "rbc" },
      { d: fibroNuc.join(""), ...(dotNuc ? { stroke: "nuc" as const, sw: 1.2 } : { fill: "nuc" as const, op: 0.9 }) },
      ...cartLayers,
      { d: line(bm), stroke: "band", sw: o === 40 ? 2 : o === 10 ? 1.2 : 0.8 },
      { d: cyto.join(""), fill: "cyto" },
      { d: edges.join(""), stroke: "edge", sw: 0.7, op: 0.75 },
      { d: mucus.join(""), fill: "mucus", stroke: "edge", sw: 0.7 },
      { d: muc.join(""), fill: "mucus", op: 0.75, stroke: "edge", sw: 0.5 },
      { d: dust.join(""), fill: "dark", op: 0.85 },
      ...(o === 40
        ? [
            { d: cilia.join(""), stroke: "edge" as const, sw: 0.9 },
            { d: basal.join(""), stroke: "band" as const, sw: 1.5 },
          ]
        : [{ d: cilia.join(""), fill: "edge" as const, op: 0.45 }]),
      { d: nuc.join(""), ...(dotNuc ? { stroke: "nuc" as const, sw: 1.1 } : { fill: "nuc" as const }) },
    ],
    feats,
  };
}

/* ───────────────────────── 4. nabłonek wielowarstwowy – naskórek ───────────────────────── */

function genWielowarstwowy(o: Obj): Drawing {
  const G = reach(o);
  const ys = (x: number) => -62 + 2 * Math.sin(x / 31);
  const yb = (x: number) => 46 + 13 * Math.sin((x * 2 * Math.PI) / 96 + 0.9);
  const Y = (x: number, u: number) => yb(x) + (ys(x) - yb(x)) * u;
  const ROWS: { u0: number; u1: number; w: number; k: "b" | "s" | "g" }[] = [
    { u0: 0, u1: 0.1, w: 7.2, k: "b" },
    { u0: 0.1, u1: 0.2, w: 10.5, k: "s" },
    { u0: 0.2, u1: 0.3, w: 11.5, k: "s" },
    { u0: 0.3, u1: 0.4, w: 12.5, k: "s" },
    { u0: 0.4, u1: 0.5, w: 13.5, k: "s" },
    { u0: 0.5, u1: 0.6, w: 14.5, k: "s" },
    { u0: 0.6, u1: 0.67, w: 16, k: "g" },
    { u0: 0.67, u1: 0.73, w: 18, k: "g" },
  ];
  const cyto: string[] = [];
  const edges: string[] = [];
  const nuc: string[] = [];
  const gran: string[] = [];
  const band = (x0: number, x1: number, u0: number, u1: number, step = 4) => {
    const a: Pt[] = [];
    const b: Pt[] = [];
    for (let x = x0; x <= x1 + 0.01; x += step) {
      a.push([x, Y(x, u0)]);
      b.push([x, Y(x, u1)]);
    }
    return poly([...a, ...b.reverse()]);
  };
  cyto.push(band(-G - 10, G + 10, 0, 0.73, 6));
  ROWS.forEach((row, m) => {
    const off = (m * 0.37) % 1;
    const bxr = (i: number) => (i + off + (hh(i, m, 41) - 0.5) * 0.35) * row.w;
    const i0 = Math.floor(-G / row.w) - 2;
    const i1 = Math.ceil(G / row.w) + 2;
    for (let i = i0; i < i1; i++) {
      const xa = bxr(i);
      const xb = bxr(i + 1);
      const xm = (xa + xb) / 2;
      if (Math.abs(xm) > G + 10) continue;
      if (o !== 4) edges.push(poly([[xa, Y(xa, row.u0)], [xb, Y(xb, row.u0)], [xb, Y(xb, row.u1)], [xa, Y(xa, row.u1)]]));
      const um = (row.u0 + row.u1) / 2;
      const nx = xm + hr(i, m, 42, -1.2, 1.2);
      const ny = Y(nx, um);
      if (o === 4) {
        if (row.k !== "g" && hh(i, m, 43) < 0.7) nuc.push(dot(nx, ny));
        continue;
      }
      if (row.k === "b") nuc.push(ell(nx, ny, 3.6, 2.3, Math.PI / 2));
      else if (row.k === "s") nuc.push(ell(nx, ny, 3.1, 2.6, hr(i, m, 44, -0.4, 0.4)));
      else {
        nuc.push(ell(nx, ny, 4.4, 1.4, 0));
        if (o === 40)
          for (let g = 0; g < 6; g++) gran.push(circ(xa + (xb - xa) * hr(i, m * 10 + g, 45, 0.1, 0.9), Y(xm, row.u0 + (row.u1 - row.u0) * hr(i, m * 10 + g, 46, 0.15, 0.85)), 0.55));
      }
    }
  });
  // warstwa zrogowaciała: płaskie, martwe łuski bez jąder
  const corn = band(-G - 10, G + 10, 0.73, 1, 4);
  const cornLines: string[] = [];
  if (o !== 4)
    for (const u of o === 40 ? [0.765, 0.8, 0.835, 0.87, 0.905, 0.94, 0.97] : [0.8, 0.87, 0.94]) {
      const pts: Pt[] = [];
      for (let x = -G - 10; x <= G + 10; x += 3) pts.push([x, Y(x, u) + 0.7 * Math.sin(x / 4.3 + u * 31)]);
      cornLines.push(line(pts));
    }
  // skóra właściwa (tkanka łączna z naczyniami)
  const derm: Pt[] = [];
  for (let x = -G - 10; x <= G + 10; x += 4) derm.push([x, yb(x)]);
  const dermis = poly([...derm, [G + 10, G + 60], [-G - 10, G + 60]]);
  const fibers: string[] = [];
  const fibroNuc: string[] = [];
  const vessels: string[] = [];
  const rbc: string[] = [];
  const glands: string[] = [];
  const glandLumen: string[] = [];
  const r = rng(401);
  const nFib = o === 40 ? 30 : o === 10 ? 150 : 260;
  for (let f = 0; f < nFib; f++) {
    const x = (r() - 0.5) * 2 * G;
    const y = 50 + r() * (G + 20);
    if (y < yb(x) + 4 || Math.hypot(x, y) > G + 20) continue;
    const a = (r() - 0.5) * 1.2;
    const len = o === 4 ? 22 : 10;
    const pts: Pt[] = [];
    for (let k = 0; k < 6; k++) pts.push([x + Math.cos(a) * k * len, y + Math.sin(a) * k * len + Math.sin(k * 1.9 + f) * 2]);
    fibers.push(line(pts));
  }
  for (let gx = -G; gx < G; gx += 17)
    for (let gy = 20; gy < G + 10; gy += 17) {
      const ix = Math.round(gx / 17);
      const iy = Math.round(gy / 17);
      if (hh(ix, iy, 47) > 0.35) continue;
      const x = gx + hr(ix, iy, 48, 0, 17);
      const y = gy + hr(ix, iy, 49, 0, 17);
      if (y < yb(x) + 4 || Math.hypot(x, y) > G + 10) continue;
      fibroNuc.push(o === 4 ? dot(x, y) : ell(x, y, 3.6, 1.1, hr(ix, iy, 50, -0.6, 0.6)));
    }
  for (let m = -12; m <= 12; m++) {
    const xp = -37.75 + 96 * m;
    if (Math.abs(xp) > G + 10) continue;
    const yp = yb(xp) + 9;
    vessels.push(ell(xp, yp + 1, 6.2, 7.4, Math.PI / 2));
    rbc.push(circ(xp - 0.6, yp - 1.5, 3), circ(xp + 0.8, yp + 3.6, 2.9));
  }
  if (o === 4) {
    for (const [cx, cy] of [
      [-420, 520],
      [160, 610],
      [480, 430],
      [-120, 380],
    ] as Pt[]) {
      for (let k = 0; k < 7; k++) {
        const x = cx + hr(cx, k, 53, -40, 40);
        const y = cy + hr(cy, k, 54, -30, 30);
        glands.push(circ(x, y, 14));
        glandLumen.push(circ(x, y, 4));
      }
    }
    for (let k = 0; k < 9; k++) {
      const x = hr(k, 0, 55, -G, G);
      const y = hr(k, 1, 55, 150, G);
      if (Math.hypot(x, y) > G) continue;
      vessels.push(circ(x, y, hr(k, 2, 55, 10, 22)));
    }
  }
  return {
    theta: 0,
    layers: [
      { d: dermis, fill: "matrix" },
      { d: fibers.join(""), stroke: "fiber", sw: o === 40 ? 0.9 : 0.55, op: 0.75 },
      { d: glands.join(""), fill: "cyto", stroke: "edge", sw: 0.5 },
      { d: glandLumen.join(""), fill: "paper" },
      { d: vessels.join(""), stroke: "edge", sw: o === 40 ? 1.2 : 0.7 },
      { d: rbc.join(""), fill: "rbc" },
      { d: fibroNuc.join(""), ...(o === 4 ? { stroke: "nuc" as const, sw: 1.1 } : { fill: "nuc" as const, op: 0.9 }) },
      { d: cyto.join(""), fill: "cyto" },
      { d: edges.join(""), stroke: "edge", sw: o === 40 ? 0.8 : 0.5, op: 0.8 },
      { d: corn, fill: "muscle", op: 0.9 },
      { d: cornLines.join(""), stroke: "band", sw: o === 40 ? 0.8 : 0.5, op: 0.75 },
      { d: gran.join(""), fill: "nuc" },
      { d: nuc.join(""), ...(o === 4 ? { stroke: "nuc" as const, sw: 1.2 } : { fill: "nuc" as const }) },
      { d: line(derm), stroke: "band", sw: o === 40 ? 1.1 : 0.6, op: 0.6 },
    ],
    feats: {
      warstwy: { at: [0, Y(0, 0.42)], ring: band(-13, 13, 0, 1, 2) },
      "warstwa-podstawna": { at: [-10, Y(-10, 0.05)], ring: band(-34, 30, -0.01, 0.11, 2) },
      "warstwa-rogowa": { at: [14, Y(14, 0.87)], ring: band(-34, 30, 0.72, 1.02, 2) },
      naczynie: { at: [-37.75, yb(-37.75) + 9], ring: circ(-37.75, yb(-37.75) + 9.5, 10) },
    },
  };
}

/* ───────────────────────── 5. mięsień szkieletowy ───────────────────────── */

function bands(G: number, salt: number, w0: number, wMin: number, wMax: number, gMin: number, gMax: number) {
  const out: { j: number; a: number; b: number }[] = [{ j: 0, a: -w0 / 2, b: w0 / 2 }];
  let top = -w0 / 2;
  for (let j = -1; top > -G - 80; j--) {
    const g = hr(j, 1, salt, gMin, gMax);
    const w = hr(j, 0, salt, wMin, wMax);
    out.push({ j, a: top - g - w, b: top - g });
    top = top - g - w;
  }
  let bot = w0 / 2;
  for (let j = 1; bot < G + 80; j++) {
    const g = hr(j, 1, salt, gMin, gMax);
    const w = hr(j, 0, salt, wMin, wMax);
    out.push({ j, a: bot + g, b: bot + g + w });
    bot = bot + g + w;
  }
  return out.sort((p, q) => p.j - q.j);
}

function genSzkieletowy(o: Obj): Drawing {
  const G = reach(o);
  const th = -0.1;
  const c = Math.cos(th);
  const s = Math.sin(th);
  const X = (u: number, v: number): Pt => [u * c - v * s, u * s + v * c];
  const st = o === 40 ? 5 : o === 10 ? 12 : 30;
  const fibers: string[] = [];
  const nuc: string[] = [];
  const gapNuc: string[] = [];
  const fs = bands(G, 51, 56, 46, 68, 3, 4.5);
  const edgeTop = (u: number, j: number, a: number) => a + 1.1 * Math.sin(u / 37 + j * 1.7);
  const edgeBot = (u: number, j: number, b: number) => b + 1.1 * Math.sin(u / 43 + j * 2.3);
  const fiberPoly = (j: number, a: number, b: number, u0: number, u1: number) => {
    const top: Pt[] = [];
    const bot: Pt[] = [];
    for (let u = u0; u <= u1 + 0.01; u += st) {
      top.push(X(u, edgeTop(u, j, a)));
      bot.push(X(u, edgeBot(u, j, b)));
    }
    return poly([...top, ...bot.reverse()]);
  };
  for (const { j, a, b } of fs) {
    const vm = (a + b) / 2;
    if (Math.abs(vm) - (b - a) / 2 > G + 10) continue;
    const U = Math.sqrt(Math.max(0, (G + 30) ** 2 - vm * vm)) + 10;
    fibers.push(fiberPoly(j, a, b, -U, U));
    for (const side of [0, 1]) {
      let u = -U + hh(j, side, 52) * 30;
      let k = 0;
      while (u < U) {
        const skip = j === 0 && side === 0 && u > 2 && u < 26;
        if (!skip) {
          const v = side === 0 ? edgeTop(u, j, a) + 2.3 : edgeBot(u, j, b) - 2.3;
          const p = X(u, v);
          if (o === 4) nuc.push(seg(X(u - 5, v), X(u + 5, v)));
          else nuc.push(ell(p[0], p[1], 5.2, 1.35, th));
        }
        u += hr(j * 3 + side, k++, 53, 16, 42);
      }
    }
    // jądra w szczelinach między włóknami (tkanka łączna, naczynia włosowate)
    if (o !== 4) {
      let u = -U + hh(j, 7, 54) * 80;
      let k = 0;
      while (u < U) {
        const p = X(u, b + 1.8);
        gapNuc.push(ell(p[0], p[1], 3.8, 0.9, th));
        u += hr(j, k++, 55, 70, 160);
      }
    }
  }
  const np = X(14, -28 + 2.3 + 1.1 * Math.sin(14 / 37));
  nuc.push(ell(np[0], np[1], 5.2, 1.35, th));
  const fiber0 = fs.find((f) => f.j === 0)!;
  return {
    theta: th,
    layers: [
      { d: fibers.join(""), fill: "muscle", stroke: "edge", sw: o === 40 ? 0.9 : o === 10 ? 0.6 : 0.4, op: 0.95 },
      ...(o === 40 ? [{ d: fibers.join(""), fill: "pat-prazki" as const }] : []),
      { d: gapNuc.join(""), fill: "nuc", op: 0.8 },
      { d: nuc.join(""), ...(o === 4 ? { stroke: "nuc" as const, sw: 1.1 } : { fill: "nuc" as const }) },
    ],
    feats: {
      wlokno: { at: X(-44, 6), ring: fiberPoly(0, fiber0.a, fiber0.b, -62, 62) },
      "jadra-brzezne": { at: np, ring: ell(np[0], np[1], 8.2, 3.6, th) },
      prazki: { at: X(-23, 0), ring: poly([X(-34, -15), X(-12, -15), X(-12, 15), X(-34, 15)]) },
    },
  };
}

/* ───────────────────────── 6. mięsień gładki ───────────────────────── */

function genGladki(o: Obj): Drawing {
  const G = reach(o);
  const th = 0.12;
  const c = Math.cos(th);
  const s = Math.sin(th);
  const X = (u: number, v: number): Pt => [u * c - v * s, u * s + v * c];
  const dv = 3.6;
  const L = 112;
  const W = 6.8;
  const BAND = 430;
  const cells: string[] = [];
  const cells2: string[] = [];
  const nuc: string[] = [];
  const spindle = (uc: number, vc: number, Lc: number, wc: number) => {
    const top: Pt[] = [];
    const bot: Pt[] = [];
    for (let k = 0; k <= 12; k++) {
      const t = k / 12;
      const hw = (wc / 2) * Math.pow(Math.max(0, Math.sin(Math.PI * t)), 1.25);
      const u = uc + (t - 0.5) * Lc;
      top.push(X(u, vc - hw));
      bot.push(X(u, vc + hw));
    }
    return poly([...top, ...bot.reverse().slice(1, -1)]);
  };
  const M = Math.ceil(Math.min(BAND, G + 10) / dv);
  for (let m = -M; m <= M; m++) {
    const vc = m * dv + (m === 0 ? 0 : (hh(m, 0, 61) - 0.5) * 0.8);
    const U = Math.sqrt(Math.max(0, (G + 20) ** 2 - vc * vc));
    const off = hh(m, 1, 61);
    const i0 = Math.floor(-U / L) - 1;
    const i1 = Math.ceil(U / L) + 1;
    for (let i = i0; i <= i1; i++) {
      if (m === 0 && i === 0) continue; // komórka w środku – rysowana na końcu
      const uc = (i + off) * L + (hh(m, i, 62) - 0.5) * 0.4 * L;
      const Lc = L * hr(m, i, 63, 0.92, 1.08);
      if (Math.abs(uc) - Lc / 2 > U) continue;
      if (o === 40) (hh(m, i, 60) < 0.5 ? cells : cells2).push(spindle(uc, vc, Lc, W * hr(m, i, 64, 0.85, 1.1)));
      if (hh(m, i, 65) < 0.78) {
        const nu = uc + (hh(m, i, 66) - 0.5) * 6;
        if (o === 4) nuc.push(seg(X(nu - 6, vc), X(nu + 6, vc)));
        else {
          const p = X(nu, vc);
          nuc.push(ell(p[0], p[1], 8.3, 1.3, th));
        }
      }
    }
  }
  const wavy = (v: number, sgn: number) => {
    const pts: Pt[] = [];
    for (let u = -G - 60; u <= G + 60; u += 20) pts.push(X(u * sgn, v + 6 * Math.sin(u / 90)));
    return pts;
  };
  const band = poly([...wavy(-BAND, 1), ...wavy(BAND, -1)]);
  const ctNuc: string[] = [];
  if (G > BAND)
    for (let gx = -G; gx < G; gx += 30)
      for (let gy = -G; gy < G; gy += 30) {
        const ix = Math.round(gx / 30);
        const iy = Math.round(gy / 30);
        const x = gx + hr(ix, iy, 67, 0, 30);
        const y = gy + hr(ix, iy, 68, 0, 30);
        const v = -x * s + y * c;
        if (Math.abs(v) < BAND + 10 || hh(ix, iy, 69) > 0.4 || Math.hypot(x, y) > G) continue;
        ctNuc.push(dot(x, y));
      }
  const special = spindle(0, 0, 118, 7.4);
  const sn = X(2, 0);
  return {
    theta: th,
    layers: [
      ...(G > BAND ? [{ d: circ(0, 0, G + 30), fill: "matrix" as const }, { d: ctNuc.join(""), stroke: "nuc" as const, sw: 1.1, op: 0.8 }] : []),
      { d: band, fill: "muscle", op: 0.92 },
      ...(o === 40
        ? [
            { d: cells.join(""), fill: "muscle" as const, stroke: "edge" as const, sw: 0.7 },
            { d: cells2.join(""), fill: "cyto" as const, stroke: "edge" as const, sw: 0.7 },
          ]
        : []),
      { d: nuc.join(""), ...(o === 4 ? { stroke: "nuc" as const, sw: 1 } : { fill: "nuc" as const }) },
      ...(o === 40 ? [{ d: special, fill: "muscle" as const, stroke: "edge" as const, sw: 0.9 }] : []),
      { d: ell(sn[0], sn[1], 8.6, 1.35, th), fill: "nuc" },
    ],
    feats: {
      "komorka-wrzecionowata": { at: X(-30, 0), ring: special, dir: [0.25, -1] },
      "jadro-srodkowe": { at: sn, ring: ell(sn[0], sn[1], 11.5, 3.4, th), dir: [0.3, 1] },
    },
  };
}

/* ───────────────────────── 7. mięsień sercowy ───────────────────────── */

function genSercowy(o: Obj): Drawing {
  const G = reach(o);
  const th = -0.07;
  const c = Math.cos(th);
  const s = Math.sin(th);
  const X = (u: number, v: number): Pt => [u * c - v * s, u * s + v * c];
  // pasma komórek (włókna) rozdzielone szczelinami; tam, gdzie szczelina się kończy, sąsiednie pasma łączą się –
  // tak w przekroju podłużnym wyglądają rozgałęzienia komórek mięśnia serca
  const bs = bands(G, 71, 18, 14, 20, 5.5, 7.5);
  const slits: string[] = [];
  const discs: string[] = [];
  const nuc: string[] = [];
  const clear: string[] = [];
  const rbc: string[] = [];
  const endo: string[] = [];
  const byJ = new Map(bs.map((b) => [b.j, b]));
  const lens = (u0: number, u1: number, vc: number, g: number) => {
    const t: Pt[] = [];
    const d: Pt[] = [];
    const n = Math.max(6, Math.round((u1 - u0) / 6));
    for (let k = 0; k <= n; k++) {
      const u = u0 + ((u1 - u0) * k) / n;
      const hw = (g / 2) * Math.pow(Math.max(0, Math.sin((Math.PI * k) / n)), 0.35);
      const v = vc + 0.7 * Math.sin(u / 31);
      t.push(X(u, v - hw));
      d.push(X(u, v + hw));
    }
    return poly([...t, ...d.reverse()]);
  };
  for (const { j, a, b } of bs) {
    const vm = (a + b) / 2;
    if (Math.abs(vm) - (b - a) / 2 > G + 10) continue;
    const U = Math.sqrt(Math.max(0, (G + 30) ** 2 - vm * vm)) + 10;
    // wstawki
    const ds: number[] = [];
    if (j === 0) {
      ds.push(-44, 48);
      let d = -44;
      for (let k = 0; d > -U; k++) ds.push((d -= hr(j, k, 72, 70, 100)));
      d = 48;
      for (let k = 0; d < U; k++) ds.push((d += hr(j, k + 50, 72, 70, 100)));
    } else {
      let d = -U + hh(j, 2, 72) * 80;
      for (let k = 0; d < U; k++) {
        ds.push(d);
        d += hr(j, k, 73, 70, 100);
      }
    }
    ds.sort((p, q) => p - q);
    if (o !== 4)
      for (const d of ds) {
        const pts: Pt[] = [];
        let k = 0;
        for (let v = a; v < b; v += 2.2, k++) {
          const du = k % 2 ? 0.9 : -0.9;
          pts.push(X(d + du, v), X(d + du, Math.min(b, v + 2.2)));
        }
        discs.push(line(pts));
      }
    // jądra: 1 (czasem 2) w środku każdej komórki
    for (let k = 0; k < ds.length - 1; k++) {
      const d0 = ds[k]!;
      const d1 = ds[k + 1]!;
      const central = j === 0 && d0 === -44;
      const um = central ? -2 : (d0 + d1) / 2 + hr(j, k, 74, -4, 4);
      const v = central ? 0.3 : vm + hr(j, k, 75, -1, 1);
      const two = !central && hh(j, k, 76) < 0.15;
      for (const du of two ? [-6.2, 6.2] : [0]) {
        const p = X(um + du, v);
        if (Math.hypot(p[0], p[1]) > G + 10) continue;
        if (o === 4) nuc.push(seg(X(um + du - 5, v), X(um + du + 5, v)));
        else {
          if (o === 40) clear.push(ell(p[0], p[1], 9.5, 2.1, th));
          nuc.push(ell(p[0], p[1], 5.4, 2.4, th));
        }
      }
    }
    // szczeliny do następnego pasma (z przerwami = połączeniami komórek)
    const nb = byJ.get(j + 1);
    if (!nb) continue;
    const g = nb.a - b;
    const vc = (b + nb.a) / 2;
    const spans: [number, number][] = [];
    if (j === 0) {
      spans.push([-U - 40, 4], [26, 26 + hr(j, 9, 77, 120, 200)]);
      let u = spans[1]![1];
      for (let k = 0; u < U; k++) {
        const u0 = u + hr(j, k, 78, 18, 30);
        const u1 = u0 + hr(j, k, 79, 80, 220);
        spans.push([u0, u1]);
        u = u1;
      }
    } else {
      let u = -U - hh(j, 3, 77) * 200;
      for (let k = 0; u < U; k++) {
        const u0 = u + hr(j, k, 78, 18, 30);
        const u1 = u0 + hr(j, k, 79, 80, 220);
        spans.push([u0, u1]);
        u = u1;
      }
    }
    for (const [u0, u1] of spans) {
      if (u1 < -U || u0 > U) continue;
      slits.push(lens(u0, u1, vc, g));
      if (o !== 4) {
        let u = u0 + hr(j, Math.round(u0), 80, 15, 40);
        for (let k = 0; u < u1 - 8; k++) {
          const p = X(u, vc);
          if (hh(j, Math.round(u), 81) < 0.5) rbc.push(circ(p[0], p[1], Math.min(2.6, g / 2)));
          else endo.push(ell(p[0], p[1], 3.6, 0.8, th));
          u += hr(j, k + Math.round(u0), 82, 40, 90);
        }
      }
    }
  }
  const b0 = byJ.get(0)!;
  const b1 = byJ.get(1)!;
  const rect = (u0: number, u1: number, v0: number, v1: number) => poly([X(u0, v0), X(u1, v0), X(u1, v1), X(u0, v1)]);
  const jn = X(-2, 0.3);
  return {
    theta: th,
    layers: [
      { d: circ(0, 0, G + 30), fill: "muscle" },
      ...(o === 40 ? [{ d: circ(0, 0, G + 30), fill: "pat-prazki-serce" as const }] : []),
      { d: slits.join(""), fill: "paper", stroke: "edge", sw: o === 40 ? 0.8 : 0.45, op: 0.95 },
      { d: rbc.join(""), fill: "rbc" },
      { d: endo.join(""), fill: "nuc", op: 0.8 },
      { d: discs.join(""), stroke: "band", sw: o === 40 ? 2.4 : 1.1, op: o === 40 ? 1 : 0.75 },
      { d: clear.join(""), fill: "paper", op: 0.55 },
      { d: nuc.join(""), ...(o === 4 ? { stroke: "nuc" as const, sw: 1.1 } : { fill: "nuc" as const, op: 0.88 }) },
    ],
    feats: {
      "komorka-serca": {
        at: X(-22, 2),
        dir: [-0.35, -1],
        // komórka w środku pola i jej odgałęzienie do sąsiedniego pasma (bez szczeliny między u = 4 i 26)
        ring: poly(
          (
            [
              [-44, b0.a],
              [48, b0.a],
              [48, b0.b],
              [26, b0.b],
              [26, b1.a],
              [62, b1.a],
              [62, b1.b],
              [4, b1.b],
              [4, b0.b],
              [-44, b0.b],
            ] as Pt[]
          ).map(([u, v]) => X(u, v)),
        ),
      },
      wstawka: { at: X(48, 0), ring: rect(44.5, 51.5, -11.5, 11.5) },
      "jadra-serca": { at: jn, ring: ell(jn[0], jn[1], 8.8, 4.2, th) },
      prazki: { at: X(-27, 0), ring: rect(-38, -16, -8.5, 8.5) },
    },
  };
}

/* ───────────────────────── 8. tkanka kostna – przekrój poprzeczny kości zbitej ───────────────────────── */

function genKosc(o: Obj): Drawing {
  const G = reach(o);
  const S = 205;
  const ost: { c: Pt; R: number; rc: number; q: number; r: number }[] = [];
  const M = Math.ceil(G / (S * 0.85)) + 3;
  for (let r = -M; r <= M; r++)
    for (let q = -M - Math.ceil(r / 2) - 1; q <= M - Math.floor(r / 2) + 1; q++) {
      const zero = q === 0 && r === 0;
      const j = zero ? 0 : 0.12 * S;
      const c: Pt = [S * (q + r / 2) + (hh(q, r, 81) - 0.5) * 2 * j, ((S * Math.sqrt(3)) / 2) * r + (hh(q, r, 82) - 0.5) * 2 * j];
      if (Math.hypot(c[0], c[1]) > G + S) continue;
      ost.push({ c, R: zero ? 68 : hr(q, r, 83, 80, 108), rc: zero ? 13 : hr(q, r, 84, 11, 19), q, r });
    }
  // osteony nie nachodzą na siebie: promień ograniczony odległością do sąsiadów (środkowy ma stały promień)
  for (const t of ost) {
    if (t.q === 0 && t.r === 0) continue;
    for (const u of ost) {
      if (u === t) continue;
      const d = Math.hypot(t.c[0] - u.c[0], t.c[1] - u.c[1]);
      const other = u.q === 0 && u.r === 0 ? u.R : Math.min(u.R, d / 2);
      t.R = Math.min(t.R, d - other - 3);
    }
  }
  const cement: string[] = [];
  const lam: string[] = [];
  const lac: string[] = [];
  const can: string[] = [];
  const canal: string[] = [];
  const rbc: string[] = [];
  const endo: string[] = [];
  let special: Pt = [0, 0];
  const lacuna = (p: Pt, a: number, seed: number) => {
    if (o === 4) {
      lac.push(dot(p[0], p[1]));
      return;
    }
    lac.push(ell(p[0], p[1], 4.8, 1.8, a));
    if (o === 40)
      for (let t = 0; t < 7; t++) {
        const dir = a + Math.PI / 2 + (t % 2 ? 0 : Math.PI) + (hh(seed, t, 85) - 0.5) * 1.1;
        const st: Pt = [p[0] + Math.cos(dir) * 1.6, p[1] + Math.sin(dir) * 1.6];
        const len = 4.5 + 4.5 * hh(seed, t, 86);
        can.push(seg(st, [st[0] + Math.cos(dir) * len, st[1] + Math.sin(dir) * len]));
      }
  };
  for (const { c, R, rc, q, r } of ost) {
    if (Math.hypot(c[0], c[1]) - R > G) continue;
    cement.push(circ(c[0], c[1], R));
    if (o !== 4) for (let rr = rc + 4.5; rr < R - 1.5; rr += 5.6) lam.push(circ(c[0], c[1], rr + hr(q * 31 + r, Math.round(rr), 87, -0.5, 0.5)));
    const zero = q === 0 && r === 0;
    for (let n = 0; ; n++) {
      const rl = rc + 7.5 + 11 * n;
      if (rl > R - 4) break;
      const cnt = Math.round((2 * Math.PI * rl) / 20);
      const off = zero && n === 1 ? -0.5 : hh(q, r, 88 + n) * 2 * Math.PI;
      for (let m = 0; m < cnt; m++) {
        const phi = off + (m * 2 * Math.PI) / cnt + (m ? (hh(q * 7 + n, r * 5 + m, 89) - 0.5) * 0.14 : 0);
        const p: Pt = [c[0] + rl * Math.cos(phi), c[1] + rl * Math.sin(phi)];
        if (Math.hypot(p[0], p[1]) > G + 10) continue;
        if (zero && n === 1 && m === 0) special = p;
        lacuna(p, phi + Math.PI / 2, q * 997 + r * 131 + n * 17 + m);
      }
    }
    canal.push(circ(c[0], c[1], rc));
    if (o !== 4) {
      rbc.push(circ(c[0] + rc * 0.3, c[1] - rc * 0.2, 3.2));
      endo.push(ell(c[0] - rc * 0.55, c[1] + rc * 0.3, 2.6, 0.9, 1.2));
    }
  }
  // blaszki międzysystemowe – jamki między osteonami
  for (let gx = -G; gx < G; gx += 26)
    for (let gy = -G; gy < G; gy += 26) {
      const ix = Math.round(gx / 26);
      const iy = Math.round(gy / 26);
      const p: Pt = [gx + hr(ix, iy, 90, 0, 26), gy + hr(ix, iy, 91, 0, 26)];
      if (Math.hypot(p[0], p[1]) > G + 10) continue;
      if (ost.some((t) => Math.hypot(p[0] - t.c[0], p[1] - t.c[1]) < t.R + 4)) continue;
      lacuna(p, hh(ix, iy, 92) * Math.PI, ix * 7919 + iy);
    }
  return {
    theta: 0,
    layers: [
      { d: circ(0, 0, G + 30), fill: "matrix" },
      { d: lam.join(""), stroke: "matrixDark", sw: o === 40 ? 0.9 : 0.5, op: o === 40 ? 0.9 : 0.6 },
      { d: cement.join(""), stroke: "dark", sw: o === 40 ? 1.5 : o === 10 ? 1 : 0.7, op: 0.5 },
      { d: can.join(""), stroke: "dark", sw: 0.6, op: 0.75 },
      { d: lac.join(""), ...(o === 4 ? { stroke: "dark" as const, sw: 1.4, op: 0.85 } : { fill: "dark" as const }) },
      { d: canal.join(""), fill: "paper", stroke: "dark", sw: o === 40 ? 1.6 : o === 10 ? 1 : 0.7 },
      { d: rbc.join(""), fill: "rbc" },
      { d: endo.join(""), fill: "nuc" },
    ],
    feats: {
      osteon: { at: [-44, -36], ring: circ(0, 0, 68) },
      "kanal-osteonu": { at: [0, 0], ring: circ(0, 0, 16) },
      blaszki: { at: [36.9, 23], ring: circ(0, 0, 36) + circ(0, 0, 47) },
      "komorka-kostna": { at: special, ring: ell(special[0], special[1], 8, 4.6, -0.5 + Math.PI / 2) },
    },
  };
}

/* ───────────────────────── 9. tkanka chrzęstna (szklista) ───────────────────────── */

function genChrzastka(o: Obj): Drawing {
  const G = reach(o);
  const EDGE = 520;
  const EMPTY: Pt = [-30, 22];
  const ch: Chondro = { terr: [], lac: [], cell: [], nuc: [] };
  chondroGroups(
    o,
    G,
    (x, y) => y < EDGE - 12 && Math.hypot(x, y) > 26 && Math.hypot(x - EMPTY[0], y - EMPTY[1]) > 24,
    (y) => y > EDGE - 70,
    61,
    ch,
  );
  addChondro(o, [0, 0], 0.35, [[-5.4, 0], [5.4, 0]], false, ch);
  const peri: string[] = [];
  const fib: string[] = [];
  if (G > EDGE) {
    for (let x = -G; x < G; x += 13)
      for (let y = EDGE + 6; y < EDGE + 52; y += 9) if (hh(Math.round(x), Math.round(y), 62) < 0.55) peri.push(dot(x + hr(Math.round(x), 1, 63, 0, 8), y));
    for (let y = EDGE + 60; y < G + 20; y += 26)
      for (let x = -G; x < G; x += 26) if (hh(Math.round(x), Math.round(y), 64) < 0.3) peri.push(dot(x + hr(Math.round(x), Math.round(y), 65, 0, 26), y));
    for (let k = 0; k < 40; k++) {
      const y = EDGE + 6 + hr(k, 0, 66, 0, 46);
      const x = hr(k, 1, 66, -G, G);
      fib.push(line([[x, y], [x + 40, y + 2], [x + 80, y - 1]]));
    }
  }
  const cc: Pt = [5.4 * Math.cos(0.35), 5.4 * Math.sin(0.35)];
  return {
    theta: 0,
    layers: [
      { d: circ(0, 0, G + 30), fill: "matrix" },
      { d: poly([[-G - 30, -G - 30], [G + 30, -G - 30], [G + 30, EDGE], [-G - 30, EDGE]]), fill: "cart" },
      ...(G > EDGE ? [{ d: fib.join(""), stroke: "fiber" as const, sw: 0.6 }, { d: peri.join(""), stroke: "nuc" as const, sw: 1.2 }] : []),
      ...chondroLayers(o, ch),
    ],
    feats: {
      "jamka-chrzestna": { at: [0, 0], ring: ell(0, 0, 13.5, 8, 0.35) },
      "komorka-chrzestna": { at: cc, ring: ell(cc[0], cc[1], 6.2, 5.2, 0.35) },
      "substancja-miedzykomorkowa": { at: EMPTY, ring: circ(EMPTY[0], EMPTY[1], 12) },
    },
  };
}

/* ───────────────────────── 10. tkanka tłuszczowa ───────────────────────── */

function genTluszczowa(o: Obj): Drawing {
  const G = reach(o);
  const cells = hexCells(90, 0.24, G + 90, 91, [0, 0], (q, r) => (q === 0 && r === 0 ? 0 : 1));
  const memb: string[] = [];
  const lens: string[] = [];
  const nuc: string[] = [];
  const rbc: string[] = [];
  const endo: string[] = [];
  const seen = new Set<string>();
  let nucAt: Pt = [0, 0];
  const NUC_PHI = 2.35;
  for (const cell of cells) {
    const inner = shrink(cell.poly, cell.c, 0.986);
    memb.push(blob(inner));
    const zero = cell.q === 0 && cell.r === 0;
    if (zero || hh(cell.q, cell.r, 92) < 0.42) {
      const phi = zero ? NUC_PHI : hh(cell.q, cell.r, 93) * 2 * Math.PI;
      const dir: Pt = [Math.cos(phi), Math.sin(phi)];
      const d = rayDist(cell.c, dir, inner) * 0.96 - 2.4;
      const p: Pt = [cell.c[0] + dir[0] * d, cell.c[1] + dir[1] * d];
      if (o === 4) nuc.push(dot(p[0], p[1]));
      else {
        lens.push(ell(p[0], p[1], 9, 3.2, phi + Math.PI / 2));
        nuc.push(ell(p[0] - dir[0] * 0.3, p[1] - dir[1] * 0.3, 6.3, 1.9, phi + Math.PI / 2));
      }
      if (zero) nucAt = p;
    }
    if (o !== 4)
      for (const k of [0, 1]) {
        const v = cell.poly[k]!;
        const key = `${Math.round(v[0])},${Math.round(v[1])}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (hh(Math.round(v[0]), Math.round(v[1]), 94) < 0.14 && Math.hypot(v[0] - nucAt[0], v[1] - nucAt[1]) > 14) {
          rbc.push(circ(v[0], v[1], 3.1));
          endo.push(circ(v[0], v[1], 4.6));
        }
      }
  }
  const c00 = cells.find((c) => c.q === 0 && c.r === 0)!;
  return {
    theta: 0,
    layers: [
      { d: endo.join(""), stroke: "edge", sw: o === 40 ? 1 : 0.6 },
      { d: rbc.join(""), fill: "rbc" },
      { d: memb.join(""), stroke: "edge", sw: o === 40 ? 2.2 : o === 10 ? 1.1 : 0.6 },
      { d: lens.join(""), fill: "cyto", op: 0.9 },
      { d: nuc.join(""), ...(o === 4 ? { stroke: "nuc" as const, sw: 1.3 } : { fill: "nuc" as const }) },
    ],
    feats: {
      "komorka-tluszczowa": { at: [26, -24], ring: blob(shrink(c00.poly, c00.c, 0.986)) },
      "kropla-tluszczu": { at: [-4, -10], ring: blob(shrink(c00.poly, c00.c, 0.7)) },
      "jadro-z-boku": { at: nucAt, ring: ell(nucAt[0], nucAt[1], 9.8, 4.6, NUC_PHI + Math.PI / 2) },
    },
  };
}

/* ───────────────────────── 11. krew – rozmaz ───────────────────────── */

/** kafel rozmazu (µm), powtarzany wzorem SVG – erytrocyty i płytki krwi */
export const TILE = 200;
export interface KrewKafel {
  rbc: { x: number; y: number; r: number }[];
  plt: { x: number; y: number; r: number; a: number }[];
}
let KAFEL: KrewKafel | null = null;
const wrap = (d: number) => d - TILE * Math.round(d / TILE);
export function krewKafel(): KrewKafel {
  if (KAFEL) return KAFEL;
  const rnd = rng(97);
  const B = 10;
  const NB = TILE / B;
  const grid: number[][] = Array.from({ length: NB * NB }, () => []);
  const rbc: KrewKafel["rbc"] = [];
  for (let at = 0; at < 60000 && rbc.length < 400; at++) {
    const x = rnd() * TILE;
    const y = rnd() * TILE;
    const r = 3.5 + 0.45 * rnd();
    const gx = Math.floor(x / B);
    const gy = Math.floor(y / B);
    let ok = true;
    for (let dx = -1; dx <= 1 && ok; dx++)
      for (let dy = -1; dy <= 1 && ok; dy++) {
        const cell = grid[((gx + dx + NB) % NB) + ((gy + dy + NB) % NB) * NB]!;
        for (const k of cell) {
          const o = rbc[k]!;
          if (Math.hypot(wrap(x - o.x), wrap(y - o.y)) < r + o.r + 0.3) {
            ok = false;
            break;
          }
        }
      }
    if (!ok) continue;
    grid[gx + gy * NB]!.push(rbc.length);
    rbc.push({ x, y, r });
  }
  const plt: KrewKafel["plt"] = [];
  for (let at = 0; at < 20000 && plt.length < 26; at++) {
    const x = rnd() * TILE;
    const y = rnd() * TILE;
    if (rbc.some((o) => Math.hypot(wrap(x - o.x), wrap(y - o.y)) < o.r + 2.4)) continue;
    if (plt.some((o) => Math.hypot(wrap(x - o.x), wrap(y - o.y)) < 4)) continue;
    plt.push({ x, y, r: 0.9 + 0.6 * rnd(), a: rnd() * Math.PI });
  }
  KAFEL = { rbc, plt };
  return KAFEL;
}
/** płytka krwi – drobny, nieregularny strzęp */
export function platelet(x: number, y: number, r: number, a: number) {
  const pts: Pt[] = [];
  for (let k = 0; k < 6; k++) {
    const t = a + (k / 6) * 2 * Math.PI;
    const rr = r * (0.75 + 0.45 * ((k * 37 + Math.round(a * 10)) % 5) / 4);
    pts.push([x + Math.cos(t) * rr, y + Math.sin(t) * rr]);
  }
  return blob(pts);
}

function genKrew(o: Obj): Drawing {
  const G = reach(o);
  const kafel = krewKafel();
  type W = { t: "n" | "l" | "m"; x: number; y: number; r: number; a: number };
  const wbc: W[] = [
    { t: "n", x: -30, y: 20, r: 6.1, a: 0.5 },
    { t: "l", x: 33, y: -27, r: 4.7, a: 0 },
  ];
  for (let i = -6; i <= 6; i++)
    for (let j = -6; j <= 6; j++) {
      if (hh(i, j, 101) > 0.42) continue;
      const x = i * 150 + hr(i, j, 102, -55, 55);
      const y = j * 150 + hr(i, j, 103, -55, 55);
      if (Math.hypot(x, y) < 110 || Math.hypot(x, y) > G + 10) continue;
      const h = hh(i, j, 104);
      wbc.push({ t: h < 0.6 ? "n" : h < 0.88 ? "l" : "m", x, y, r: h < 0.6 ? hr(i, j, 105, 5.6, 6.4) : h < 0.88 ? hr(i, j, 105, 4.2, 4.9) : 7.2, a: hh(i, j, 106) * 6.28 });
    }
  const halo: string[] = [];
  const cytoN: string[] = [];
  const cytoL: string[] = [];
  const nuc: string[] = [];
  const strands: string[] = [];
  for (const w of wbc) {
    halo.push(circ(w.x, w.y, w.r + 1.6));
    if (o === 4) {
      nuc.push(circ(w.x, w.y, w.r * 0.75));
      continue;
    }
    if (w.t === "n") {
      cytoN.push(circ(w.x, w.y, w.r));
      const lobes = hh(Math.round(w.x), Math.round(w.y), 107) < 0.5 ? 3 : 4;
      let prev: Pt | null = null;
      for (let k = 0; k < lobes; k++) {
        const t = w.a + k * 1.35;
        const p: Pt = [w.x + Math.cos(t) * 2.7, w.y + Math.sin(t) * 2.7];
        nuc.push(circ(p[0], p[1], k === 1 ? 2.1 : 1.85));
        if (prev) strands.push(seg(prev, p));
        prev = p;
      }
    } else if (w.t === "l") {
      cytoL.push(circ(w.x, w.y, w.r));
      nuc.push(circ(w.x + 0.4, w.y - 0.3, w.r * 0.8));
    } else {
      cytoL.push(circ(w.x, w.y, w.r));
      nuc.push(ell(w.x - 0.8, w.y, 4.6, 3.4, w.a));
      cytoL.push(circ(w.x + Math.cos(w.a) * 0.2 + 3.4, w.y + 0.2, 1.8));
    }
  }
  // płytki krwi w środku pola (cecha „plytki”)
  const PLT: Pt = [7.6, 44.2];
  halo.push(circ(PLT[0], PLT[1], 4.4));
  const plt = [platelet(6, 42.6, 1.25, 0.3), platelet(9.6, 43.6, 1.05, 1.1), platelet(7.4, 46.6, 1.3, 2.0)];
  // erytrocyt do wskazania – najbliższy punktowi (6, -8), z dala od leukocytów
  const world = kafel.rbc.map((q) => ({ x: q.x - TILE / 2, y: q.y - TILE / 2, r: q.r }));
  const free = (x: number, y: number, m: number) => wbc.every((w) => Math.hypot(x - w.x, y - w.y) > w.r + m) && Math.hypot(x - PLT[0], y - PLT[1]) > 4.4 + m;
  const ery = world.filter((q) => free(q.x, q.y, q.r + 2)).sort((p, q) => Math.hypot(p.x - 6, p.y + 8) - Math.hypot(q.x - 6, q.y + 8))[0]!;
  // osocze – najszersza szczelina między krwinkami w pobliżu (-22, -46)
  let best: Pt = [-22, -46];
  let bestD = -1;
  for (let x = -32; x <= -12; x += 0.5)
    for (let y = -56; y <= -36; y += 0.5) {
      let dm = Infinity;
      for (const q of kafel.rbc) dm = Math.min(dm, Math.hypot(wrap(x + TILE / 2 - q.x), wrap(y + TILE / 2 - q.y)) - q.r);
      if (dm > bestD && free(x, y, 3)) {
        bestD = dm;
        best = [x, y];
      }
    }
  return {
    theta: 0,
    layers: [
      { d: poly([[-G - 20, -G - 20], [G + 20, -G - 20], [G + 20, G + 20], [-G - 20, G + 20]]), fill: "pat-krew" },
      { d: halo.join(""), fill: "paper" },
      { d: cytoN.join(""), fill: "wbc" },
      { d: cytoL.join(""), fill: "lymph" },
      { d: strands.join(""), stroke: "nuc", sw: 0.7, um: true },
      { d: nuc.join(""), fill: "nuc" },
      { d: plt.join(""), fill: "plt" },
    ],
    feats: {
      erytrocyt: { at: [ery.x, ery.y], ring: circ(ery.x, ery.y, ery.r + 2) },
      leukocyt: { at: [-30, 20], ring: circ(-30, 20, 9) },
      limfocyt: { at: [33, -27], ring: circ(33, -27, 7.4) },
      plytki: { at: PLT, ring: circ(PLT[0], PLT[1], 6.6) },
      osocze: { at: best, ring: circ(best[0], best[1], Math.max(2.5, Math.min(4.5, bestD))) },
    },
  };
}

/* ───────────────────────── 12. tkanka nerwowa – rozmaz rdzenia kręgowego ───────────────────────── */

interface Neuron {
  c: Pt;
  r: number;
  dend: { a: number; L: number }[];
  axon: number;
  seed: number;
}

function neuronShape(n: Neuron, o: Obj) {
  const rnd = rng(n.seed);
  const rad = (phi: number) => {
    let k = 1;
    for (const d of n.dend) k += 0.38 * Math.exp(-((angDiff(phi, d.a) / 0.32) ** 2));
    k += 0.3 * Math.exp(-((angDiff(phi, n.axon) / 0.3) ** 2));
    return n.r * k;
  };
  const sp: Pt[] = [];
  for (let i = 0; i < 36; i++) {
    const phi = (i / 36) * 2 * Math.PI;
    const rr = rad(phi) * (0.96 + 0.08 * rnd());
    sp.push([n.c[0] + Math.cos(phi) * rr, n.c[1] + Math.sin(phi) * rr]);
  }
  const soma = blob(sp);
  const procs: string[] = [];
  const dendPolys: string[] = [];
  const branch = (p0: Pt, a0: number, L: number, w0: number, w1: number, depth: number, main: boolean) => {
    const pts: Pt[] = [p0];
    let a = a0;
    let p = p0;
    const nSeg = 9;
    const bAt = 3 + Math.floor(rnd() * 2);
    let childAt: { p: Pt; a: number; w: number } | null = null;
    for (let k = 1; k <= nSeg; k++) {
      a += (rnd() - 0.5) * 0.32;
      p = [p[0] + Math.cos(a) * (L / nSeg), p[1] + Math.sin(a) * (L / nSeg)];
      pts.push(p);
      if (k === bAt && depth < 2) childAt = { p, a, w: w0 + ((w1 - w0) * k) / nSeg };
    }
    const poly = taper(pts, w0, w1);
    procs.push(poly);
    if (main) dendPolys.push(poly);
    if (childAt) {
      const c = childAt as { p: Pt; a: number; w: number };
      const side = rnd() < 0.5 ? -1 : 1;
      branch(c.p, c.a + side * (0.4 + 0.3 * rnd()), L * 0.5, c.w * 0.8, 0.8, depth + 1, false);
    }
  };
  for (const d of n.dend) {
    const p0: Pt = [n.c[0] + Math.cos(d.a) * n.r * 1.05, n.c[1] + Math.sin(d.a) * n.r * 1.05];
    branch(p0, d.a, d.L, n.r * 0.3, 1, o === 4 ? 2 : 0, true);
  }
  // akson: wzgórek aksonu zwęża się, potem cienka, równa nić daleko poza pole widzenia
  const axPts: Pt[] = [];
  let a = n.axon;
  let p: Pt = [n.c[0] + Math.cos(a) * n.r * 0.95, n.c[1] + Math.sin(a) * n.r * 0.95];
  axPts.push(p);
  const hill: Pt = [p[0] + Math.cos(a) * 14, p[1] + Math.sin(a) * 14];
  const hillock = taper([p, hill], n.r * 0.34, 2.1);
  p = hill;
  axPts.push(p);
  for (let k = 0; k < 28; k++) {
    a += (rnd() - 0.5) * 0.08;
    p = [p[0] + Math.cos(a) * 20, p[1] + Math.sin(a) * 20];
    axPts.push(p);
  }
  const axon = taper(axPts.slice(1), 2.1, 1.6);
  const nc: Pt = [n.c[0] + n.r * 0.06, n.c[1] - n.r * 0.08];
  const nr = n.r * 0.3;
  const nissl: string[] = [];
  if (o === 40)
    for (let k = 0; k < 220 && nissl.length < 46; k++) {
      const phi = rnd() * 2 * Math.PI;
      const rr = Math.sqrt(rnd()) * rad(phi) * 0.86;
      const q: Pt = [n.c[0] + Math.cos(phi) * rr, n.c[1] + Math.sin(phi) * rr];
      if (Math.hypot(q[0] - nc[0], q[1] - nc[1]) < nr + 1.6 || Math.abs(angDiff(phi, n.axon)) < 0.4) continue;
      nissl.push(circ(q[0], q[1], 0.6 + 0.7 * rnd()));
    }
  return { soma, procs, dendPolys, hillock, axon, axPts, nc, nr, nissl, rad };
}

function genNerwowa(o: Obj): Drawing {
  const G = reach(o);
  const N0: Neuron = {
    c: [0, 0],
    r: 25,
    dend: [
      { a: -0.35, L: 150 },
      { a: -1.25, L: 170 },
      { a: -2.15, L: 140 },
      { a: -2.95, L: 120 },
      { a: 2.55, L: 160 },
      { a: 1.75, L: 130 },
    ],
    axon: 0.75,
    seed: 1201,
  };
  const neurons: Neuron[] = [N0];
  const S = 240;
  const M = Math.ceil(G / (S * 0.85)) + 2;
  for (let r = -M; r <= M; r++)
    for (let q = -M - Math.ceil(r / 2) - 1; q <= M - Math.floor(r / 2) + 1; q++) {
      const c: Pt = [S * (q + r / 2) + hr(q, r, 111, -70, 70), ((S * Math.sqrt(3)) / 2) * r + hr(q, r, 112, -70, 70)];
      if (Math.hypot(c[0], c[1]) < 170 || Math.hypot(c[0], c[1]) > G + 120 || hh(q, r, 113) > 0.65) continue;
      const nd = 4 + Math.floor(hh(q, r, 114) * 3);
      const a0 = hh(q, r, 115) * 6.28;
      const dend = Array.from({ length: nd }, (_, k) => ({ a: a0 + (k * 2 * Math.PI) / (nd + 1) + hr(q, r + k, 116, -0.25, 0.25), L: hr(q, r + k, 117, 80, 170) }));
      neurons.push({ c, r: hr(q, r, 118, 16, 26), dend, axon: a0 + (nd * 2 * Math.PI) / (nd + 1), seed: 2000 + q * 97 + r * 13 });
    }
  const body: string[] = [];
  const hill: string[] = [];
  const nucl: string[] = [];
  const nucleoli: string[] = [];
  const nissl: string[] = [];
  const shapes = neurons.map((n) => neuronShape(n, o));
  shapes.forEach((sh) => {
    body.push(sh.soma, ...sh.procs, sh.axon);
    hill.push(sh.hillock);
    if (o === 4) nucl.push(dot(sh.nc[0], sh.nc[1]));
    else {
      nucl.push(circ(sh.nc[0], sh.nc[1], sh.nr));
      nucleoli.push(circ(sh.nc[0] + 0.8, sh.nc[1] - 0.6, sh.nr * 0.28));
    }
    nissl.push(...sh.nissl);
  });
  // komórki glejowe – drobne jądra rozsiane w tle (i kilka „satelitów” przy ciele neuronu)
  const glia: string[] = [];
  const s0 = shapes[0]!;
  const GLIA: Pt = [46, -34];
  const isInSoma = (x: number, y: number) => neurons.some((n) => Math.hypot(x - n.c[0], y - n.c[1]) < n.r * 1.35);
  for (let gx = -G; gx < G; gx += 23)
    for (let gy = -G; gy < G; gy += 23) {
      const ix = Math.round(gx / 23);
      const iy = Math.round(gy / 23);
      if (hh(ix, iy, 119) > 0.6) continue;
      const x = gx + hr(ix, iy, 120, 0, 23);
      const y = gy + hr(ix, iy, 121, 0, 23);
      if (Math.hypot(x, y) > G + 10 || isInSoma(x, y) || Math.hypot(x - GLIA[0], y - GLIA[1]) < 12) continue;
      const rr = hr(ix, iy, 122, 2.2, 3.3);
      glia.push(o === 4 ? dot(x, y) : ell(x, y, rr, rr * 0.85, hh(ix, iy, 123) * Math.PI));
    }
  for (const phi of [0.25, 1.4, 3.75]) {
    const d = s0.rad(phi) + 3.2;
    glia.push(ell(Math.cos(phi) * d, Math.sin(phi) * d, 3, 2.4, phi));
  }
  glia.push(ell(GLIA[0], GLIA[1], 3.1, 2.6, 0.4));
  // tło: splot cienkich włókien
  const fibers: string[] = [];
  if (o !== 4) {
    const rnd = rng(1301 + o);
    const nF = o === 40 ? 60 : 220;
    for (let f = 0; f < nF; f++) {
      let p: Pt = [(rnd() - 0.5) * 2 * G, (rnd() - 0.5) * 2 * G];
      let a = rnd() * 6.28;
      const pts: Pt[] = [p];
      const step = o === 40 ? 11 : 26;
      for (let k = 0; k < 5; k++) {
        a += (rnd() - 0.5) * 0.5;
        p = [p[0] + Math.cos(a) * step, p[1] + Math.sin(a) * step];
        pts.push(p);
      }
      fibers.push(line(pts));
    }
  }
  const dl = s0.dendPolys[2]!;
  const da = N0.dend[2]!.a;
  const ax = s0.axPts;
  return {
    theta: 0,
    layers: [
      { d: circ(0, 0, G + 30), fill: "matrix", op: 0.5 },
      { d: fibers.join(""), stroke: "fiber", sw: o === 40 ? 0.7 : 0.45, op: 0.55 },
      { d: body.join(""), fill: "neuron" },
      { d: hill.join(""), fill: "neuron", op: 0.75 },
      { d: hill.join(""), fill: "paper", op: 0.3 },
      { d: nissl.join(""), fill: "nuc", op: 0.6 },
      { d: glia.join(""), ...(o === 4 ? { stroke: "nuc" as const, sw: 1.2 } : { fill: "nuc" as const, op: 0.92 }) },
      { d: nucl.join(""), ...(o === 4 ? { stroke: "nuc" as const, sw: 1.6 } : { fill: "nucPale" as const, stroke: "nuc" as const, sw: o === 40 ? 1.2 : 0.7 }) },
      { d: nucleoli.join(""), fill: "nuc" },
    ],
    feats: {
      "cialo-komorki": { at: [-13, 12], ring: s0.soma },
      "jadro-neuronu": { at: s0.nc, ring: circ(s0.nc[0], s0.nc[1], s0.nr + 2.5), dir: [-0.9, -0.4] },
      dendryty: { at: [Math.cos(da) * 52, Math.sin(da) * 52], ring: dl },
      akson: { at: ax[2] ?? [30, 30], ring: taper([ax[0]!, ax[1]!, ...ax.slice(2, 5)], N0.r * 0.34, 2.1) },
      glej: { at: GLIA, ring: circ(GLIA[0], GLIA[1], 6.5) },
    },
  };
}

/* ───────────────────────── wybór preparatu ───────────────────────── */

const GEN: Record<Preparat, (o: Obj) => Drawing> = {
  "nablonek-plaski": genPlaski,
  "nablonek-walcowaty": genWalcowaty,
  "nablonek-migawkowy": genMigawkowy,
  "nablonek-wielowarstwowy": genWielowarstwowy,
  "miesien-szkieletowy": genSzkieletowy,
  "miesien-gladki": genGladki,
  "miesien-sercowy": genSercowy,
  kosc: genKosc,
  chrzastka: genChrzastka,
  tluszczowa: genTluszczowa,
  krew: genKrew,
  nerwowa: genNerwowa,
};
const CACHE = new Map<string, Drawing>();
/** rysunek preparatu przy danym obiektywie (zapamiętany – zmiana barwnika czy ostrości go nie przelicza) */
export function preparat(p: Preparat, o: Obj): Drawing {
  const key = `${p}@${o}`;
  let d = CACHE.get(key);
  if (!d) {
    d = GEN[p](o);
    CACHE.set(key, d);
  }
  return d;
}
