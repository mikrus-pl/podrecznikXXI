/**
 * Wózek na torze: siła wypadkowa, równowaga sił w ruchu, I, II i III zasada dynamiki (SVG, bez three.js; fizyka kl. VIII).
 *
 * Ruch NIE jest wpisany na sztywno: w każdej klatce scena liczy siłę wypadkową z bieżących suwaków, z niej
 * przyspieszenie a = F_w : m i całkuje prędkość oraz położenie małymi krokami czasu (1/240 s). Suwaki można
 * przestawiać w trakcie jazdy – na wykresie v(t) widać wtedy załamanie linii.
 *
 * Tryby (`tryb`):
 *   "wozek" – wózek (albo skrzynia, `ksztalt`) o masie m, siła F₁ w prawo, opcjonalnie druga siła w prawo F₃
 *             (strzałka doklejona za F₁ – np. dwie osoby pchają skrzynię), siła F₂ i jej rola (`lewa`):
 *               "tarcie" – opory ruchu: działają przeciwnie do ruchu; stojącego ciała nie ruszą (gdy F₁ + F₃ ≤ F₂, opory
 *                          równoważą pchanie i strzałka F₂ skraca się do F₁ + F₃ – tak jak tarcie skrzyni, która „ani drgnie”),
 *               "lina"   – zwykła siła w lewo (druga lina): wózek może pojechać w lewo,
 *               "zgodna" – druga siła też w prawo (strzałki ustawione jedna za drugą, wartości się dodają; F₃ pomijamy).
 *             Kamera jedzie z wózkiem: pod kołami przesuwa się tor z kreskami co 1 m i słupkami co 5 m.
 *             `klocek` kładzie na wózku luźny klocek bez tarcia (pasażer w autobusie): na klocek nie działa żadna
 *             siła pozioma, więc zachowuje prędkość, gdy wózek hamuje albo rusza; przebieg kończy się, gdy klocek
 *             dojedzie do burty.
 *   "para"  – III zasada: osoby A i B na deskorolkach odpychają się przez `kontakt` sekund siłą `sila`.
 *             Na A i na B działają siły o tej samej wartości i przeciwnych zwrotach (każda na inne ciało);
 *             po rozłączeniu rąk sił poziomych nie ma i obie osoby jadą ze stałą prędkością (bez oporów).
 *
 * Elementy (id → YAML `parts`):
 *   wozek: "wozek", "sila-ciagu", "sila-oporu", "sila-wypadkowa", "tor", "wykres", "klocek" (gdy `klocek`),
 *   para:  "osoba-a", "osoba-b", "sila-na-a", "sila-na-b", "wykres".
 *
 * Stan (`params` / `state` / `controls`):
 *   tryb     ("wozek")  – "wozek" | "para",
 *   f1       (20)       – siła F₁ w prawo, N,
 *   f2       (0)        – siła F₂, N (znaczenie według `lewa`),
 *   tk       (= f2)     – tryb "tarcie": opory w ruchu, N (tarcie kinetyczne). Domyślnie równe f2 (dawne działanie);
 *                         mniejsze niż f2 pokazuje szafę, która rusza dopiero po przekroczeniu f2 (maks. tarcie
 *                         statyczne), a w ruchu hamuje ją już mniejsze tarcie kinetyczne tk. (dopisał zespół F1b)
 *   f3       (0)        – druga siła w prawo, N (tryby "tarcie" i "lina"),
 *   n1, n2, n3 ("F₁", "F₂", "F₃") – podpisy strzałek (np. n2: "T" dla tarcia),
 *   ksztalt  ("wozek")  – "wozek" | "skrzynia" (skrzynia stoi wprost na podłodze, bez kół),
 *   masa     (true)     – czy podpisać masę na wózku/skrzyni,
 *   m        (2)        – masa wózka, kg,
 *   rozped   (false)    – „rozpędź wcześniej wózek”: start z prędkością `v0`,
 *   v0       (4)        – prędkość rozpędzonego wózka, m/s,
 *   lewa     ("tarcie") – "tarcie" | "lina" | "zgodna",
 *   skala    (40)       – siła, której odpowiada najdłuższa strzałka, N (w trybie "para": 120),
 *   czas     (6)        – długość przebiegu, s (w trybie "para": 4),
 *   graj     (false)    – przebieg rusza sam przy wejściu w krok,
 *   wykres   (true)     – czy pokazać wykres v(t),
 *   vmax     (0)        – stały zakres osi prędkości, m/s (0 = dobierany do przebiegu),
 *   rachunek ("a")      – "fw": pod wózkiem rachunek siły wypadkowej i opis ruchu słowami,
 *                         "a":  rachunek siły wypadkowej i a = F_w : m,
 *   klocek   (false)    – luźny klocek na wózku,
 *   poprzedni (true)    – czy zostawiać na wykresie bladą linię poprzedniego przebiegu,
 *   ma (50), mb (50)    – masy osób A i B, kg (tryb "para"),
 *   sila     (100)      – siła odepchnięcia, N (tryb "para"),
 *   kontakt  (0.5)      – czas odpychania, s (tryb "para").
 */
