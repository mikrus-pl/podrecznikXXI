/**
 * Rozpad promieniotwórczy i czas połowicznego rozpadu (SVG, bez three.js). zespół: flo1
 *
 * Co pokazuje: próbkę 16, 100 albo 400 jąder jednego izotopu (kwadratowa siatka) i wykres liczby jąder, które się
 * jeszcze nie rozpadły, w zależności od czasu. Czas biegnie po naciśnięciu „start” (5 czasów połowicznego rozpadu
 * w ok. 12 s), przycisk „+1 T½” przeskakuje do następnej wielokrotności T½, „nowa próbka” losuje inną próbkę.
 *
 * Model: każde jądro rozpada się w losowej chwili, niezależnie od innych i od tego, jak długo już istnieje
 * (prawdopodobieństwo rozpadu w każdej chwili jest takie samo). Chwila rozpadu i-tego jądra w jednostkach T½:
 *   τᵢ = −ln(uᵢ) / ln 2,  uᵢ – liczba losowa z przedziału (0; 1) z `seeded` (ta sama próbka przy tym samym `proba`).
 * Liczba nierozpadniętych jąder w chwili τ to po prostu liczba τᵢ > τ – nic nie jest wpisane na sztywno. Wykres
 * symulacji jest schodkowy (każdy schodek to jeden rozpad); krzywa N₀·(½)^τ to przewidywanie dla bardzo wielu jąder.
 * Przy 16 jądrach wynik po T½ bywa daleki od połowy (wynika to z losowania, nie jest dopisane), przy 400 – bliski.
 *
 * Izotopy (`izotop`) – prawdziwe czasy połowicznego rozpadu i produkty:
 *   "jod-131"     8,02 dnia,    β⁻ → ksenon-131          "technet-99m" 6,0 h,   emisja γ → technet-99
 *   "fluor-18"    110 min,      β⁺ → tlen-18             "radon-222"   3,8 dnia, α → polon-218
 *   "kobalt-60"   5,27 roku,    β⁻ → nikiel-60           "cez-137"     30,1 roku, β⁻ → bar-137
 *   "wegiel-14"   5730 lat,     β⁻ → azot-14             "uran-238"    4,47 mld lat, α → tor-234
 * Oś czasu podpisana w jednostkach izotopu (np. 0, 8, 16, 24, 32, 40 dni dla jodu-131).
 *
 * Umowności: jądra są narysowane jako kropki w siatce (prawdziwa próbka ma ich miliardy miliardów i nie stoją
 * w rzędach); przy rozpadzie z kropki wylatuje mała cząstka (α – różowa, β⁻ – niebieska, β⁺ – różowa, γ – żółta
 * kreska) – tylko jako znak „tu nastąpił rozpad”, bez skali. Produkt rozpadu jest przygaszony (też jest jądrem,
 * ale już innym). Przy 16 jądrach w kropkach stoją symbole pierwiastków (dla ⁹⁹ᵐTc → ⁹⁹Tc ten sam symbol:
 * zmienia się tylko energia jądra).
 *
 * Elementy (id → YAML `parts`): "jadra" (nierozpadnięte), "rozpadniete" (produkty), "wykres" (osie i schodkowa
 * linia symulacji), "krzywa" (przerywana krzywa N₀·(½)^τ), "polowa" (linie pomocnicze poziomów ½, ¼, ⅛ przy
 * 1, 2, 3 T½), "licznik" („zostało: … z …” i „z krzywej: …”), "zegar" („minęło: … = … T½” z tarczą zegara,
 * której wskazówka robi jeden obrót na każdy T½).
 *
 * Klucze stanu (`params` / `controls` / `state`):
 *   izotop  – jak wyżej, domyślnie "jod-131"
 *   liczba  – 16 | 100 | 400 (siatka 4×4, 10×10, 20×20), domyślnie 400; inne liczby – najbliższa z tych trzech
 *   proba   – numer próbki (ziarno losowania), domyślnie 1; przycisk „nowa próbka” zmienia go lokalnie
 *             (wraca do wartości kroku przy zmianie kroku)
 *   czas    – (opcjonalnie) chwila w jednostkach T½, 0–5: nieruchoma klatka; przycisk puszcza czas dalej od niej
 *   start   – (opcjonalnie) true: czas rusza sam po wejściu w krok (gdy scena jest na ekranie), domyślnie false
 *   krzywa  – rysuj krzywą N₀·(½)^τ i licznik „z krzywej”, domyślnie true
 *   polowy  – rysuj linie pomocnicze ½, ¼, ⅛, domyślnie true
 * Przy ograniczeniu ruchu (`scene.motion === 0`) „start” od razu pokazuje stan po 5 T½, a „+1 T½” przeskakuje bez animacji.
 */
