/**
 * Miernik uniwersalny i próbnik napięcia (SVG, bez three.js). Dwa tryby – jedna rzecz naraz.
 *
 * tryb "multimetr" – szkolny miernik 3½ cyfry: wyświetlacz, pokrętło zakresów (OFF, V⎓ 2 / 20 V, V~ 200 V,
 *   A⎓ 200 mA / 10 A, Ω 200 Ω / 2 kΩ), gniazda 10A, VΩmA i COM, czerwony i czarny przewód z sondami. Badany obiekt
 *   (`pomiar`): bateria płaska (4,62 V), świecąca żarówka w obwodzie z taką baterią (sondy na zaciskach żarówki),
 *   przerwa w tym obwodzie (miernik szeregowo; prąd żarówki 180 mA) albo
 *   opornik 220 Ω bez zasilania. Odczyt liczony z tego, co miernik naprawdę mierzy:
 *     – V⎓: napięcie między sondami (minus, gdy czerwona sonda dotyka bieguna „−”); „OL”, gdy przekracza zakres;
 *       woltomierz w przerwie obwodu zatrzymuje prąd (żarówka gaśnie), a pokazuje prawie całe napięcie baterii,
 *     – V~: stałe napięcie baterii na zakresie prądu przemiennego daje ok. 0,
 *     – A⎓: prąd płynący przez miernik; 200 mA → „180.0”, 10 A → „0.18”; pokrętło i gniazdo muszą do siebie pasować,
 *     – Ω: tylko element bez zasilania; 220 Ω na zakresie 200 Ω → „OL”, na 2 kΩ → „0.220”,
 *     – zwarcie: gdy przez miernik może płynąć duży prąd (czerwony przewód w gnieździe 10A albo pokrętło na A),
 *       a sondy dotykają biegunów źródła (bateria albo zaciski żarówki) – ostrzeżenie; w gnieździe VΩmA przepala się
 *       bezpiecznik 200 mA (w scenie „wymienia się” sam po zmianie ustawień).
 *   Kliknięcie pokrętła albo przycisków ◀ ▶ zmienia zakres, kliknięcie gniazda przekłada czerwony przewód
 *   (`setValue` – w osadzeniu `zakres` i `gniazdo` MUSZĄ być w `controls`, jeśli kroki je ustawiają).
 *
 * tryb "probnik" – próbnik napięcia z neonówką w przekroju: grot w izolacji, opornik 1 MΩ, neonówka, sprężynka,
 *   blaszka i palec; obok przewody gniazdka L, N, PE. Neonówka świeci tylko na fazie L, gdy palec dotyka blaszki
 *   i próbnik jest sprawny; wtedy prąd I = 230 V : 1 MΩ ≈ 0,23 mA płynie przez ciało do ziemi. Pod spodem skala
 *   logarytmiczna prądu: 0,23 mA, próg odczuwania ok. 1 mA, próg zadziałania RCD 30 mA. Scena niczego nie każe
 *   sprawdzać w prawdziwym gniazdku – stały napis przypomina, że uczniowie nie robią tego samodzielnie.
 *
 * Elementy (id → YAML `parts`):
 *   multimetr: "wyswietlacz", "pokretlo", "gniazda", "sondy", "obiekt", "komunikat"
 *   probnik:   "gniazdko", "grot", "opornik", "neonowka", "sprezynka", "blaszka", "cialo", "rachunek", "komunikat"
 *
 * Stan (`params` / `state` / `controls`):
 *   tryb        "multimetr" | "probnik"                                                     (domyślnie "multimetr")
 *   pomiar      "bateria" | "zarowka" | "przerwa" | "opornik"                                ("bateria")
 *   zakres      "off" | "v2" | "v20" | "vac" | "ma200" | "a10" | "om200" | "om2k"           ("v20")
 *   gniazdo     "voma" | "10a" – gdzie tkwi czerwony przewód                                 ("voma")
 *   zamienione  sondy zamienione miejscami (czerwona na „−”)                                 (false)
 *   styk        "L" | "N" | "PE" – czego dotyka grot próbnika                                ("L")
 *   palec       palec na blaszce próbnika                                                    (true)
 *   sprawny     próbnik sprawny (false = pęknięta neonówka)                                  (true)
 */