import { useEffect, useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp } from "./svg-wspolne";
import { Guzik, Indeks, STYL_GUZIKOW, Strzalka, Wykres, ladnaOs, liczbaPl, napisStartu, useSim, useStage, type Seria } from "./wozek-sily-wspolne";

/** kod kolorów: siły w prawo (ciąg, pchanie) fioletowe, siła w lewo / opory pomarańczowe (jak energia rozproszona
 *  w „kolejce”), wypadkowa – akcent, prędkość błękitna */
const KOL = { f1: F.violet, f2: F.hot, fw: F.accent, v: F.cold, klocek: F.light, a: F.cold, b: F.light } as const;
/** piksele na metr toru (wózek jest narysowany umownie, większy niż w tej skali) */
const S = 48;

type Lewa = "tarcie" | "lina" | "zgodna";
interface Pt {
  t: number;
  y: number;
}

/* ───────────────────────── fizyka: wózek ───────────────────────── */

interface ParamW {
  f1: number;
  f2: number;
  /** tarcie w ruchu (tryb „tarcie”), N */
  tk: number;
  f3: number;
  m: number;
  lewa: Lewa;
  T: number;
  klocek: boolean;
  /** ile metrów klocek może się przesunąć względem wózka, zanim dojedzie do burty */
  luz: number;
}
interface StanW {
  t: number;
  x: number;
  v: number;
  /** klocek: położenie i prędkość względem toru */
  xk: number;
  vk: number;
  hit: boolean;
  pts: Pt[];
  ptsK: Pt[];
  proba: number;
  tag: string;
}

/**
 * Siły w danej chwili: suma sił w prawo `R`, rzeczywista siła w lewo `L` (opory nie przekraczają tego, co trzeba,
 * by stojące ciało nie ruszyło), wypadkowa (dodatnia = w prawo) i przyspieszenie.
 */
function sily(p: ParamW, v: number) {
  if (p.lewa === "zgodna") {
    const R = p.f1 + p.f2;
    return { R, L: 0, fw: R, a: R / p.m };
  }
  const R = p.f1 + p.f3;
  let L = p.f2;
  let fw = R - L;
  if (p.lewa === "tarcie") {
    if (v <= 0 && R <= p.f2) {
      L = R; // ciało stoi: opory (tarcie statyczne) równoważą pchanie
      fw = 0;
    } else {
      L = p.tk; // ciało jedzie albo właśnie rusza: tarcie kinetyczne
      fw = R - L;
    }
  }
  return { R, L, fw, a: fw / p.m };
}

function krokW(s: StanW, p: ParamW, dt: number) {
  const { a } = sily(p, s.v);
  let v = s.v + a * dt;
  let stop = false;
  if (p.lewa === "tarcie" && s.v > 0 && v <= 0) {
    // opory zatrzymały wózek w trakcie kroku: dojeżdża do v = 0 i już nie zawraca
    const ts = a < 0 ? s.v / -a : dt;
    s.x += (s.v * ts) / 2;
    v = 0;
    stop = true;
  } else s.x += ((s.v + v) / 2) * dt;
  s.v = v;
  s.xk += s.vk * dt; // na klocek nie działa żadna siła pozioma
  s.t += dt;
  if (p.klocek && Math.abs(s.xk - s.x) >= p.luz) s.hit = true;
  if (stop || s.hit || s.t - s.proba >= 1 / 60 - 1e-9 || s.t >= p.T - 1e-9) {
    s.proba = s.t;
    s.pts.push({ t: s.t, y: s.v });
    if (p.klocek) s.ptsK.push({ t: s.t, y: s.vk });
  }
}

/* ───────────────────────── fizyka: para na deskorolkach ───────────────────────── */

interface ParamP {
  ma: number;
  mb: number;
  sila: number;
  tau: number;
  T: number;
  /** połowa widocznego toru, m */
  zasieg: number;
}
interface StanP {
  t: number;
  xa: number;
  va: number;
  xb: number;
  vb: number;
  out: boolean;
  ptsA: Pt[];
  ptsB: Pt[];
  proba: number;
  tag: string;
}

function krokP(s: StanP, p: ParamP, dt: number) {
  // odcinek kroku, w którym dłonie jeszcze się stykają: na A siła −F, na B siła +F (ta sama wartość!)
  const d1 = s.t < p.tau ? Math.min(dt, p.tau - s.t) : 0;
  if (d1 > 0) {
    const aa = -p.sila / p.ma;
    const ab = p.sila / p.mb;
    s.xa += s.va * d1 + (aa * d1 * d1) / 2;
    s.xb += s.vb * d1 + (ab * d1 * d1) / 2;
    s.va += aa * d1;
    s.vb += ab * d1;
  }
  const d2 = dt - d1; // dalej bez sił poziomych: prędkości się nie zmieniają
  s.xa += s.va * d2;
  s.xb += s.vb * d2;
  s.t += dt;
  if (Math.max(-s.xa, s.xb) >= p.zasieg) s.out = true;
  const przelom = d1 > 0 && d2 > 0;
  if (przelom || s.out || s.t - s.proba >= 1 / 60 - 1e-9 || s.t >= p.T - 1e-9) {
    s.proba = s.t;
    s.ptsA.push({ t: s.t, y: -s.va });
    s.ptsB.push({ t: s.t, y: s.vb });
  }
}