import { useEffect, useMemo, useRef, useState, type ReactElement } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, useElementSize, viewWidth } from "./svg-wspolne";
import { Guzik, J, STYL_GUZIKA, useNaEkranie, useStanKroku } from "./rozpad-jadra-wspolne";

const H = 470;
/** koniec osi czasu (w T½) */
const T_KONIEC = 5;
/** ile sekund trwa jeden T½ przy biegu „start” */
const SEK_NA_T = 2.4;
/** ile sekund trwa przeskok „+1 T½” */
const SEK_SKOKU = 0.7;
/** jak długo (w T½) widać cząstkę wylatującą z rozpadniętego jądra */
const SYGNAL = 0.14;
const ZLOTY_KAT = 2.399963;

/* ───────────────────────── izotopy ───────────────────────── */

type Jedn = "dni" | "h" | "min" | "lata" | "mld";
type Syg = "alfa" | "beta-" | "beta+" | "gamma";

interface Izotop {
  zapis: string;
  nazwa: string;
  /** czas połowicznego rozpadu w jednostkach `jedn` */
  T: number;
  /** ten sam czas zapisany tak, jak w tablicach */
  Ttxt: string;
  jedn: Jedn;
  /** ile miejsc po przecinku przy podpisach osi czasu i w liczniku „minęło” */
  d: number;
  rozpad: string;
  produkt: string;
  sym: string;
  psym: string;
  syg: Syg;
}

const IZOTOPY: Record<string, Izotop> = {
  "jod-131": { zapis: "¹³¹I", nazwa: "jod-131", T: 8.02, Ttxt: "8,02", jedn: "dni", d: 0, rozpad: "rozpad β⁻", produkt: "ksenon-131 (¹³¹Xe)", sym: "I", psym: "Xe", syg: "beta-" },
  "technet-99m": { zapis: "⁹⁹ᵐTc", nazwa: "technet-99m", T: 6.0, Ttxt: "6,0", jedn: "h", d: 0, rozpad: "emisja γ", produkt: "technet-99 (⁹⁹Tc)", sym: "Tc", psym: "Tc", syg: "gamma" },
  "fluor-18": { zapis: "¹⁸F", nazwa: "fluor-18", T: 110, Ttxt: "110", jedn: "min", d: 0, rozpad: "rozpad β⁺", produkt: "tlen-18 (¹⁸O)", sym: "F", psym: "O", syg: "beta+" },
  "radon-222": { zapis: "²²²Rn", nazwa: "radon-222", T: 3.8, Ttxt: "3,8", jedn: "dni", d: 1, rozpad: "rozpad α", produkt: "polon-218 (²¹⁸Po)", sym: "Rn", psym: "Po", syg: "alfa" },
  "kobalt-60": { zapis: "⁶⁰Co", nazwa: "kobalt-60", T: 5.27, Ttxt: "5,27", jedn: "lata", d: 2, rozpad: "rozpad β⁻", produkt: "nikiel-60 (⁶⁰Ni)", sym: "Co", psym: "Ni", syg: "beta-" },
  "cez-137": { zapis: "¹³⁷Cs", nazwa: "cez-137", T: 30.1, Ttxt: "30,1", jedn: "lata", d: 1, rozpad: "rozpad β⁻", produkt: "bar-137 (¹³⁷Ba)", sym: "Cs", psym: "Ba", syg: "beta-" },
  "wegiel-14": { zapis: "¹⁴C", nazwa: "węgiel-14", T: 5730, Ttxt: "5730", jedn: "lata", d: 0, rozpad: "rozpad β⁻", produkt: "azot-14 (¹⁴N)", sym: "C", psym: "N", syg: "beta-" },
  "uran-238": { zapis: "²³⁸U", nazwa: "uran-238", T: 4.47, Ttxt: "4,47", jedn: "mld", d: 2, rozpad: "rozpad α", produkt: "tor-234 (²³⁴Th)", sym: "U", psym: "Th", syg: "alfa" },
};