import { useId, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, MONO, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { KOL, Przycisk, STYL_PRZYCISKOW } from "./laboratorium-obwodow-wspolne";

const H = 440;
const FS = 16.5;
const FS_M = 16;

/* ───────────────────────── multimetr: model ───────────────────────── */

type Zakres = "off" | "v2" | "v20" | "vac" | "ma200" | "a10" | "om200" | "om2k";
type Pomiar = "bateria" | "zarowka" | "przerwa" | "opornik";

const POZYCJE: { id: Zakres; kat: number; napis: string; dc: boolean }[] = [
  { id: "off", kat: -135, napis: "OFF", dc: false },
  { id: "v2", kat: -97, napis: "2 V", dc: true },
  { id: "v20", kat: -68, napis: "20 V", dc: true },
  { id: "vac", kat: -30, napis: "200 V~", dc: false },
  { id: "ma200", kat: 18, napis: "200 mA", dc: false },
  { id: "a10", kat: 47, napis: "10 A", dc: false },
  { id: "om200", kat: 97, napis: "200 Ω", dc: false },
  { id: "om2k", kat: 127, napis: "2 kΩ", dc: false },
];
const GRUPY: { napis: string; kat: number; kolor: string; dc: boolean }[] = [
  { napis: "OFF", kat: -135, kolor: F.muted, dc: false },
  { napis: "V", kat: -82, kolor: KOL.napiecie, dc: true },
  { napis: "V~", kat: -30, kolor: KOL.napiecie, dc: false },
  { napis: "A", kat: 32, kolor: KOL.prad, dc: true },
  { napis: "Ω", kat: 112, kolor: F.text, dc: false },
];

const E_BATERII = 4.62; // napięcie świeżej baterii płaskiej 4,5 V [V] (inne niż w zadaniu 2 lekcji – nie zdradzamy odpowiedzi)
const I_ZAROWKI = 0.18; // prąd żarówki w obwodzie z tą baterią [A] (inny niż w zadaniu 2 lekcji)
const R_OPORNIKA = 220; // [Ω]

type Jedn = "V⎓" | "V~" | "mA" | "A" | "Ω" | "kΩ" | "";
interface Odczyt {
  ekran: string;
  jedn: Jedn;
  rola: "woltomierz" | "amperomierz" | "omomierz" | "wyłączony";
  swieci: boolean;
  zwarcie: boolean;
  komunikat: { t: string; k: string; b?: boolean }[];
}

/** liczba na wyświetlaczu 3½ cyfry: kropka dziesiętna, minus z przodu */
const lcd = (v: number, d: number) => {
  const r = Math.round(Math.abs(v) * 10 ** d + 1e-6) / 10 ** d;
  return `${v < 0 && r > 0 ? "-" : ""}${r.toFixed(d)}`;
};

function zmierz(z: Zakres, gn: "voma" | "10a", p: Pomiar, zam: boolean): Odczyt {
  const zn = zam ? -1 : 1;
  const typ = z === "off" ? "off" : z.startsWith("v") ? "V" : z.startsWith("om") ? "R" : "A";
  const jedn: Jedn = z === "v2" || z === "v20" ? "V⎓" : z === "vac" ? "V~" : z === "ma200" ? "mA" : z === "a10" ? "A" : z === "om200" ? "Ω" : z === "om2k" ? "kΩ" : "";
  const rola: Odczyt["rola"] = typ === "V" ? "woltomierz" : typ === "A" ? "amperomierz" : typ === "R" ? "omomierz" : "wyłączony";
  // gniazdo 10A jest zawsze połączone z COM przez bocznik o bardzo małym oporze – także przy pokrętle na V
  const sciezkaA = gn === "10a" || typ === "A";
  const naZrodle = p === "bateria" || p === "zarowka";
  const W = KOL.awaria;
  const M = F.muted;
  const T = F.text;
  const o = (ekran: string, swieci: boolean, komunikat: Odczyt["komunikat"], zwarcie = false): Odczyt => ({ ekran, jedn, rola, swieci, zwarcie, komunikat });
  const swieciPrzerwa = sciezkaA; // w przerwie obwodu prąd płynie tylko przez amperomierz
  const swieciZarowka = p === "zarowka";

  if (sciezkaA && naZrodle) {
    if (gn === "voma")
      return o(z === "a10" ? "0.00" : "0.0", false, [
        { t: "Zwarcie! Amperomierz", k: W, b: true },
        { t: "ma prawie zerowy opór.", k: W },
        { t: "Bezpiecznik przepalony.", k: M },
      ], true);
    return o(z === "a10" ? "OL" : z === "ma200" ? "0.0" : z === "off" ? "" : typ === "R" ? "OL" : "0.00", false, [
      { t: "Zwarcie! Ponad 10 A!", k: W, b: true },
      { t: "Grzeją się bateria", k: M },
      { t: "i przewody miernika.", k: M },
    ], true);
  }
  if (typ === "off")
    return o("", p === "przerwa" ? swieciPrzerwa : swieciZarowka, [
      { t: "Miernik wyłączony –", k: T },
      { t: "przekręć pokrętło.", k: M },
    ]);
  if (typ === "V") {
    if (gn === "10a")
      return o(z === "v2" ? "0.000" : z === "v20" ? "0.00" : "0.0", p === "przerwa" ? true : swieciZarowka, [
        { t: "Czerwony przewód tkwi", k: W, b: true },
        { t: "w gnieździe 10A – tak", k: M },
        { t: "napięcia nie zmierzysz.", k: M },
      ]);
    const U = p === "opornik" ? 0 : zn * E_BATERII;
    const swieci = p === "zarowka";
    if (z === "vac")
      return o("0.0", swieci, [
        { t: "V~ to zakres dla prądu", k: T },
        { t: "przemiennego. Stałe", k: M },
        { t: "napięcie: tu ok. 0 V.", k: M },
      ]);
    if (z === "v2" && Math.abs(U) > 1.999)
      return o("OL", swieci, [
        { t: "OL – zakres za mały.", k: W, b: true },
        { t: "Przekręć na 20 V.", k: M },
      ]);
    const ekran = z === "v2" ? lcd(U, 3) : lcd(U, 2);
    if (p === "opornik")
      return o(ekran, false, [
        { t: "Opornik bez zasilania:", k: T },
        { t: "napięcia brak.", k: M },
      ]);
    if (p === "przerwa")
      return o(ekran, false, [
        { t: "Woltomierz szeregowo:", k: W, b: true },
        { t: "ogromny opór zatrzymał", k: M },
        { t: "prąd – żarówka zgasła.", k: M },
      ]);
    if (zn < 0)
      return o(ekran, swieci, [
        { t: "Minus: czerwona sonda", k: T, b: true },
        { t: "dotyka bieguna „−”.", k: M },
        { t: "Wystarczy je zamienić.", k: M },
      ]);
    return o(ekran, swieci, [
      { t: p === "bateria" ? "Woltomierz na biegunach" : "Woltomierz na zaciskach", k: KOL.napiecie, b: true },
      { t: p === "bateria" ? "baterii – równolegle." : "żarówki – równolegle.", k: M },
      ...(p === "zarowka" ? [{ t: "Żarówka świeci dalej.", k: M }] : []),
    ]);
  }
  if (typ === "A") {
    // tu pomiar to przerwa albo opornik (zwarcie obsłużone wyżej)
    if (p === "opornik")
      return o(z === "a10" ? "0.00" : "0.0", false, [
        { t: "Brak źródła – prąd", k: T },
        { t: "nie płynie.", k: M },
      ]);
    if (z === "a10" && gn === "voma")
      return o("0.00", true, [
        { t: "Przy 10 A przełóż", k: W, b: true },
        { t: "czerwony przewód", k: M },
        { t: "do gniazda 10A.", k: M },
      ]);
    if (z === "ma200" && gn === "10a")
      return o("0.0", true, [
        { t: "Przewód w gnieździe 10A,", k: W, b: true },
        { t: "a pokrętło na 200 mA:", k: M },
        { t: "miernik pokazuje 0.", k: M },
      ]);
    const I = zn * I_ZAROWKI;
    if (z === "a10")
      return o(lcd(I, 2), true, [
        { t: "Amperomierz szeregowo.", k: KOL.prad, b: true },
        { t: "Mniej niż 0,2 A? Przejdź", k: M },
        { t: "na dokładniejsze 200 mA.", k: M },
      ]);
    return o(lcd(I * 1000, 1), true, [
      { t: zn < 0 ? "Minus: prąd wpływa" : "Amperomierz szeregowo:", k: KOL.prad, b: true },
      { t: zn < 0 ? "przez czarną sondę." : "cały prąd żarówki", k: M },
      ...(zn < 0 ? [] : [{ t: "płynie przez miernik.", k: M }]),
    ]);
  }
  // omomierz
  if (gn === "10a")
    return o("OL", p === "przerwa" ? true : false, [
      { t: "Opór mierzymy z gniazda", k: W, b: true },
      { t: "VΩmA – przełóż przewód.", k: M },
    ]);
  if (p !== "opornik")
    return o("- - -", p === "zarowka", [
      { t: "Opór mierzymy tylko", k: W, b: true },
      { t: "bez zasilania –", k: M },
      { t: "najpierw odłącz baterię.", k: M },
    ]);
  if (z === "om200")
    return o("OL", false, [
      { t: "OL – opór większy", k: W, b: true },
      { t: "niż 200 Ω.", k: M },
      { t: "Przekręć na 2 kΩ.", k: M },
    ]);
  return o(lcd(R_OPORNIKA / 1000, 3), false, [
    { t: "Omomierz: 0,220 kΩ", k: T, b: true },
    { t: "to 220 Ω.", k: M },
  ]);
}

/* ───────────────────────── rysunki pomocnicze ───────────────────────── */

/** symbol prądu stałego ⎓ (kreska ciągła i przerywana) */
function DC({ x, y, w = 13, kolor }: { x: number; y: number; w?: number; kolor: string }) {
  return (
    <g stroke={kolor} strokeWidth={1.7} pointerEvents="none">
      <line x1={x} x2={x + w} y1={y} y2={y} />
      <line x1={x} x2={x + w} y1={y + 4.5} y2={y + 4.5} strokeDasharray={`${w / 4} ${w / 8}`} />
    </g>
  );
}

/** napis z ewentualnym symbolem ⎓ za nim; `x` to środek */
function NapisDC({ x, y, t, dc, rozmiar, kolor, waga = 700 }: { x: number; y: number; t: string; dc: boolean; rozmiar: number; kolor: string; waga?: number }) {
  const sz = t.length * rozmiar * 0.56;
  const w = dc ? sz + rozmiar * 0.85 : sz;
  return (
    <g pointerEvents="none">
      <text x={x - w / 2} y={y} dy="0.36em" fontSize={rozmiar} fontWeight={waga} fill={kolor} fontFamily={FONT}>
        {t}
      </text>
      {dc && <DC x={x - w / 2 + sz + rozmiar * 0.12} y={y - rozmiar * 0.2} w={rozmiar * 0.68} kolor={kolor} />}
    </g>
  );
}

type Pt = [number, number];

/** przewód pomiarowy z sondą: od gniazda (jx, jy) do grotu `tip`, sonda skierowana wzdłuż `d` */
function Sonda({ jx, jy, tip, d, kolor, czarna, alarm }: { jx: number; jy: number; tip: Pt; d: Pt; kolor: string; czarna?: boolean; alarm?: boolean }) {
  const L = 36;
  const b: Pt = [tip[0] - d[0] * L, tip[1] - d[1] * L];
  const m: Pt = [tip[0] - d[0] * 10, tip[1] - d[1] * 10];
  const c2: Pt = [b[0] - d[0] * 70, b[1] - d[1] * 70];
  const sc = `M${jx} ${jy} C${jx} ${jy + 72} ${c2[0]} ${c2[1]} ${b[0]} ${b[1]}`;
  const kol = alarm ? KOL.awaria : kolor;
  return (
    <g fill="none" strokeLinecap="round" pointerEvents="none">
      {czarna && <path d={sc} stroke="#8f8da8" strokeWidth={7} />}
      <path d={sc} stroke={czarna ? "#17161f" : kol} strokeWidth={4.6} />
      {czarna && alarm && <path d={sc} stroke={KOL.awaria} strokeWidth={1.6} strokeDasharray="6 6" />}
      <line x1={b[0]} y1={b[1]} x2={m[0]} y2={m[1]} stroke={czarna ? "#8f8da8" : kol} strokeWidth={12} />
      <line x1={b[0]} y1={b[1]} x2={m[0]} y2={m[1]} stroke={czarna ? "#17161f" : kol} strokeWidth={9} />
      <line x1={m[0]} y1={m[1]} x2={tip[0]} y2={tip[1]} stroke={F.metal} strokeWidth={3} />
    </g>
  );
}

function Zarowka({ x, y, swieci, id }: { x: number; y: number; swieci: boolean; id: string }) {
  return (
    <g pointerEvents="none">
      {swieci && <circle cx={x} cy={y} r={44} fill={`url(#${id})`} />}
      <circle cx={x} cy={y} r={18} fill={KOL.szklo} stroke={F.metal} strokeWidth={2} />
      {swieci && <circle cx={x} cy={y} r={16} fill={KOL.swiatlo} opacity={0.9} />}
      <path d={`M${x - 12} ${y - 12} L${x + 12} ${y + 12} M${x + 12} ${y - 12} L${x - 12} ${y + 12}`} stroke={swieci ? F.hot : F.metal} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

/* ───────────────────────── tryb: multimetr ───────────────────────── */

/** wspólne ramy obu trybów: rozmiar, gradient poświaty, style przycisków */
function Plansza({ opis, children }: { opis: string; children: (W: number, uid: string) => ReactNode }) {
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 720, 480);
  const uid = useId().replace(/[^a-z0-9]/gi, "");
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <style>{STYL_PRZYCISKOW}</style>
      <defs>
        <radialGradient id={`mp-halo-${uid}`}>
          <stop offset="0%" stopColor={KOL.swiatlo} stopOpacity={0.85} />
          <stop offset="45%" stopColor={KOL.swiatlo} stopOpacity={0.28} />
          <stop offset="100%" stopColor={KOL.swiatlo} stopOpacity={0} />
        </radialGradient>
      </defs>
      {children(W, uid)}
    </SvgStage>
  );
}

function Multimetr() {
  const scene = useScene();
  const zRaw = String(useSceneValue("zakres", "v20"));
  const z: Zakres = POZYCJE.some((p) => p.id === zRaw) ? (zRaw as Zakres) : "v20";
  const gn = String(useSceneValue("gniazdo", "voma")) === "10a" ? "10a" : "voma";
  const pRaw = String(useSceneValue("pomiar", "bateria"));
  const p: Pomiar = pRaw === "zarowka" || pRaw === "przerwa" || pRaw === "opornik" ? pRaw : "bateria";
  const zam = !!useSceneValue("zamienione", false);
  const od = zmierz(z, gn, p, zam);
  const ruchomo = scene.motion > 0;
  const poz = POZYCJE.find((q) => q.id === z)!;
  const opis =
    `Miernik uniwersalny, zakres ${poz.napis}${poz.dc ? " prądu stałego" : ""}, czerwony przewód w gnieździe ${gn === "10a" ? "10A" : "VΩmA"}. ` +
    `Wyświetlacz: ${od.ekran || "pusty"} ${od.jedn}. ${od.komunikat.map((k) => k.t).join(" ")}`;
  return <Plansza opis={opis}>{(W, uid) => <MultimetrRysunek W={W} uid={uid} z={z} gn={gn} p={p} zam={zam} od={od} ruchomo={ruchomo} />}</Plansza>;
}

function MultimetrRysunek({ W, uid, z, gn, p, zam, od, ruchomo }: { W: number; uid: string; z: Zakres; gn: "voma" | "10a"; p: Pomiar; zam: boolean; od: Odczyt; ruchomo: boolean }) {
  const scene = useScene();
  const mo = Math.max(0, (W - 420) / 4);
  const MX = 8 + mo;
  const MW = 172;
  const mcx = MX + MW / 2;
  const mcy = 202;
  const ox = 190 + Math.max(0, (W - 420) * 0.6);
  const ow = W - 8 - ox;

  const idx = POZYCJE.findIndex((q) => q.id === z);
  const poz = POZYCJE[idx]!;
  const obroc = (k: number) => scene.setValue("zakres", POZYCJE[(idx + k + POZYCJE.length) % POZYCJE.length]!.id);
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const naKole = (kat: number, r: number): Pt => [mcx + r * Math.sin(rad(kat)), mcy - r * Math.cos(rad(kat))];

  const jy = 380;
  // kolejność gniazd jak w wielu szkolnych miernikach: 10A, COM, VΩmA – przewody schodzą w dół i nie zasłaniają podpisów
  const jx10 = MX + 30;
  const jxC = mcx;
  const jxV = MX + MW - 30;
  const jxR = gn === "10a" ? jx10 : jxV;

  /* ── obiekt i miejsca sond ── */
  let czerwona: { tip: Pt; d: Pt };
  let czarna: { tip: Pt; d: Pt };
  let rysunek: ReactNode;
  const halo = `mp-halo-${uid}`;
  if (p === "bateria") {
    const bx0 = ox + 92;
    const tPlus: Pt = [bx0 - 16, 182];
    const tMinus: Pt = [bx0 - 16, 248];
    const plusS = { tip: tPlus, d: [1, 0] as Pt };
    const minusS = { tip: tMinus, d: [1, 0] as Pt };
    czerwona = zam ? minusS : plusS;
    czarna = zam ? plusS : minusS;
    rysunek = (
      <g pointerEvents="none">
        <rect x={bx0} y={146} width={116} height={138} rx={12} fill="#2a2843" stroke={F.metal} strokeWidth={2} />
        <rect x={bx0 - 14} y={177} width={16} height={10} rx={2} fill={F.metal} />
        <rect x={bx0 - 14} y={243} width={16} height={10} rx={2} fill={F.metal} />
        <text x={bx0 + 16} y={182} dy="0.36em" fontSize={20} fontWeight={800} fill={F.plus} fontFamily={FONT}>
          +
        </text>
        <text x={bx0 + 16} y={248} dy="0.36em" fontSize={20} fontWeight={800} fill={F.minus} fontFamily={FONT}>
          −
        </text>
        <text x={bx0 + 70} y={208} textAnchor="middle" fontSize={FS_M} fill={F.muted} fontFamily={FONT}>
          bateria
        </text>
        <text x={bx0 + 70} y={234} textAnchor="middle" fontSize={20} fontWeight={700} fill={KOL.napiecie} fontFamily={FONT}>
          4,5 V
        </text>
      </g>
    );
  } else if (p === "opornik") {
    const cy = 226;
    const xa = ox + 52;
    const xb = ox + ow - 30;
    const c = (xa + xb) / 2;
    const A = { tip: [xa, cy + 6] as Pt, d: [0, -1] as Pt };
    const B = { tip: [xb, cy + 6] as Pt, d: [0, -1] as Pt };
    czerwona = zam ? B : A;
    czarna = zam ? A : B;
    rysunek = (
      <g pointerEvents="none">
        <line x1={xa} x2={xb} y1={cy} y2={cy} stroke={F.metal} strokeWidth={3} strokeLinecap="round" />
        <rect x={c - 36} y={cy - 13} width={72} height={26} rx={9} fill="#cdb894" />
        {/* paski 220 Ω ±5%: czerwony, czerwony, brązowy, złoty */}
        {[
          [-22, "#d8433c"],
          [-10, "#d8433c"],
          [2, "#7a4a2a"],
          [22, "#c9a640"],
        ].map(([dx, k]) => (
          <rect key={String(dx)} x={c + Number(dx) - 3} y={cy - 13} width={6} height={26} fill={String(k)} />
        ))}
        <text x={c} y={cy - 28} textAnchor="middle" fontSize={FS_M} fill={F.muted} fontFamily={FONT}>
          opornik
        </text>
      </g>
    );
  } else {
    const LX = ox + 70;
    const RX = ox + ow - 18;
    const yT = 150;
    const yB = 300;
    const yc = 225;
    const g1 = ox + 104;
    const g2 = ox + 152;
    const przerwa = p === "przerwa";
    if (przerwa) {
      const A = { tip: [g1, yB + 6] as Pt, d: [0, -1] as Pt };
      const B = { tip: [g2, yB + 6] as Pt, d: [0, -1] as Pt };
      czerwona = zam ? B : A;
      czarna = zam ? A : B;
    } else {
      const A = { tip: [LX - 5, yc - 40] as Pt, d: [1, 0] as Pt };
      const B = { tip: [LX - 5, yc + 40] as Pt, d: [1, 0] as Pt };
      czerwona = zam ? B : A;
      czarna = zam ? A : B;
    }
    rysunek = (
      <g pointerEvents="none">
        <path
          d={`M${RX} ${yc - 7} L${RX} ${yT} L${LX} ${yT} L${LX} ${yc - 18} M${LX} ${yc + 18} L${LX} ${yB} ${przerwa ? `L${g1} ${yB} M${g2} ${yB}` : ""} L${RX} ${yB} L${RX} ${yc + 7}`}
          fill="none"
          stroke={KOL.przewod}
          strokeWidth={2.8}
          strokeLinejoin="round"
        />
        {przerwa && (
          <>
            <circle cx={g1} cy={yB} r={4} fill={F.metal} />
            <circle cx={g2} cy={yB} r={4} fill={F.metal} />
          </>
        )}
        <Zarowka x={LX} y={yc} swieci={od.swieci} id={halo} />
        <line x1={RX - 15} x2={RX + 15} y1={yc - 7} y2={yc - 7} stroke={F.text} strokeWidth={2.6} />
        <line x1={RX - 7} x2={RX + 7} y1={yc + 7} y2={yc + 7} stroke={F.text} strokeWidth={5.5} />
        <text x={RX + 13} y={yc - 20} textAnchor="end" fontSize={18} fontWeight={800} fill={F.plus} fontFamily={FONT}>
          +
        </text>
        <text x={RX - 20} y={yc + 30} dy="0.36em" textAnchor="end" fontSize={FS_M} fontWeight={600} fill={KOL.napiecie} fontFamily={FONT}>
          4,5 V
        </text>
        <text x={LX + 26} y={yc} dy="0.36em" fontSize={FS_M} fill={F.muted} fontFamily={FONT}>
          żarówka
        </text>
      </g>
    );
  }

  const lcdTxt = od.ekran;
  const lcdKol = od.zwarcie ? KOL.awaria : KOL.energia;
  const rolaKol = od.rola === "woltomierz" ? KOL.napiecie : od.rola === "amperomierz" ? KOL.prad : od.rola === "omomierz" ? F.text : F.dim;

  return (
    <>
      {/* ── obudowa ── */}
      <rect x={MX} y={8} width={MW} height={424} rx={20} fill="#1b1a31" stroke={F.metal} strokeOpacity={0.45} strokeWidth={1.6} pointerEvents="none" />

      <SvgPart id="wyswietlacz" anchor={[MX + MW - 14, 22]}>
        <rect x={MX + 12} y={22} width={MW - 24} height={66} rx={9} fill="#0e1712" stroke={F.line} />
        <text x={MX + MW - 46} y={56} dy="0.36em" textAnchor="end" fontSize={32} fontWeight={700} fill={lcdKol} fontFamily={MONO} pointerEvents="none">
          {lcdTxt}
        </text>
        {od.jedn === "V⎓" ? (
          <NapisDC x={MX + MW - 31} y={64} t="V" dc rozmiar={FS_M} kolor={lcdKol} waga={600} />
        ) : (
          <text x={MX + MW - 41} y={64} dy="0.36em" fontSize={FS_M} fontWeight={600} fill={lcdKol} fontFamily={FONT} pointerEvents="none">
            {od.jedn}
          </text>
        )}
        <text x={mcx} y={112} textAnchor="middle" fontSize={FS} fontWeight={700} fill={rolaKol} fontFamily={FONT} pointerEvents="none">
          {od.rola === "wyłączony" ? "wyłączony" : `= ${od.rola}`}
        </text>
      </SvgPart>

      <SvgPart id="pokretlo" anchor={[MX + MW - 16, 140]}>
        {GRUPY.map((g) => {
          const [x, y] = naKole(g.kat, 60);
          return <NapisDC key={g.napis} x={x} y={y} t={g.napis} dc={g.dc} rozmiar={FS} kolor={g.kolor} />;
        })}
        {POZYCJE.map((q) => {
          const [xa, ya] = naKole(q.kat, 39);
          const [xb, yb] = naKole(q.kat, 46);
          return <line key={q.id} x1={xa} y1={ya} x2={xb} y2={yb} stroke={q.id === z ? KOL.energia : F.dim} strokeWidth={q.id === z ? 3 : 2} strokeLinecap="round" pointerEvents="none" />;
        })}
        <g
          className="g1-btn"
          role="button"
          tabIndex={0}
          aria-label="Przekręć pokrętło o jedną pozycję"
          style={{ cursor: "pointer", outline: "none" }}
          onClick={(e) => {
            e.stopPropagation();
            obroc(1);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              obroc(1);
            }
          }}
        >
          <circle cx={mcx} cy={mcy} r={34} fill="#26253f" stroke={F.metal} strokeWidth={2} />
          <g style={{ transform: `rotate(${poz.kat}deg)`, transformOrigin: `${mcx}px ${mcy}px`, transition: ruchomo ? "transform 0.35s ease" : "none" }}>
            <rect x={mcx - 7} y={mcy - 33} width={14} height={66} rx={7} fill="#34334f" stroke={F.metal} strokeOpacity={0.5} />
            <line x1={mcx} y1={mcy - 30} x2={mcx} y2={mcy - 14} stroke={KOL.energia} strokeWidth={3.4} strokeLinecap="round" />
          </g>
        </g>
        <Przycisk x={MX + 8} y={262} w={38} h={42} label="◀" aria="Pokrętło o pozycję w lewo" onClick={() => obroc(-1)} rozmiar={16} />
        <Przycisk x={MX + MW - 46} y={262} w={38} h={42} label="▶" aria="Pokrętło o pozycję w prawo" onClick={() => obroc(1)} rozmiar={16} />
        <NapisDC x={mcx} y={283} t={poz.napis} dc={poz.dc} rozmiar={16.5} kolor={F.text} />
      </SvgPart>

      <SvgPart id="gniazda" anchor={[MX + MW - 12, 326]}>
        {(
          [
            ["10a", jx10, "10A"],
            ["voma", jxV, "VΩmA"],
          ] as const
        ).map(([id, x, t]) => (
          <g
            key={id}
            className="g1-btn"
            role="button"
            tabIndex={0}
            aria-label={`Przełóż czerwony przewód do gniazda ${t}`}
            style={{ cursor: "pointer", outline: "none" }}
            onClick={(e) => {
              e.stopPropagation();
              scene.setValue("gniazdo", id);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                scene.setValue("gniazdo", id);
              }
            }}
          >
            <rect x={x - 26} y={jy - 46} width={52} height={66} rx={12} fill={gn === id ? "#e5536a" : F.text} fillOpacity={gn === id ? 0.12 : 0.03} stroke={gn === id ? "#e5536a" : F.line} />
            <circle cx={x} cy={jy} r={11} fill={KOL.tlo} stroke="#e5536a" strokeWidth={2.6} />
            <text x={x} y={jy - 22} textAnchor="middle" fontSize={FS_M} fontWeight={650} fill={gn === id ? F.text : F.muted} fontFamily={FONT} pointerEvents="none">
              {t}
            </text>
          </g>
        ))}
        <circle cx={jxC} cy={jy} r={11} fill={KOL.tlo} stroke="#8f8da8" strokeWidth={2.6} pointerEvents="none" />
        <text x={jxC} y={jy - 22} textAnchor="middle" fontSize={FS_M} fontWeight={650} fill={F.text} fontFamily={FONT} pointerEvents="none">
          COM
        </text>
      </SvgPart>

      <SvgPart id="obiekt" anchor={[ox + ow - 14, 128]}>
        <rect x={ox + 10} y={124} width={ow - 10} height={196} fill="transparent" />
        {rysunek}
      </SvgPart>

      <SvgPart id="sondy" anchor={[MX + MW + 6, 404]}>
        <Sonda jx={jxC} jy={jy} tip={czarna.tip} d={czarna.d} kolor="#17161f" czarna alarm={od.zwarcie} />
        <Sonda jx={jxR} jy={jy} tip={czerwona.tip} d={czerwona.d} kolor="#e5536a" alarm={od.zwarcie} />
      </SvgPart>

      <SvgPart id="komunikat" anchor={[ox + ow - 14, 20]}>
        <rect x={ox + 4} y={8} width={ow - 4} height={96} fill="transparent" />
        {od.komunikat.map((l, i) => (
          <text key={i} x={ox + 10} y={30 + i * 23} fontSize={FS_M} fontWeight={l.b ? 700 : 500} fill={l.k} fontFamily={FONT} pointerEvents="none">
            {l.t}
          </text>
        ))}
      </SvgPart>
    </>
  );
}