/* ───────────────────────── wspólne kawałki ───────────────────────── */

const N = (x: number) => `${liczbaPl(x)} N`;

function Linia({ x, y, children, color = F.text, size = 14.5, bold, anchor = "middle" }: { x: number; y: number; children: React.ReactNode; color?: string; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 700 : 500} fill={color} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
      {children}
    </text>
  );
}

function Kolo({ x, y, kat }: { x: number; y: number; kat: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${kat})`}>
      <circle r={9} fill={F.ink} stroke={F.metal} strokeWidth={2.4} />
      <line x1={-6} x2={6} y1={0} y2={0} stroke={F.metal} strokeWidth={1.6} />
      <line x1={0} x2={0} y1={-6} y2={6} stroke={F.metal} strokeWidth={1.6} />
    </g>
  );
}

function zwrotSlowem(x: number) {
  return x > 0 ? "w prawo" : x < 0 ? "w lewo" : "";
}

/* ───────────────────────── tryb „wózek” ───────────────────────── */

function Wozek({ W, H }: { W: number; H: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const f1 = Math.max(0, Number(useSceneValue("f1", 20)) || 0);
  const f2 = Math.max(0, Number(useSceneValue("f2", 0)) || 0);
  const tkIn = Number(useSceneValue("tk", -1));
  const tk = Number.isFinite(tkIn) && tkIn >= 0 ? tkIn : f2;
  const lewaRaw = String(useSceneValue("lewa", "tarcie"));
  const lewa: Lewa = lewaRaw === "lina" || lewaRaw === "zgodna" ? lewaRaw : "tarcie";
  const f3In = useSceneValue("f3", 0);
  const f3 = lewa === "zgodna" ? 0 : Math.max(0, Number(f3In) || 0);
  const m = clamp(Number(useSceneValue("m", 2)) || 1, 0.1, 1000);
  const rozped = !!useSceneValue("rozped", false);
  const v0raw = Number(useSceneValue("v0", 4)) || 0;
  const v0 = lewa === "tarcie" ? Math.max(0, v0raw) : v0raw;
  const skala = Math.max(1, Number(useSceneValue("skala", 40)) || 40);
  const T = clamp(Number(useSceneValue("czas", 6)) || 6, 2, 20);
  const graj = !!useSceneValue("graj", false);
  const zWykresem = !!useSceneValue("wykres", true);
  const vmaxStale = Math.max(0, Number(useSceneValue("vmax", 0)) || 0);
  const rachunek = String(useSceneValue("rachunek", "a"));
  const skrzynia = String(useSceneValue("ksztalt", "wozek")) === "skrzynia";
  const klocek = !!useSceneValue("klocek", false) && !skrzynia;
  const zPoprzednim = !!useSceneValue("poprzedni", true);
  const zMasa = !!useSceneValue("masa", true);
  const n1 = String(useSceneValue("n1", "F₁"));
  const n2 = String(useSceneValue("n2", "F₂"));
  const n3 = String(useSceneValue("n3", "F₃"));
  const obiekt = skrzynia ? "skrzynia" : "wózek";

  const cartW = klocek ? 124 : skrzynia ? 92 : 96;
  const luz = (cartW / 2 - 4 - 11) / S;
  const p: ParamW = { f1, f2, tk, f3, m, lewa, T, klocek, luz };
  const pRef = useRef(p);
  pRef.current = p;
  const start = rozped ? v0 : 0;
  const tag = `${lewa}|${klocek}|${T}`;

  const sim = useSim<StanW>({
    key: `${scene.step}|${rozped}|${v0}|${tag}${motion ? "" : `|${f1}|${f2}|${tk}|${f3}|${m}`}`,
    init: () => ({ t: 0, x: 0, v: start, xk: 0, vk: start, hit: false, pts: [{ t: 0, y: start }], ptsK: [{ t: 0, y: start }], proba: 0, tag }),
    step: (s, dt) => krokW(s, pRef.current, dt),
    done: (s) => s.t >= pRef.current.T - 1e-9 || s.hit,
    autoplay: graj,
    motion,
    keep: (s) => s.t > 0.8,
  });
  const s = sim.s;

  // po zakończonym przebiegu zmiana suwaka ustawia wózek z powrotem na starcie
  const sig = `${f1}|${f2}|${tk}|${f3}|${m}`;
  const lastSig = useRef(sig);
  useEffect(() => {
    if (lastSig.current === sig) return;
    lastSig.current = sig;
    if (motion && sim.done) sim.reset();
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps

  const { R, L, fw } = sily(p, s.v);
  const stoi = Math.abs(s.v) < 1e-6;

  /* układ (pionowo): pasek przycisków · F_w · ciało na torze · dwa wiersze rachunku · wykres v(t) */
  const cx = Math.round(W / 2);
  const wykresMinH = 104;
  const blok = 50 + 104 + 76;
  const wolne = H - blok - (zWykresem ? wykresMinH : 0);
  const top = 50 + (zWykresem ? clamp(wolne * 0.25, 0, 30) : Math.max(0, wolne / 2 - 10));
  const yFwNapis = top + 14;
  const yFw = top + 27;
  const ground = top + 103;
  const deckTop = ground - 43; // pokład wózka
  const bodyH = 30;
  const boxTop = ground - 54; // wierzch skrzyni
  const ySily = ground - 33; // linia działania sił poziomych (podpis drugiej siły w prawo mieści się pod strzałką)
  const maxLen = W / 2 - cartW / 2 - 16;
  const pxN = maxLen / skala;
  const dl = (f: number) => clamp(f * pxN, 0, maxLen);
  const prawa = cx + cartW / 2 + 2;
  const lewaKr = cx - cartW / 2 - 2;
  const etyk = (n: string, f: number) => `${n} = ${N(f)}`;

  // strzałki w prawo: F₁ i doklejona za nią druga (F₂ w trybie „zgodna”, F₃ w pozostałych)
  const druga = lewa === "zgodna" ? f2 : f3;
  const nDruga = lewa === "zgodna" ? n2 : n3;
  let len1 = dl(f1);
  let lenD = dl(druga);
  if (len1 + lenD > maxLen) {
    const k = maxLen / (len1 + lenD);
    len1 *= k;
    lenD *= k;
  }
  const lenL = dl(L);
  const lenFw = clamp(fw * pxN, -(W / 2 - 14), W / 2 - 14);
  const napisX = (od: number, len: number, sgn: number) => clamp(od + (sgn * Math.max(len, 76)) / 2, 44, W - 44);

  // tor: kreski co 1 m, słupki co 5 m
  const lewyM = s.x - cx / S;
  const prawyM = s.x + (W - cx) / S;
  const kreski: number[] = [];
  for (let n = Math.ceil(lewyM - 0.2); n <= Math.floor(prawyM + 0.2); n++) kreski.push(n);
  const krKrycie = clamp(1 - (Math.abs(s.v) - 6) / 8, 0, 1);
  const katKol = ((s.x * S) / 9) * (180 / Math.PI);

  // wykres
  const prev = zPoprzednim && sim.prev && sim.prev.tag === tag ? sim.prev : null;
  let vMaxAbs = Math.max(1, Math.abs(start), vmaxStale);
  let vMin = 0;
  for (const seria of [s.pts, s.ptsK, prev?.pts ?? []]) {
    for (const q of seria) {
      if (Math.abs(q.y) > vMaxAbs) vMaxAbs = Math.abs(q.y);
      if (q.y < vMin) vMin = q.y;
    }
  }
  const os = ladnaOs(vMaxAbs);
  const ujemne = vMin < -0.05;
  const serie: Seria[] = [];
  if (prev) serie.push({ pts: prev.pts, color: F.muted, dash: "5 5", width: 2, opacity: 0.7 });
  serie.push({ pts: s.pts, color: KOL.v, glowka: true });
  if (klocek) serie.push({ pts: s.ptsK, color: KOL.klocek, glowka: true, dash: "7 4" });

  const gy = ground + 76;
  const btn = napisStartu(sim, s.t > 0);
  const wask = W < 400;
  const szeroki = W >= 560;

  // rachunek siły wypadkowej (jak w lekcji: siły w jedną stronę dodajemy, od większej sumy odejmujemy mniejszą)
  const wart = Math.abs(fw);
  const zwrot = wart > 1e-9 ? `, ${zwrotSlowem(fw)}` : "";
  let l1: React.ReactNode;
  if (lewa === "zgodna") {
    l1 = (
      <>
        <Indeks l="F" i="w" /> = {szeroki ? `${n1} + ${n2} = ` : ""}
        {N(f1)} + {N(f2)} = {N(wart)}
        {zwrot}
      </>
    );
  } else {
    // pomijamy siły równe zeru: jedna siła to od razu wypadkowa, same siły w prawo tylko się dodają
    const prawo = [f1, f3].filter((f) => f > 1e-9);
    const prawoTxt = prawo.map(N).join(" + ") || N(0);
    const ileSil = prawo.length + (L > 1e-9 ? 1 : 0);
    let rach = "";
    let sym = "";
    if (ileSil >= 2 && L <= 1e-9) rach = `${prawoTxt} = `;
    else if (ileSil >= 2) {
      const nawias = prawo.length > 1 ? `(${prawoTxt})` : prawoTxt;
      rach = R >= L ? `${prawoTxt} − ${N(L)} = ` : `${N(L)} − ${nawias} = `;
      if (szeroki && prawo.length === 1 && f1 > 0) sym = R >= L ? `${n1} − ${n2} = ` : `${n2} − ${n1} = `;
    }
    l1 = (
      <>
        <Indeks l="F" i="w" /> = {sym}
        {rach}
        {N(wart)}
        {zwrot}
      </>
    );
  }
  const przyspiesza = wart > 1e-9 && (stoi || fw * s.v > 0);
  let opis: string;
  if (wart < 1e-9) {
    if (stoi && lewa === "tarcie" && R > 0) opis = skrzynia ? "skrzynia stoi: tarcie równoważy pchanie" : "wózek stoi: opory równoważą ciąg";
    else if (R < 1e-9 && L < 1e-9) opis = stoi ? `brak sił poziomych – ${obiekt} stoi` : "brak sił poziomych – stała prędkość";
    else opis = stoi ? `siły się równoważą – ${obiekt} stoi` : "siły się równoważą – stała prędkość";
  } else if (przyspiesza) opis = stoi ? `${obiekt} rusza – prędkość rośnie` : "wypadkowa zgodna z ruchem – prędkość rośnie";
  else opis = "wypadkowa przeciwna do ruchu – hamowanie";
  const l2 =
    rachunek === "fw" ? (
      opis
    ) : (
      <>
        a = <Indeks l="F" i="w" /> : m = {N(wart)} : {liczbaPl(m)} kg = {liczbaPl(wart / m)} m/s²
        {!wask && wart > 0 ? ` (${przyspiesza ? "przyspiesza" : "hamuje"})` : ""}
      </>
    );

  const klX = cx + clamp((s.xk - s.x) * S, -luz * S, luz * S);
  const pudelka = klocek || skrzynia ? 0 : Math.min(10, Math.max(1, Math.round(m)));

  return (
    <>
      {/* tor */}
      <SvgPart id="tor" anchor={[W - 28, ground + 26]}>
        <rect x={0} y={ground - 6} width={W} height={34} fill="transparent" />
        <line x1={0} x2={W} y1={ground} y2={ground} stroke={F.metal} strokeWidth={3} />
        {kreski.map((n) => {
          const x = cx + (n - s.x) * S;
          const gruby = n % 5 === 0;
          return (
            <g key={n} opacity={gruby ? 1 : krKrycie * 0.75}>
              <line x1={x} x2={x} y1={ground + 2} y2={ground + (gruby ? 11 : 7)} stroke={gruby ? F.text : F.muted} strokeWidth={gruby ? 2.2 : 1.4} />
              {gruby && x > 22 && x < W - 22 && (
                <text x={x} y={ground + 26} textAnchor="middle" fontSize={13} fill={F.muted} fontFamily={FONT}>
                  {n === 0 ? "start" : `${liczbaPl(n)} m`}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* siła wypadkowa */}
      <SvgPart id="sila-wypadkowa" anchor={[clamp(cx - 78, 24, W - 24), yFw - 2]}>
        <rect x={cx - 60} y={top} width={120} height={34} fill="transparent" />
        <Linia x={cx} y={yFwNapis} color={KOL.fw} bold>
          <Indeks l="F" i="w" /> = {N(wart)}
        </Linia>
        {wart < 1e-9 ? (
          <circle cx={cx} cy={yFw} r={4.5} fill="none" stroke={KOL.fw} strokeWidth={2.2} />
        ) : (
          <>
            <circle cx={cx} cy={yFw} r={3} fill={KOL.fw} />
            <Strzalka x={cx} y={yFw} len={lenFw} color={KOL.fw} width={6} />
          </>
        )}
      </SvgPart>

      {/* wózek albo skrzynia */}
      <SvgPart id="wozek" anchor={[cx, ground + 30]}>
        {skrzynia ? (
          <>
            <rect x={cx - cartW / 2} y={boxTop} width={cartW} height={ground - boxTop - 1.5} rx={4} fill="#2a2433" stroke={F.copper} strokeWidth={2.2} />
            <line x1={cx - cartW / 2 + 3} x2={cx + cartW / 2 - 3} y1={boxTop + 9} y2={boxTop + 9} stroke={F.copper} strokeWidth={1.4} opacity={0.6} />
            <line x1={cx - cartW / 2 + 3} x2={cx + cartW / 2 - 3} y1={ground - 10} y2={ground - 10} stroke={F.copper} strokeWidth={1.4} opacity={0.6} />
            {zMasa && (
              <Linia x={cx} y={ground - 22} size={14.5} bold>
                {liczbaPl(m)} kg
              </Linia>
            )}
          </>
        ) : (
          <>
            {Array.from({ length: pudelka }, (_, i) => {
              const rzad = Math.floor(i / 5);
              const wRzedzie = Math.min(5, pudelka - rzad * 5);
              const x = cx - (wRzedzie * 15) / 2 + (i % 5) * 15;
              return <rect key={i} x={x + 0.75} y={deckTop - 11 - rzad * 11} width={13.5} height={10} rx={2} fill={F.metal} fillOpacity={0.3} stroke={F.metal} strokeWidth={1.2} />;
            })}
            {klocek && (
              <>
                <rect x={cx - cartW / 2} y={deckTop - 13} width={4} height={13} fill={F.metal} />
                <rect x={cx + cartW / 2 - 4} y={deckTop - 13} width={4} height={13} fill={F.metal} />
              </>
            )}
            <rect x={cx - cartW / 2} y={deckTop} width={cartW} height={bodyH} rx={7} fill="#232238" stroke={F.metal} strokeWidth={2.2} />
            {zMasa && (
              <Linia x={cx} y={deckTop + 20} size={14.5} bold>
                m = {liczbaPl(m)} kg
              </Linia>
            )}
            <Kolo x={cx - cartW / 2 + 20} y={ground - 10} kat={katKol} />
            <Kolo x={cx + cartW / 2 - 20} y={ground - 10} kat={katKol} />
          </>
        )}
      </SvgPart>
      {klocek && (
        <SvgPart id="klocek" anchor={[klX, deckTop - 40]}>
          <rect x={klX - 11} y={deckTop - 19} width={22} height={18} rx={3} fill={KOL.klocek} fillOpacity={0.9} stroke={F.ink} strokeWidth={1} />
        </SvgPart>
      )}

      {/* siły w prawo: F₁ (+ doklejona druga) */}
      <SvgPart id="sila-ciagu" anchor={[W - 26, ySily - 34]}>
        <Strzalka x={prawa} y={ySily} len={len1} color={KOL.f1} />
        <Linia x={napisX(prawa, len1, 1)} y={ySily - 13} color={KOL.f1} bold>
          {etyk(n1, f1)}
        </Linia>
        {druga > 0 && (
          <>
            <Strzalka x={prawa + len1 + 3} y={ySily} len={lenD} color={KOL.f1} />
            <Linia x={clamp(prawa + len1 + 3 + Math.max(lenD, 76) / 2, 44, W - 44)} y={ySily + 21} color={KOL.f1} bold>
              {etyk(nDruga, druga)}
            </Linia>
          </>
        )}
      </SvgPart>

      {/* siła F₂ */}
      <SvgPart id="sila-oporu" anchor={lewa === "zgodna" ? [W - 26, ySily + 30] : [26, ySily - 34]}>
        {lewa !== "zgodna" && (
          <>
            <Strzalka x={lewaKr} y={ySily} len={-lenL} color={KOL.f2} />
            <Linia x={napisX(lewaKr, lenL, -1)} y={ySily - 13} color={KOL.f2} bold>
              {etyk(n2, L)}
            </Linia>
          </>
        )}
      </SvgPart>

      {/* odczyty czasu i prędkości */}
      <Linia x={W - 12} y={24} anchor="end" color={F.muted}>
        t = {liczbaPl(Math.round(s.t * 10) / 10, 1)} s
      </Linia>
      <Linia x={W - 12} y={45} anchor="end" color={KOL.v} bold>
        v = {liczbaPl(Math.round(Math.abs(s.v) * 10) / 10, 1)} m/s{s.v > 0.04 ? " →" : s.v < -0.04 ? " ←" : ""}
      </Linia>

      {/* rachunek */}
      <Linia x={cx} y={ground + 49} color={KOL.fw} size={wask ? 14 : 15}>
        {l1}
      </Linia>
      <Linia x={cx} y={ground + 70} size={wask ? 14 : 15}>
        {s.hit ? "klocek dojechał do burty wózka" : l2}
      </Linia>

      {/* wykres v(t) */}
      {zWykresem && (
        <SvgPart id="wykres" anchor={[W - 30, gy + 30]}>
          <rect x={6} y={gy} width={W - 12} height={H - gy - 2} fill="transparent" />
          <Wykres
            x={8}
            y={gy}
            w={W - 16}
            h={H - gy - 4}
            tMax={T}
            tStep={1}
            yMin={ujemne ? -os.max : 0}
            yMax={os.max}
            yStep={os.step}
            yLabel={klocek ? "v, m/s – wózek i klocek (przerywana)" : "v, m/s"}
            tLabel="t, s"
            serie={serie}
          />
        </SvgPart>
      )}

      {motion && (
        <>
          <Guzik x={12} y={8} w={104} label={btn.label} icon={btn.icon} on={sim.toggle} />
          {s.t > 0 && <Guzik x={124} y={8} w={44} icon="reset" aria="od nowa" on={sim.reset} />}
        </>
      )}
    </>
  );
}

/* ───────────────────────── tryb „para” (III zasada) ───────────────────────── */

function Osoba({ x, ground, m, litera, kolor, reka }: { x: number; ground: number; m: number; litera: string; kolor: string; reka: number }) {
  const bw = 22 + 12 * clamp(m / 100, 0.2, 1.2);
  const bh = 32 + 22 * clamp(m / 100, 0.2, 1.2);
  const deskaY = ground - 9;
  const bodyTop = deskaY - 3 - bh;
  return (
    <>
      <rect x={x - 24} y={deskaY - 3} width={48} height={6} rx={3} fill={F.metal} />
      <circle cx={x - 15} cy={ground - 4} r={4} fill={F.ink} stroke={F.metal} strokeWidth={2} />
      <circle cx={x + 15} cy={ground - 4} r={4} fill={F.ink} stroke={F.metal} strokeWidth={2} />
      {reka !== 0 && <line x1={x} y1={bodyTop + 12} x2={x + reka} y2={bodyTop + 12} stroke={kolor} strokeWidth={5} strokeLinecap="round" />}
      <rect x={x - bw / 2} y={bodyTop} width={bw} height={bh} rx={8} fill="#232238" stroke={kolor} strokeWidth={2.4} />
      <circle cx={x} cy={bodyTop - 10} r={8.5} fill="#232238" stroke={kolor} strokeWidth={2.4} />
      <text x={x} y={bodyTop + bh / 2 + 9} textAnchor="middle" fontSize={15} fontWeight={700} fill={kolor} fontFamily={FONT}>
        {litera}
      </text>
    </>
  );
}

function Para({ W, H }: { W: number; H: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const ma = clamp(Number(useSceneValue("ma", 50)) || 50, 1, 1000);
  const mb = clamp(Number(useSceneValue("mb", 50)) || 50, 1, 1000);
  const sila = Math.max(0, Number(useSceneValue("sila", 100)) || 0);
  const tau = clamp(Number(useSceneValue("kontakt", 0.5)) || 0.5, 0.1, 2);
  const T = clamp(Number(useSceneValue("czas", 4)) || 4, 2, 12);
  const skala = Math.max(1, Number(useSceneValue("skala", 120)) || 120);
  const graj = !!useSceneValue("graj", false);
  const zWykresem = !!useSceneValue("wykres", true);
  const vmaxStale = Math.max(0, Number(useSceneValue("vmax", 0)) || 0);

  const cx = Math.round(W / 2);
  const Sp = (W / 2 - 34) / 5; // px na metr: widać po 5 m w każdą stronę
  const d0 = 27 / Sp;
  const p: ParamP = { ma, mb, sila, tau, T, zasieg: 5 };
  const pRef = useRef(p);
  pRef.current = p;
  const tag = "para";
  const sim = useSim<StanP>({
    key: `${scene.step}|${ma}|${mb}|${sila}|${tau}|${T}`,
    init: () => ({ t: 0, xa: 0, va: 0, xb: 0, vb: 0, out: false, ptsA: [{ t: 0, y: 0 }], ptsB: [{ t: 0, y: 0 }], proba: 0, tag }),
    step: (s, dt) => krokP(s, pRef.current, dt),
    done: (s) => s.t >= pRef.current.T - 1e-9 || s.out,
    autoplay: graj,
    motion,
  });
  const s = sim.s;
  const kontakt = s.t < tau - 1e-9;

  const blok = 50 + 112 + 70;
  const wolne = H - blok - (zWykresem ? 104 : 0);
  const top = 50 + (zWykresem ? clamp(wolne * 0.25, 0, 30) : Math.max(0, wolne / 2 - 10));
  const ground = top + 104;
  const xA = cx - d0 * Sp + s.xa * Sp;
  const xB = cx + d0 * Sp + s.xb * Sp;
  const bwA = 22 + 12 * clamp(ma / 100, 0.2, 1.2);
  const bwB = 22 + 12 * clamp(mb / 100, 0.2, 1.2);
  const maxLen = W / 2 - 27 - 22 - 14;
  const len = clamp((sila * maxLen) / skala, 0, maxLen);
  const ySily = ground - 44;
  const krycie = s.t === 0 && !sim.playing ? 0.5 : 1;
  const wask = W < 400;

  const os = ladnaOs(Math.max(vmaxStale, (sila * tau) / Math.min(ma, mb), 0.5));
  const serie: Seria[] = [
    { pts: s.ptsA, color: KOL.a, glowka: true },
    { pts: s.ptsB, color: KOL.b, glowka: true, dash: "7 4" },
  ];
  const gy = ground + 70;
  const btn = napisStartu(sim, s.t > 0);
  const kreski: number[] = [];
  for (let n = -5; n <= 5; n++) kreski.push(n);
  const vA = Math.abs(s.va);
  const vB = Math.abs(s.vb);

  return (
    <>
      <line x1={0} x2={W} y1={ground} y2={ground} stroke={F.metal} strokeWidth={3} />
      {kreski.map((n) => (
        <line key={n} x1={cx + n * Sp} x2={cx + n * Sp} y1={ground + 2} y2={ground + (n === 0 ? 11 : 7)} stroke={n === 0 ? F.text : F.muted} strokeWidth={n === 0 ? 2.2 : 1.4} opacity={n === 0 ? 1 : 0.75} />
      ))}

      <SvgPart id="osoba-a" anchor={[xA, ground - 118 > 60 ? ground - 118 : ground + 30]}>
        <Osoba x={xA} ground={ground} m={ma} litera="A" kolor={KOL.a} reka={kontakt ? cx - xA : 0} />
        <Linia x={clamp(xA, 30, W - 30)} y={ground + 24} size={13.5} color={KOL.a} bold>
          {liczbaPl(ma)} kg
        </Linia>
      </SvgPart>
      <SvgPart id="osoba-b" anchor={[xB, ground - 118 > 60 ? ground - 118 : ground + 30]}>
        <Osoba x={xB} ground={ground} m={mb} litera="B" kolor={KOL.b} reka={kontakt ? cx - xB : 0} />
        <Linia x={clamp(xB, 30, W - 30)} y={ground + 24} size={13.5} color={KOL.b} bold>
          {liczbaPl(mb)} kg
        </Linia>
      </SvgPart>

      {kontakt && sila > 0 && (
        <>
          <SvgPart id="sila-na-a" anchor={[26, ySily - 36]}>
            <Strzalka x={xA - bwA / 2 - 3} y={ySily} len={-len} color={KOL.a} opacity={krycie} />
            <Linia x={clamp(xA - bwA / 2 - 3 - Math.max(len, 96) / 2, 52, W - 52)} y={ySily - 13} color={KOL.a} bold>
              na A: {N(sila)}
            </Linia>
          </SvgPart>
          <SvgPart id="sila-na-b" anchor={[W - 26, ySily - 36]}>
            <Strzalka x={xB + bwB / 2 + 3} y={ySily} len={len} color={KOL.b} opacity={krycie} />
            <Linia x={clamp(xB + bwB / 2 + 3 + Math.max(len, 96) / 2, 52, W - 52)} y={ySily - 13} color={KOL.b} bold>
              na B: {N(sila)}
            </Linia>
          </SvgPart>
        </>
      )}

      <Linia x={W - 12} y={24} anchor="end" color={F.muted}>
        t = {liczbaPl(Math.round(s.t * 10) / 10, 1)} s
      </Linia>
      <Linia x={W - 12} y={45} anchor="end" color={kontakt ? KOL.fw : F.muted} bold={kontakt}>
        {kontakt ? (s.t > 0 ? "odpychają się" : `odepchną się przez ${liczbaPl(tau)} s`) : "ręce rozłączone"}
      </Linia>

      <Linia x={cx} y={ground + 46} color={KOL.fw} size={wask ? 13.5 : 15}>
        {kontakt
          ? `${wask ? "na A = na B" : "siła na A = siła na B"} = ${N(sila)}, zwroty przeciwne`
          : wask
            ? "sił już nie ma – prędkości stałe"
            : "sił poziomych już nie ma – prędkości się nie zmieniają"}
      </Linia>
      <text x={cx} y={ground + 66} textAnchor="middle" fontSize={wask ? 14 : 15} fontWeight={600} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
        <tspan fill={KOL.a}>
          A: {liczbaPl(Math.round(vA * 100) / 100)} m/s{vA > 0.004 ? " w lewo" : ""}
        </tspan>
        <tspan fill={F.muted}>{"   ·   "}</tspan>
        <tspan fill={KOL.b}>
          B: {liczbaPl(Math.round(vB * 100) / 100)} m/s{vB > 0.004 ? " w prawo" : ""}
        </tspan>
      </text>

      {zWykresem && (
        <SvgPart id="wykres" anchor={[W - 30, gy + 30]}>
          <rect x={6} y={gy} width={W - 12} height={H - gy - 2} fill="transparent" />
          <Wykres x={8} y={gy} w={W - 16} h={H - gy - 4} tMax={T} tStep={0.5} yMax={os.max} yStep={os.step} yLabel="v, m/s – A (ciągła) i B (przerywana)" tLabel="t, s" serie={serie} />
        </SvgPart>
      )}

      {motion && (
        <>
          <Guzik x={12} y={8} w={104} label={btn.label} icon={btn.icon} on={sim.toggle} />
          {s.t > 0 && <Guzik x={124} y={8} w={44} icon="reset" aria="od nowa" on={sim.reset} />}
        </>
      )}
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function WozekSily() {
  const tryb = String(useSceneValue("tryb", "wozek"));
  const { ref, W, H } = useStage();
  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tryb === "para" ? "Dwie osoby na deskorolkach odpychają się od siebie" : "Wózek na torze: siły, siła wypadkowa i wykres prędkości"}>
      <style>{STYL_GUZIKOW}</style>
      {tryb === "para" ? <Para W={W} H={H} /> : <Wozek W={W} H={H} />}
    </SvgStage>
  );
}