const NAZWA_OSI: Record<Jedn, string> = { dni: "czas (dni)", h: "czas (h)", min: "czas (min)", lata: "czas (lata)", mld: "czas (mld lat)" };

const KOLOR_SYG: Record<Syg, string> = { alfa: J.proton, "beta-": J.elektron, "beta+": F.plus, gamma: J.gamma };

/** Liczba po polsku: przecinek dziesiętny, odstęp tysięcy, najwyżej `d` miejsc po przecinku, bez zbędnych zer. */
function pl(v: number, d: number): string {
  return v.toLocaleString("pl-PL", { minimumFractionDigits: 0, maximumFractionDigits: d });
}

/** Czas z jednostką, z polską odmianą (8 dni, 3,8 dnia, 1 dzień, 5,27 roku, 22 lata, 5730 lat). */
function zJednostka(v: number, d: number, j: Jedn): string {
  const s = pl(v, d);
  if (j === "h") return `${s} h`;
  if (j === "min") return `${s} min`;
  if (j === "mld") return `${s} mld lat`;
  const ulamek = s.includes(",");
  const n = Math.round(v * 10 ** d) / 10 ** d;
  if (j === "dni") return `${s} ${ulamek ? "dnia" : n === 1 ? "dzień" : "dni"}`;
  if (ulamek) return `${s} roku`;
  if (n === 1) return `${s} rok`;
  const k10 = n % 10;
  const k100 = n % 100;
  return `${s} ${k10 >= 2 && k10 <= 4 && (k100 < 12 || k100 > 14) ? "lata" : "lat"}`;
}

/**
 * Przesunięcie ziarna: próbka nr 1 to próbka „typowa” – 400 jąder daje po 1, 2, 3, 4 T½: 198, 99, 47, 25
 * (blisko połowy), a 16 jąder: 11, 5, 3 (wyraźnie daleko od 8, 4, 2). Kolejne próbki to zwykłe losowania.
 */
const PRZESUNIECIE_ZIARNA = 168;

/** Chwile rozpadu kolejnych jąder w jednostkach T½ (deterministycznie z ziarna). */
function czasyRozpadu(n: number, proba: number): Float64Array {
  const seed = proba + PRZESUNIECIE_ZIARNA;
  const r = seeded(((seed * 2654435761) ^ 0x9e3779b9) >>> 0);
  for (let i = 0; i < 8; i++) r(); // rozgrzanie generatora (pierwsze liczby przy małym ziarnie są małe)
  const out = new Float64Array(n);
  for (let i = 0; i < n; i++) out[i] = -Math.log(r() + 5e-7) / Math.LN2;
  return out;
}

const LICZBY = [16, 100, 400] as const;

/* ───────────────────────── upływ czasu ───────────────────────── */

type Faza = "stoi" | "biegnie" | "pauza" | "skok";
interface Bieg {
  key: string;
  t: number;
  faza: Faza;
  cel: number;
  id: number;
}