/* ───────────────────────── tryb: próbnik ───────────────────────── */

const C_L = "#d59b68"; // żyła fazowa: brązowa (jak w rozdzielnicy)
const C_N = "#4aa8ff"; // neutralna: niebieska
const C_PE = "#d8d04c"; // ochronna: żółto-zielona
const C_PE2 = "#3fae5a";
const NEON = "#ff9a4a";
const R_PROBNIKA = 1e6; // [Ω]
const U_FAZY = 230; // [V]

function Probnik() {
  const scene = useScene();
  const sRaw = String(useSceneValue("styk", "L"));
  const styk = sRaw === "N" || sRaw === "PE" ? sRaw : "L";
  const palec = !!useSceneValue("palec", true);
  const sprawny = !!useSceneValue("sprawny", true);
  const ruchomo = scene.motion > 0;
  const plynie = styk === "L" && palec && sprawny;
  const I = plynie ? U_FAZY / R_PROBNIKA : 0;

  const YS = { L: 152, N: 206, PE: 260 } as const;
  const P = YS[styk];
  const dy = P - YS.N;

  let komunikat: { t: string; k: string; b?: boolean }[];
  if (!sprawny && styk === "L")
    komunikat = [
      { t: "Uszkodzony próbnik: nie świeci nawet na L!", k: KOL.awaria, b: true },
      { t: "Dlatego test na znanym gniazdku PRZED i PO.", k: F.muted },
    ];
  else if (!sprawny)
    komunikat = [
      { t: "Zgaszona neonówka niczego nie dowodzi:", k: KOL.awaria, b: true },
      { t: "próbnik bywa uszkodzony – test PRZED i PO.", k: F.muted },
    ];
  else if (styk === "L" && !palec)
    komunikat = [
      { t: "Grot na fazie L, ale neonówka nie świeci:", k: F.text, b: true },
      { t: "bez palca na blaszce obwód jest otwarty.", k: F.muted },
    ];
  else if (styk === "L")
    komunikat = [
      { t: "Faza L: neonówka świeci.", k: NEON, b: true },
      { t: "Prąd płynie przez opornik i neonówkę, potem", k: F.muted },
      { t: "przez ciało do ziemi – ale jest znikomy.", k: F.muted },
    ];
  else if (styk === "N")
    komunikat = [
      { t: "Przewód N: potencjał bliski ziemi.", k: F.text, b: true },
      { t: "Brak napięcia względem ziemi – nie świeci.", k: F.muted },
    ];
  else
    komunikat = [
      { t: "Bolec PE jest uziemiony – nie świeci.", k: F.text, b: true },
      { t: "Gdyby zaświeciła – groźna awaria instalacji!", k: KOL.awaria },
    ];

  const opis = `Próbnik napięcia: grot na przewodzie ${styk}, ${palec ? "palec na blaszce" : "bez palca na blaszce"}${sprawny ? "" : ", próbnik uszkodzony"}. ${komunikat.map((k) => k.t).join(" ")}`;
  return <Plansza opis={opis}>{(W) => <ProbnikRysunek W={W} styk={styk} palec={palec} sprawny={sprawny} plynie={plynie} I={I} P={P} dy={dy} komunikat={komunikat} ruchomo={ruchomo} />}</Plansza>;
}

function ProbnikRysunek({ W, styk, palec, sprawny, plynie, I, P, dy, komunikat, ruchomo }: { W: number; styk: "L" | "N" | "PE"; palec: boolean; sprawny: boolean; plynie: boolean; I: number; P: number; dy: number; komunikat: { t: string; k: string; b?: boolean }[]; ruchomo: boolean }) {
  const YS = { L: 152, N: 206, PE: 260 } as const;
  const po = Math.max(0, (W - 420) / 2);
  const X0 = po;
  /* ── skala prądu (logarytmiczna, mA) ── */
  const SX0 = 34 + po;
  const SX1 = W - 30 - po;
  const xs = (mA: number) => SX0 + ((Math.log10(mA) + 1) / 3) * (SX1 - SX0);
  const SY = 384;

  const fX = (x: number) => X0 + x; // współrzędne próbnika liczone dla szerokości 420

  return (
    <>
      <SvgPart id="komunikat" anchor={[W - 24 - po, 22]}>
        <rect x={po + 6} y={6} width={W - 12 - 2 * po} height={78} fill="transparent" />
        {komunikat.map((l, i) => (
          <text key={i} x={po + 14} y={28 + i * 23} fontSize={FS_M} fontWeight={l.b ? 700 : 500} fill={l.k} fontFamily={FONT} pointerEvents="none">
            {l.t}
          </text>
        ))}
      </SvgPart>

      {/* ── przewody w gniazdku ── */}
      <SvgPart id="gniazdko" anchor={[fX(12), 120]}>
        <rect x={fX(10)} y={122} width={56} height={170} rx={10} fill="#1d1c33" stroke={F.line} />
        <text x={fX(38)} y={114} textAnchor="middle" fontSize={FS_M} fill={F.muted} fontFamily={FONT}>
          gniazdko
        </text>
        {(
          [
            ["L", C_L],
            ["N", C_N],
            ["PE", C_PE],
          ] as const
        ).map(([s, k]) => (
          <g key={s} pointerEvents="none">
            <line x1={fX(10)} x2={fX(48)} y1={YS[s]} y2={YS[s]} stroke={k} strokeWidth={7} />
            {s === "PE" && <line x1={fX(10)} x2={fX(48)} y1={YS[s]} y2={YS[s]} stroke={C_PE2} strokeWidth={7} strokeDasharray="6 6" />}
            <rect x={fX(48)} y={YS[s] - 10} width={9} height={20} rx={2} fill={F.metal} />
            <text x={fX(28)} y={YS[s] - 14} textAnchor="middle" fontSize={FS_M} fontWeight={800} fill={k} fontFamily={FONT}>
              {s}
            </text>
          </g>
        ))}
      </SvgPart>

      {/* ── uziemienie i droga przez ciało ── */}
      <SvgPart id="cialo" anchor={[fX(404), 262]}>
        <path d={`M${fX(384)} ${P + 12} L${fX(384)} 292`} stroke={plynie ? KOL.energia : F.dim} strokeWidth={plynie ? 2.4 : 1.6} strokeDasharray="5 5" fill="none" />
        <g stroke={F.muted} strokeWidth={2.2} strokeLinecap="round">
          <line x1={fX(370)} x2={fX(398)} y1={294} y2={294} />
          <line x1={fX(375)} x2={fX(393)} y1={300} y2={300} />
          <line x1={fX(380)} x2={fX(388)} y1={306} y2={306} />
        </g>
        <text x={fX(364)} y={300} dy="0.36em" textAnchor="end" fontSize={FS_M} fill={plynie ? KOL.energia : F.dim} fontFamily={FONT}>
          {plynie ? "przez ciało do ziemi" : "ziemia"}
        </text>
      </SvgPart>

      {/* ── próbnik: przesuwa się do wybranego przewodu ── */}
      <g transform={`translate(0 ${dy})`}>
        {(() => {
          const y = YS.N;
          return (
            <>
              {/* oś przewodzenia (podświetlona, gdy płynie prąd) */}
              <line x1={fX(58)} x2={fX(348)} y1={y} y2={y} stroke={plynie ? KOL.energia : F.dim} strokeWidth={plynie ? 2.6 : 1.6} opacity={plynie ? 0.9 : 0.6} pointerEvents="none" />

              <SvgPart id="grot" anchor={[fX(64), y]}>
                <line x1={fX(57)} x2={fX(126)} y1={y} y2={y} stroke={F.metal} strokeWidth={4.5} strokeLinecap="round" />
                <rect x={fX(70)} y={y - 7} width={56} height={14} rx={4} fill="#3b3a55" stroke={F.metal} strokeOpacity={0.4} />
                <text x={fX(98)} y={y + 30} textAnchor="middle" fontSize={FS_M} fill={F.muted} fontFamily={FONT}>
                  grot
                </text>
              </SvgPart>

              {/* przezroczysta rękojeść */}
              <rect x={fX(124)} y={y - 21} width={224} height={42} rx={13} fill={KOL.szklo} fillOpacity={0.55} stroke={F.metal} strokeOpacity={0.55} strokeWidth={1.6} pointerEvents="none" />

              <SvgPart id="opornik" anchor={[fX(171), y]}>
                <rect x={fX(136)} y={y - 9} width={70} height={18} rx={6} fill="#cdb894" />
                {/* paski 1 MΩ: brązowy, czarny, zielony, złoty */}
                {[
                  [148, "#7a4a2a"],
                  [160, "#1c1b22"],
                  [172, "#3f9f55"],
                  [194, "#c9a640"],
                ].map(([x, k]) => (
                  <rect key={String(x)} x={fX(Number(x))} y={y - 9} width={6} height={18} fill={String(k)} />
                ))}
                <text x={fX(156)} y={y - 30} textAnchor="middle" fontSize={FS_M} fontWeight={600} fill={F.text} fontFamily={FONT}>
                  opornik 1 MΩ
                </text>
              </SvgPart>

              <SvgPart id="neonowka" anchor={[fX(249), y]}>
                {plynie && <rect x={fX(212)} y={y - 18} width={74} height={36} rx={18} fill={NEON} opacity={0.28} />}
                <rect x={fX(218)} y={y - 11} width={62} height={22} rx={11} fill={plynie ? NEON : "#2b2a44"} fillOpacity={plynie ? 0.55 : 1} stroke={F.metal} strokeWidth={1.6} />
                <rect x={fX(226)} y={y - 3} width={20} height={6} rx={2} fill={plynie ? "#ffe0bf" : F.metal} />
                <rect x={fX(252)} y={y - 3} width={20} height={6} rx={2} fill={plynie ? "#ffe0bf" : F.metal} />
                {!sprawny && <path d={`M${fX(238)} ${y - 11} l6 8 l-5 5 l7 9`} stroke={KOL.awaria} strokeWidth={2.2} fill="none" strokeLinejoin="round" />}
                <text x={fX(263)} y={y - 30} textAnchor="middle" fontSize={FS_M} fontWeight={600} fill={plynie ? NEON : F.text} fontFamily={FONT}>
                  neonówka
                </text>
              </SvgPart>

              <SvgPart id="sprezynka" anchor={[fX(306), y + 6]}>
                <path d={`M${fX(284)} ${y} ${Array.from({ length: 8 }, (_, k) => `L${fX(289 + k * 6)} ${y + (k % 2 ? 7 : -7)}`).join(" ")} L${fX(338)} ${y}`} stroke={F.metal} strokeWidth={2} fill="none" strokeLinejoin="round" />
                <text x={fX(311)} y={y + 34} textAnchor="middle" fontSize={FS_M} fill={F.muted} fontFamily={FONT}>
                  sprężynka
                </text>
              </SvgPart>

              <SvgPart id="blaszka" anchor={[fX(354), y - 26]}>
                <rect x={fX(344)} y={y - 15} width={12} height={30} rx={3} fill={F.metal} />
                <text x={fX(338)} y={y - 30} textAnchor="middle" fontSize={FS_M} fill={F.muted} fontFamily={FONT}>
                  blaszka
                </text>
              </SvgPart>

              {/* palec – część „cialo” (znacznik ma już przewód do ziemi) */}
              <SvgPart id="cialo">
                <g style={{ transform: `translateX(${palec ? 0 : 11}px)`, transition: ruchomo ? "transform 0.3s ease" : "none" }}>
                  <rect x={fX(358)} y={y - 12} width={46} height={24} rx={12} fill="#3a3854" stroke="#cfc6dc" strokeWidth={1.6} />
                  <path d={`M${fX(362)} ${y - 7} q7 -1 8 7 q-1 8 -8 7`} stroke="#cfc6dc" strokeWidth={1.3} fill="none" />
                </g>
                <text x={fX(390)} y={y - 30} textAnchor="middle" fontSize={FS_M} fill={F.muted} fontFamily={FONT} pointerEvents="none">
                  palec
                </text>
              </SvgPart>
            </>
          );
        })()}
      </g>

      {/* ── rachunek i skala prądu ── */}
      <SvgPart id="rachunek" anchor={[W - 24 - po, 330]}>
        <rect x={po + 6} y={316} width={W - 12 - 2 * po} height={108} fill="transparent" />
        <text x={po + 14} y={332} fontSize={FS_M} fontWeight={600} fill={F.text} fontFamily={FONT} pointerEvents="none">
          {plynie ? "I = U : R = 230 V : 1 000 000 Ω" : styk === "L" ? (sprawny ? "palec nie dotyka blaszki – obwód otwarty" : "pęknięta neonówka – obwód przerwany") : styk === "N" ? "U między N a ziemią ≈ 0 V" : "U między PE a ziemią = 0 V"}
        </text>
        <text x={po + 14} y={355} fontSize={FS} fontWeight={700} fill={plynie ? KOL.energia : F.muted} fontFamily={FONT} pointerEvents="none">
          {plynie ? `I ≈ 0,00023 A = ${fmt(I * 1000, 2)} mA` : "I = 0 – neonówka nie świeci"}
        </text>
        <g pointerEvents="none">
          <line x1={SX0} x2={SX1} y1={SY} y2={SY} stroke={F.muted} strokeWidth={1.6} />
          {[0.1, 1, 10, 100].map((v) => (
            <g key={v}>
              <line x1={xs(v)} x2={xs(v)} y1={SY - 5} y2={SY + 5} stroke={F.muted} strokeWidth={1.6} />
              <text x={v === 100 ? xs(v) + 14 : xs(v)} y={SY + 22} textAnchor={v === 100 ? "end" : "middle"} fontSize={FS_M} fill={F.muted} fontFamily={FONT}>
                {v === 100 ? "100 mA" : fmt(v, v < 1 ? 1 : 0)}
              </text>
            </g>
          ))}
          <circle cx={xs(1)} cy={SY} r={5} fill={KOL.napiecie} />
          <text x={xs(1) + 8} y={SY - 9} fontSize={FS_M} fill={KOL.napiecie} fontFamily={FONT}>
            mrowienie
          </text>
          <circle cx={xs(30)} cy={SY} r={5} fill={KOL.awaria} />
          <text x={xs(30)} y={SY - 9} textAnchor="middle" fontSize={FS_M} fill={KOL.awaria} fontFamily={FONT}>
            RCD 30 mA
          </text>
          {plynie && (
            <>
              <circle cx={xs(I * 1000)} cy={SY} r={6.5} fill={KOL.energia} stroke={KOL.tlo} strokeWidth={2} />
              <text x={xs(I * 1000) - 6} y={SY - 9} textAnchor="end" fontSize={FS_M} fontWeight={700} fill={KOL.energia} fontFamily={FONT}>
                {`${fmt(I * 1000, 2)} mA`}
              </text>
            </>
          )}
        </g>
      </SvgPart>
      <text x={W / 2} y={434} textAnchor="middle" fontSize={FS_M} fill={F.dim} fontFamily={FONT} pointerEvents="none">
        Gniazdek 230 V nie sprawdzaj samodzielnie.
      </text>
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function MultimetrIProbnik() {
  const tryb = String(useSceneValue("tryb", "multimetr")) === "probnik" ? "probnik" : "multimetr";
  return tryb === "probnik" ? <Probnik /> : <Multimetr />;
}