export default function PolowicznyRozpad() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const naEkranie = useNaEkranie(svgRef);
  const W = viewWidth(size, H, 360, 900);
  const ruch = scene.motion > 0;

  const izotopIn = String(useSceneValue("izotop", "jod-131"));
  const liczbaIn = Number(useSceneValue("liczba", 400));
  const probaIn = Number(useSceneValue("proba", 1));
  const czasIn = useSceneValue<number | string | null>("czas", null);
  const startIn = useSceneValue<boolean | string>("start", false);
  const krzywaIn = useSceneValue<boolean | string>("krzywa", true);
  const polowyIn = useSceneValue<boolean | string>("polowy", true);

  const izo = IZOTOPY[izotopIn] ?? IZOTOPY["jod-131"]!;
  const N0 = LICZBY.reduce((a, b) => (Math.abs(b - liczbaIn) < Math.abs(a - liczbaIn) ? b : a), 400 as number);
  const czas0 = czasIn === null || czasIn === "" || !Number.isFinite(Number(czasIn)) ? 0 : clamp(Number(czasIn), 0, T_KONIEC);
  const samStart = startIn === true || startIn === "true";
  const pokazKrzywa = krzywaIn !== false && krzywaIn !== "false";
  const pokazPolowy = polowyIn !== false && polowyIn !== "false";
  const probaKroku = Number.isFinite(probaIn) ? Math.max(1, Math.round(probaIn)) : 1;

  // próbka: wraca do wartości kroku przy zmianie kroku
  const [proba, setProba] = useStanKroku(`${scene.step}|${probaKroku}`, () => probaKroku);

  const tau = useMemo(() => czasyRozpadu(N0, proba), [N0, proba]);
  const posortowane = useMemo(() => Array.from(tau).sort((a, b) => a - b), [tau]);

  // ── czas: stoi, biegnie (start → 5 T½), pauza, skok (+1 T½) ──
  const key = `${scene.step}|${izotopIn}|${N0}|${proba}|${czas0}`;
  const [bieg, setBieg] = useState<Bieg>({ key, t: czas0, faza: "stoi", cel: T_KONIEC, id: 0 });
  if (bieg.key !== key) setBieg({ key, t: czas0, faza: "stoi", cel: T_KONIEC, id: bieg.id + 1 });
  const b = bieg.key === key ? bieg : { key, t: czas0, faza: "stoi" as Faza, cel: T_KONIEC, id: bieg.id };

  // krok może kazać ruszyć od razu – raz na klucz, gdy scena jest na ekranie
  const ruszyl = useRef("");
  useEffect(() => {
    if (!samStart || !ruch || !naEkranie || ruszyl.current === key) return;
    ruszyl.current = key;
    setBieg((p) => (p.key === key && p.faza === "stoi" ? { ...p, faza: "biegnie", cel: T_KONIEC, id: p.id + 1 } : p));
  }, [samStart, ruch, naEkranie, key]);

  useEffect(() => {
    if (b.faza !== "biegnie" && b.faza !== "skok") return;
    const tempo = b.faza === "biegnie" ? 1 / SEK_NA_T : 1 / SEK_SKOKU;
    const od = b.t;
    const cel = b.cel;
    const k = b.key;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(cel, od + (Math.max(0, now - t0) / 1000) * tempo);
      if (t >= cel) {
        setBieg((p) => (p.key === k ? { ...p, t: cel, faza: "stoi" } : p));
        return;
      }
      setBieg((p) => (p.key === k ? { ...p, t } : p));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [b.id, b.faza]); // eslint-disable-line react-hooks/exhaustive-deps

  const t = clamp(b.t, 0, T_KONIEC);
  const animuje = ruch && (b.faza === "biegnie" || b.faza === "skok");
  const koniec = t >= T_KONIEC - 1e-9;

  const glowny = () => {
    if (!ruch) {
      setBieg((p) => ({ ...p, key, t: koniec ? czas0 : T_KONIEC, faza: "stoi", id: p.id + 1 }));
      return;
    }
    setBieg((p) => {
      if (p.faza === "biegnie" || p.faza === "skok") return { ...p, faza: "pauza" };
      if (p.faza === "pauza") return { ...p, faza: "biegnie", cel: T_KONIEC, id: p.id + 1 };
      if (p.t >= T_KONIEC - 1e-9) return { ...p, t: 0, faza: "biegnie", cel: T_KONIEC, id: p.id + 1 };
      return { ...p, faza: "biegnie", cel: T_KONIEC, id: p.id + 1 };
    });
  };
  const etykieta =
    b.faza === "biegnie" || b.faza === "skok" ? "pauza" : b.faza === "pauza" ? "dalej" : koniec ? "od nowa" : Math.abs(t - czas0) < 1e-9 ? "start" : "dalej";
  const skok = () => {
    if (koniec) return;
    const nast = Math.min(T_KONIEC, Math.floor(t + 1e-6) + 1);
    setBieg((p) => (ruch ? { ...p, faza: "skok", cel: nast, id: p.id + 1 } : { ...p, t: nast, faza: "stoi", id: p.id + 1 }));
  };
  const nowaProba = () => setProba(proba + 1);

  // ── liczby ──
  let zostalo = 0;
  for (let i = 0; i < N0; i++) if (tau[i]! > t) zostalo++;
  const zKrzywej = N0 * 0.5 ** t;
  const zKrzywejTxt = pl(Math.round(zKrzywej * 10) / 10, zKrzywej < 20 ? 1 : 0);
  const procent = Math.round((100 * zostalo) / N0);
  const calkowite = Math.abs(t - Math.round(t)) < 0.005;
  const ileT = calkowite ? pl(Math.round(t), 0) : pl(t, 1);
  const minelo = zJednostka(t * izo.T, izo.d, izo.jedn);

  // ── układ ──
  const szeroko = W >= 620;
  const S = szeroko ? clamp(W * 0.36, 230, 300) : Math.min(190, W - 16 - 14 - 142);
  const gridX = szeroko ? 18 : 16;
  const gridY = szeroko ? 70 + Math.max(0, (300 - S) / 2) : 58;
  const n = Math.round(Math.sqrt(N0));
  const kom = S / n;
  const rJ = kom * 0.36;
  const rP = kom * 0.3;
  const symbole = kom >= 34;
  const fsSym = Math.min(18, kom * 0.32);

  const R0 = gridX + S + 36;
  const gx0 = szeroko ? R0 + 44 : 46;
  const gx1 = W - (szeroko ? 22 : 14);
  const gy0 = szeroko ? 172 : 282;
  const gy1 = szeroko ? 360 : 372;
  const X = (tt: number) => gx0 + (tt / T_KONIEC) * (gx1 - gx0);
  const Y = (nn: number) => gy1 - (nn / N0) * (gy1 - gy0);

  // schodkowa linia symulacji do chwili t
  let d = `M${X(0).toFixed(1)},${Y(N0).toFixed(1)}`;
  let nn = N0;
  for (const ti of posortowane) {
    if (ti > t) break;
    d += ` H${X(ti).toFixed(1)} V${Y(nn - 1).toFixed(1)}`;
    nn--;
  }
  d += ` H${X(t).toFixed(1)}`;

  // krzywa N₀·(½)^τ
  let dk = "";
  for (let i = 0; i <= 150; i++) {
    const tt = (i / 150) * T_KONIEC;
    dk += `${i ? "L" : "M"}${X(tt).toFixed(1)},${Y(N0 * 0.5 ** tt).toFixed(1)} `;
  }

  // podpisy osi
  const tyki = [0, 1, 2, 3, 4, 5];
  const poziomy = pokazPolowy ? [N0, N0 / 2, N0 / 4, N0 / 8, 0] : [N0, N0 / 2, 0];
  const ulamki = ["½", "¼", "⅛"];

  // jądra w siatce
  const nierozp: ReactElement[] = [];
  const rozp: ReactElement[] = [];
  const sygnaly: ReactElement[] = [];
  const kolorSyg = KOLOR_SYG[izo.syg];
  for (let i = 0; i < N0; i++) {
    const cx = gridX + ((i % n) + 0.5) * kom;
    const cy = gridY + (Math.floor(i / n) + 0.5) * kom;
    const ti = tau[i]!;
    if (ti > t) {
      nierozp.push(
        <g key={i}>
          <circle cx={cx} cy={cy} r={rJ} fill={F.accent} />
          {symbole && (
            <text x={cx} y={cy + fsSym * 0.36} textAnchor="middle" fontSize={fsSym} fontWeight={700} fill={F.ink} fontFamily={FONT}>
              {izo.sym}
            </text>
          )}
        </g>,
      );
    } else {
      rozp.push(
        <g key={i} opacity={0.62}>
          <circle cx={cx} cy={cy} r={rP} fill={J.neutron} fillOpacity={0.14} stroke={J.neutron} strokeWidth={Math.max(0.8, kom * 0.05)} />
          {symbole ? (
            <text x={cx} y={cy + fsSym * 0.34} textAnchor="middle" fontSize={Math.max(13, fsSym * 0.85)} fontWeight={600} fill={J.neutron} fontFamily={FONT}>
              {izo.psym}
            </text>
          ) : (
            <circle cx={cx} cy={cy} r={rP * 0.42} fill={J.neutron} />
          )}
        </g>,
      );
      const wiek = t - ti;
      if (animuje && wiek < SYGNAL) {
        const p = wiek / SYGNAL;
        const kat = i * ZLOTY_KAT;
        const ux = Math.cos(kat);
        const uy = Math.sin(kat);
        const r1 = rJ + kom * 1.1 * p;
        const op = 1 - p;
        sygnaly.push(
          izo.syg === "gamma" ? (
            <line
              key={i}
              x1={cx + ux * r1}
              y1={cy + uy * r1}
              x2={cx + ux * (r1 + Math.max(4, kom * 0.35))}
              y2={cy + uy * (r1 + Math.max(4, kom * 0.35))}
              stroke={kolorSyg}
              strokeWidth={Math.max(1.4, kom * 0.08)}
              strokeLinecap="round"
              opacity={op}
            />
          ) : (
            <circle key={i} cx={cx + ux * r1} cy={cy + uy * r1} r={Math.max(1.6, kom * (izo.syg === "alfa" ? 0.16 : 0.11))} fill={kolorSyg} opacity={op} />
          ),
        );
      }
    }
  }

  // tarcza zegara: jeden obrót na każdy T½
  const zegar = (x: number, y: number) => {
    const a = t * 2 * Math.PI - Math.PI / 2;
    return (
      <g>
        <circle cx={x} cy={y} r={8.5} fill="none" stroke={F.text} strokeWidth={1.6} />
        <line x1={x} y1={y} x2={x + 6 * Math.cos(a)} y2={y + 6 * Math.sin(a)} stroke={F.accent} strokeWidth={2} strokeLinecap="round" />
        <circle cx={x} cy={y} r={1.6} fill={F.text} />
      </g>
    );
  };

  const fsL = szeroko ? 15 : 14;
  // czas połowicznego rozpadu zapisany jak w tablicach (6,0 h, a nie 6 h), z odmianą jednostki
  const Tz = zJednostka(izo.T, 2, izo.jedn).replace(pl(izo.T, 2), izo.Ttxt);
  const naglowek1 = szeroko ? `${izo.zapis} – ${izo.nazwa}, czas połowicznego rozpadu T½ = ${Tz}` : `${izo.zapis} – ${izo.nazwa}, T½ = ${Tz}`;
  const naglowek2 = `${izo.rozpad} → ${izo.produkt}`;

  // przyciski
  const bY = H - 48;
  const bw = szeroko ? [128, 96, 140] : [Math.round((W - 32 - 16) * 0.32), Math.round((W - 32 - 16) * 0.27), 0];
  if (!szeroko) bw[2] = W - 32 - 16 - bw[0]! - bw[1]!;
  const bx0 = gridX;
  const bx1 = bx0 + bw[0]! + 8;
  const bx2 = bx1 + bw[1]! + 8;

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Rozpad promieniotwórczy próbki ${N0} jąder izotopu ${izo.nazwa}: minęło ${minelo}, czyli ${ileT} T½, zostało ${zostalo} jąder`}
    >
      <style>{STYL_GUZIKA}</style>

      {/* ── nagłówek ── */}
      <text x={gridX} y={24} fontSize={szeroko ? 16 : 15} fontWeight={700} fill={F.text} fontFamily={FONT}>
        {naglowek1}
      </text>
      <text x={gridX} y={45} fontSize={14} fill={F.muted} fontFamily={FONT}>
        {naglowek2}
      </text>

      {/* ── próbka ── */}
      <rect x={gridX - 4} y={gridY - 4} width={S + 8} height={S + 8} rx={10} fill={F.panel} stroke={F.line} />
      <SvgPart id="rozpadniete" anchor={[gridX + S - 8, gridY + S - 8]}>
        {rozp}
      </SvgPart>
      <SvgPart id="jadra" anchor={[gridX + 8, gridY + 8]}>
        {nierozp}
      </SvgPart>
      <g pointerEvents="none">{sygnaly}</g>

      {/* ── liczniki ── */}
      {szeroko ? (
        <>
          <SvgPart id="zegar" anchor={[R0 - 16, 82]}>
            {zegar(R0 + 9, 82)}
            <text x={R0 + 26} y={87} fontSize={fsL} fill={F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {`minęło: ${minelo} = ${ileT} T½`}
            </text>
          </SvgPart>
          <SvgPart id="licznik" anchor={[R0 - 16, 124]}>
            <text x={R0} y={112} fontSize={fsL} fill={F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {"zostało: "}
              <tspan fill={F.accent} fontWeight={700}>{`${zostalo} z ${N0}`}</tspan>
              {` (${procent}%)`}
            </text>
            {pokazKrzywa && (
              <text x={R0} y={136} fontSize={fsL} fill={F.violet} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                {`z krzywej: ${zKrzywejTxt}`}
              </text>
            )}
          </SvgPart>
        </>
      ) : (
        <>
          <SvgPart id="zegar" anchor={[W - 22, gridY + 34]}>
            {zegar(gridX + S + 23, gridY + 12)}
            <text x={gridX + S + 37} y={gridY + 17} fontSize={fsL} fill={F.muted} fontFamily={FONT}>
              minęło:
            </text>
            <text x={gridX + S + 14} y={gridY + 38} fontSize={fsL} fill={F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {minelo}
            </text>
            <text x={gridX + S + 14} y={gridY + 58} fontSize={fsL} fill={F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {`= ${ileT} T½`}
            </text>
          </SvgPart>
          <SvgPart id="licznik" anchor={[W - 22, gridY + 112]}>
            <text x={gridX + S + 14} y={gridY + 88} fontSize={fsL} fill={F.muted} fontFamily={FONT}>
              zostało:
            </text>
            <text x={gridX + S + 14} y={gridY + 108} fontSize={fsL} fontWeight={700} fill={F.accent} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {`${zostalo} z ${N0}`}
            </text>
            <text x={gridX + S + 14} y={gridY + 128} fontSize={fsL} fill={F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {`(${procent}%)`}
            </text>
            {pokazKrzywa && (
              <>
                <text x={gridX + S + 14} y={gridY + 156} fontSize={fsL} fill={F.violet} fontFamily={FONT}>
                  z krzywej:
                </text>
                <text x={gridX + S + 14} y={gridY + 176} fontSize={fsL} fill={F.violet} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                  {zKrzywejTxt}
                </text>
              </>
            )}
          </SvgPart>
        </>
      )}

      {/* ── wykres N(t) ── */}
      <SvgPart id="wykres" anchor={[gx1 - 22, gy0 + 16]}>
        <text x={szeroko ? R0 : 16} y={gy0 - 14} fontSize={13} fontWeight={600} fill={F.muted} fontFamily={FONT}>
          {szeroko ? `nierozpadnięte jądra ${izo.zapis}` : `jądra ${izo.zapis}`}
        </text>
        {tyki.map((k) => (
          <g key={k}>
            {k > 0 && <line x1={X(k)} y1={gy0 - 4} x2={X(k)} y2={gy1} stroke={F.line} strokeWidth={1} />}
            <line x1={X(k)} y1={gy1} x2={X(k)} y2={gy1 + 5} stroke={F.dim} strokeWidth={1.2} />
            <text x={k === 5 ? X(k) + 6 : X(k)} y={gy1 + 19} textAnchor={k === 5 ? "end" : "middle"} fontSize={13} fill={F.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {pl(k * izo.T, izo.d)}
            </text>
          </g>
        ))}
        <text x={gx1} y={gy1 + 36} textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT}>
          {NAZWA_OSI[izo.jedn]}
        </text>
        {poziomy.map((v) => (
          <g key={v}>
            <line x1={gx0 - 5} y1={Y(v)} x2={gx0} y2={Y(v)} stroke={F.dim} strokeWidth={1.2} />
            <text x={gx0 - 8} y={Y(v) + 4.5} textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {pl(v, 1)}
            </text>
          </g>
        ))}
        <line x1={gx0} y1={gy0 - 6} x2={gx0} y2={gy1} stroke={F.dim} strokeWidth={1.4} />
        <line x1={gx0} y1={gy1} x2={gx1 + 4} y2={gy1} stroke={F.dim} strokeWidth={1.4} />
        <path d={d} fill="none" stroke={F.accent} strokeWidth={2.2} strokeLinejoin="round" />
        <path d={d} fill="none" stroke="transparent" strokeWidth={14} />
        <circle cx={X(t)} cy={Y(zostalo)} r={4.5} fill={F.accent} stroke={F.ink} strokeWidth={1.5} />
      </SvgPart>

      {pokazPolowy && (
        <SvgPart id="polowa" anchor={[X(1) + 20, Y(N0 / 2) - 20]}>
          {[1, 2, 3].map((k) => (
            <g key={k}>
              <path
                d={`M${gx0},${Y(N0 / 2 ** k).toFixed(1)} H${X(k).toFixed(1)} V${gy1}`}
                fill="none"
                stroke={F.muted}
                strokeOpacity={0.55}
                strokeWidth={1.1}
                strokeDasharray="3 4"
              />
              <text x={X(k) + 5} y={Y(N0 / 2 ** k) - 5} fontSize={14} fontWeight={600} fill={F.muted} fontFamily={FONT}>
                {ulamki[k - 1]}
              </text>
            </g>
          ))}
        </SvgPart>
      )}

      {pokazKrzywa && (
        <SvgPart id="krzywa" anchor={[X(0.45), Y(N0 * 0.5 ** 0.45) - 20]}>
          <path d={dk} fill="none" stroke={F.violet} strokeWidth={1.6} strokeDasharray="6 5" />
          <path d={dk} fill="none" stroke="transparent" strokeWidth={12} />
        </SvgPart>
      )}

      {/* ── przyciski ── */}
      <Guzik x={bx0} y={bY} w={bw[0]!} h={40} label={etykieta} opis={`${etykieta} – upływ czasu`} onClick={glowny} />
      <Guzik x={bx1} y={bY} w={bw[1]!} h={40} label="+1 T½" opis="przeskocz o jeden czas połowicznego rozpadu" onClick={skok} kolor={F.metal} wyl={koniec} />
      <Guzik x={bx2} y={bY} w={bw[2]!} h={40} label="nowa próbka" opis="wylosuj nową próbkę jąder" onClick={nowaProba} kolor={F.metal} fs={szeroko ? 16 : 15} />
    </SvgStage>
  );
}
