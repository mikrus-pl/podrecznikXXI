/**
 * Cykl rozwojowy pasożyta (2D, SVG) – trzy pasożyty z lekcji `pasozyty-wewnetrzne-i-profilaktyka`:
 *   tasiemiec nieuzbrojony – człowiek (żywiciel ostateczny, dorosły w jelicie cienkim) → człony z jajami w kale →
 *                            jaja na trawie → krowa (żywiciel pośredni, wągry w mięśniach) → surowa lub niedogotowana
 *                            wołowina → człowiek;
 *   owsik ludzki          – człowiek (jelito grube) → nocą jaja na skórze → przez ręce (drapanie, paznokcie) albo
 *                            przez pościel, ręczniki, klamki → do ust (także samozakażenie) → jelito; bez żywiciela pośredniego;
 *   glista ludzka         – człowiek (jelito cienkie) → jaja z kałem → gleba (jaja przetrwają lata) → do ust przez
 *                            niemyte warzywa, zanieczyszczoną wodę albo brudne ręce → larwy wędrują z krwią do płuc
 *                            (kaszel), po połknięciu wracają do jelita; bez żywiciela pośredniego.
 * Przycisk „Odtwórz cykl” (start / pauza / dalej / jeszcze raz) puszcza różowe jaja, wągry i larwy po strzałkach.
 * Przełączniki ochrony (u dołu) – nawyki z lekcji – stawiają limonkową blokadę w tym miejscu cyklu, w którym działają;
 * jajo zatrzymane na blokadzie szarzeje. Cykl jest przerwany, gdy zablokowane są wszystkie drogi danego etapu.
 * Rysunki są schematyczne, stadia pasożyta – ogromnie powiększone (umownie). Przy ograniczeniu ruchu – od razu stan końcowy.
 *
 * Elementy (id → YAML `parts`): "jelito" (człowiek – żywiciel ostateczny), "jaja" (jaja opuszczają organizm),
 *   "srodowisko" (trawa / gleba), "zywiciel-posredni" (krowa – tylko tasiemiec), "droga" (jak jaja lub wągry
 *   trafiają do ust), "wedrowka" (wędrówka larw – tylko glista), "ochrona" (przełączniki ochrony).
 *   Wybranie elementu istniejącego tylko u jednego pasożyta (tryb „Odkrywaj”) samo przełącza rysunek.
 * Stan (`controls` / `state` / `params`):
 *   pasozyt ("tasiemiec") – "tasiemiec" | "owsik" | "glista",
 *   ochrona ([])          – włączone blokady (lista albo napis z przecinkami); uczeń przełącza je w scenie, krok
 *                           przewodnika ustawia je na nowo. Identyfikatory: tasiemiec "kontrola", "gotowanie";
 *                           owsik "leczenie", "mycie-rak", "pranie"; glista "warzywa", "woda", "rece-ziemia",
 *   bariery (true)        – czy pokazać przełączniki ochrony (false: zamiast nich – kto jest żywicielem),
 *   koniec  (false)       – stan końcowy bez animacji (dla kroków przewodnika).
 */
import { useState, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT } from "./svg-wspolne";
import { Guzik, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import {
  CP,
  Czlony,
  Czlowiek,
  Gleba,
  JajaKupka,
  Krowa,
  Mieso,
  Pluca,
  Posciel,
  Reka,
  SkoraNoca,
  Stadium,
  Strzalka,
  Trawa,
  Usta,
  Warzywa,
  Woda,
  luk,
  naLamanej,
  type Pt,
} from "./cykl-pasozyta-wspolne";

type PasozytId = "tasiemiec" | "owsik" | "glista";
type Forma = "jajo" | "wagier" | "larwa";
type Linie = [string, string];

interface Tor {
  pts: Pt[];
  /** blokada na tej drodze: id ochrony i miejsce (ułamek drogi) */
  bariera?: { id: string; at: number };
}
interface Odcinek {
  tory: Tor[];
  forma: Forma;
  /** opis w trakcie odtwarzania */
  opis: Linie;
  /** napis, gdy zablokowane są wszystkie drogi tego odcinka */
  stop?: Linie;
}
interface Stacja {
  id: string;
  ikona: ReactElement;
  /** podpis: punkt pierwszej linii, druga linia 24 j. niżej */
  lx: number;
  ly: number;
  linie: string[];
  /** wyrównanie podpisu (domyślnie do środka) */
  kotwica?: "start" | "middle";
  /** znacznik w trybie „Odkrywaj” (bez – element bez własnego numeru, np. usta jako część drogi) */
  anchor?: Pt;
  /** obszar kliknięcia */
  box: [number, number, number, number];
}
interface Ochrona {
  id: string;
  label: string;
  opis: Linie;
}
interface Pasozyt {
  stacje: Stacja[];
  odcinki: Odcinek[];
  ochrona: Ochrona[];
  zywiciele: string;
  zamkniety: Linie;
}

const PASOZYTY: Record<PasozytId, Pasozyt> = {
  tasiemiec: {
    zywiciele: "żywiciel ostateczny: człowiek · pośredni: krowa",
    zamkniety: ["Cykl zamknięty: z wągra w jelicie", "wyrasta nowy tasiemiec."],
    stacje: [
      { id: "jelito", ikona: <Czlowiek x={300} y={86} jelito="cienkie" pasozyt="tasiemiec" />, lx: 338, ly: 66, kotwica: "start", linie: ["człowiek: tasiemiec", "w jelicie cienkim"], anchor: [256, 46], box: [230, 26, 330, 112] },
      { id: "jaja", ikona: <Czlony x={500} y={200} />, lx: 490, ly: 246, linie: ["człony z jajami", "wychodzą z kałem"], anchor: [548, 172], box: [400, 170, 196, 110] },
      { id: "srodowisko", ikona: <Trawa x={452} y={362} />, lx: 452, ly: 412, linie: ["jaja na trawie", "pastwiska"], anchor: [520, 344], box: [380, 326, 150, 120] },
      { id: "zywiciel-posredni", ikona: <Krowa x={186} y={364} />, lx: 176, ly: 420, linie: ["krowa: wągry w mięśniach", "żywiciel pośredni"], anchor: [100, 338], box: [40, 310, 280, 140] },
      { id: "droga", ikona: <Mieso x={96} y={208} />, lx: 96, ly: 250, linie: ["surowa wołowina", "z wągrami"], anchor: [40, 186], box: [8, 180, 180, 104] },
    ],
    odcinki: [
      { tory: [{ pts: luk([334, 116], [470, 110], [494, 172]) }], forma: "jajo", opis: ["Dojrzałe człony pełne jaj odrywają", "się i wychodzą z kałem."] },
      { tory: [{ pts: luk([498, 284], [486, 316], [466, 334]) }], forma: "jajo", opis: ["Jaja trafiają na trawę", "pastwiska."] },
      { tory: [{ pts: luk([388, 368], [320, 372], [262, 366]) }], forma: "jajo", opis: ["Krowa zjada trawę z jajami –", "w mięśniach rozwijają się wągry."] },
      {
        tory: [{ pts: luk([118, 330], [70, 318], [86, 284]), bariera: { id: "kontrola", at: 0.5 } }],
        forma: "wagier",
        opis: ["Mięso z wągrami może trafić", "do sprzedaży."],
      },
      {
        tory: [{ pts: luk([112, 182], [150, 96], [252, 86]), bariera: { id: "gotowanie", at: 0.42 } }],
        forma: "wagier",
        opis: ["Surowe lub niedogotowane mięso –", "wągier trafia do jelita."],
      },
    ],
    ochrona: [
      { id: "kontrola", label: "badane mięso", opis: ["Kontrola weterynaryjna: mięsa", "z wągrami nie ma w sprzedaży."] },
      { id: "gotowanie", label: "dobre gotowanie", opis: ["Gotowanie, pieczenie, smażenie", "zabija wągry – cykl przerwany."] },
    ],
  },
  owsik: {
    zywiciele: "tylko człowiek – bez żywiciela pośredniego",
    zamkniety: ["Cykl zamknięty: połknięte jaja", "dają nowe owsiki w jelicie."],
    stacje: [
      { id: "jelito", ikona: <Czlowiek x={300} y={86} jelito="grube" pasozyt="owsik" />, lx: 338, ly: 66, kotwica: "start", linie: ["człowiek: owsiki", "w jelicie grubym"], anchor: [256, 46], box: [230, 26, 330, 112] },
      { id: "jaja", ikona: <SkoraNoca x={486} y={206} />, lx: 480, ly: 252, linie: ["nocą: jaja na skórze", "i świąd"], anchor: [546, 172], box: [380, 160, 216, 110] },
      { id: "droga", ikona: <Reka x={306} y={276} />, lx: 306, ly: 326, linie: ["ręce, paznokcie"], anchor: [360, 250], box: [220, 236, 180, 100] },
      { id: "srodowisko", ikona: <Posciel x={300} y={392} />, lx: 300, ly: 438, linie: ["pościel, ręczniki, klamki"], anchor: [380, 370], box: [160, 356, 280, 90] },
      { id: "usta", ikona: <Usta x={100} y={200} />, lx: 100, ly: 254, linie: ["do ust"], box: [40, 166, 120, 100] },
    ],
    odcinki: [
      {
        tory: [{ pts: luk([334, 116], [470, 110], [490, 164]), bariera: { id: "leczenie", at: 0.25 } }],
        forma: "jajo",
        opis: ["Nocą samica wypełza i składa", "tysiące jaj na skórze."],
      },
      {
        tory: [
          { pts: [...luk([424, 296], [380, 290], [340, 282], 8), ...luk([272, 272], [200, 262], [134, 218], 10)], bariera: { id: "mycie-rak", at: 0.7 } },
          {
            pts: [...luk([490, 292], [484, 392], [362, 396], 10), ...luk([240, 400], [40, 400], [44, 252], 12), ...luk([44, 246], [46, 214], [70, 206], 6)],
            bariera: { id: "pranie", at: 0.24 },
          },
        ],
        forma: "jajo",
        opis: ["Drapanie: jaja pod paznokciami;", "lekkie jaja osiadają na pościeli."],
        stop: ["Czyste ręce i wyprana pościel –", "jaja nie trafiają do ust."],
      },
      { tory: [{ pts: luk([118, 172], [150, 96], [252, 86]) }], forma: "larwa", opis: ["Połknięte jaja – w jelicie", "wylęgają się nowe owsiki."] },
    ],
    ochrona: [
      { id: "leczenie", label: "leczenie rodziny", opis: ["Leki dla całej rodziny usuwają", "owsiki z jelita – cykl przerwany."] },
      { id: "mycie-rak", label: "mycie rąk", opis: ["Mycie rąk i krótkie paznokcie", "zatrzymują jaja z rąk."] },
      { id: "pranie", label: "pranie pościeli", opis: ["Pranie w wysokiej temperaturze", "niszczy jaja na pościeli."] },
    ],
  },
  glista: {
    zywiciele: "tylko człowiek – bez żywiciela pośredniego",
    zamkniety: ["Cykl zamknięty: larwy po wędrówce", "dorastają w jelicie."],
    stacje: [
      { id: "jelito", ikona: <Czlowiek x={300} y={86} jelito="cienkie" pasozyt="glista" />, lx: 338, ly: 66, kotwica: "start", linie: ["człowiek: glisty", "w jelicie cienkim"], anchor: [256, 46], box: [230, 26, 330, 112] },
      { id: "jaja", ikona: <JajaKupka x={500} y={178} />, lx: 500, ly: 226, linie: ["do 200 tys. jaj", "dziennie – z kałem"], anchor: [548, 156], box: [404, 150, 192, 110] },
      { id: "srodowisko", ikona: <Gleba x={508} y={364} />, lx: 508, ly: 412, linie: ["jaja w glebie", "przetrwają lata"], anchor: [560, 336], box: [430, 330, 166, 116] },
      {
        id: "droga",
        ikona: (
          <g>
            <Warzywa x={306} y={232} />
            <Txt x={306} y={274}>niemyte warzywa</Txt>
            <Woda x={306} y={318} />
            <Txt x={306} y={360}>brudna woda</Txt>
            <Reka x={306} y={400} />
            <Txt x={306} y={442}>brudne ręce</Txt>
          </g>
        ),
        lx: 306,
        ly: 274,
        linie: [],
        anchor: [358, 206],
        box: [210, 200, 200, 250],
      },
      { id: "usta", ikona: <Usta x={96} y={336} />, lx: 96, ly: 390, linie: ["połknięcie", "jaj"], box: [20, 300, 150, 110] },
      { id: "wedrowka", ikona: <Pluca x={70} y={178} />, lx: 108, ly: 172, kotwica: "start", linie: ["larwy: krew,", "płuca, kaszel"], anchor: [28, 140], box: [10, 136, 236, 76] },
    ],
    odcinki: [
      { tory: [{ pts: luk([334, 116], [468, 110], [488, 148]) }], forma: "jajo", opis: ["Samica składa nawet 200 tys. jaj", "dziennie – wychodzą z kałem."] },
      { tory: [{ pts: luk([506, 262], [512, 300], [508, 334]) }], forma: "jajo", opis: ["Jaja trafiają do gleby, np. z pól", "nawożonych odchodami."] },
      {
        tory: [
          { pts: [...luk([448, 352], [400, 250], [338, 232], 8), ...luk([272, 232], [160, 250], [118, 314], 10)], bariera: { id: "warzywa", at: 0.6 } },
          { pts: [...luk([446, 362], [390, 322], [334, 318], 8), ...luk([278, 318], [180, 318], [124, 332], 10)], bariera: { id: "woda", at: 0.6 } },
          { pts: [...luk([448, 374], [400, 404], [336, 404], 8), ...luk([272, 404], [170, 400], [118, 356], 10)], bariera: { id: "rece-ziemia", at: 0.6 } },
        ],
        forma: "jajo",
        opis: ["Jaja trafiają do ust z warzywami,", "z wodą albo z brudnymi rękami."],
        stop: ["Myte warzywa, czysta woda i ręce –", "jaja nie trafiają do ust."],
      },
      { tory: [{ pts: luk([70, 304], [36, 258], [60, 212]) }], forma: "larwa", opis: ["W jelicie wylęgają się larwy", "i wędrują z krwią do płuc."] },
      { tory: [{ pts: luk([86, 142], [130, 84], [252, 84]) }], forma: "larwa", opis: ["Odkrztuszone i połknięte wracają", "do jelita i dorastają."] },
    ],
    ochrona: [
      { id: "warzywa", label: "mycie warzyw", opis: ["Mycie warzyw i owoców", "spłukuje jaja."] },
      { id: "woda", label: "czysta woda", opis: ["Czysta, bezpieczna woda", "nie niesie jaj."] },
      { id: "rece-ziemia", label: "mycie rąk", opis: ["Mycie rąk po kontakcie", "z ziemią zatrzymuje jaja."] },
    ],
  },
};

const T = 8; // czas całego cyklu (s)
const IDS: readonly PasozytId[] = ["tasiemiec", "owsik", "glista"];

function lista(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(String);
  if (typeof v === "string") return v.split(",").map((s) => s.trim()).filter(Boolean);
  return [];
}

function Txt({ x, y, children, size = 22, color = B.text, weight = 400, anchor = "middle" }: { x: number; y: number; children: string; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={anchor} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

function Chip({ x, y, w, label, on, onClick }: { x: number; y: number; w: number; label: string; on: boolean; onClick: () => void }) {
  const h = 54;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={on}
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
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={on ? B.accent : "transparent"} fillOpacity={on ? 0.2 : 0} stroke={on ? B.accent : B.dim} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + 7} textAnchor="middle" fontSize={21} fontWeight={on ? 700 : 500} fill={on ? B.accent : B.muted} fontFamily={FONT} pointerEvents="none">
        {on && (label.length + 2) * 11 + 16 < w ? `✓ ${label}` : label}
      </text>
    </g>
  );
}

/** Blokada na drodze – limonkowy „szlaban”. */
function Blokada({ p, kier }: { p: Pt; kier: number }) {
  return (
    <g transform={`translate(${p[0]} ${p[1]}) rotate(${kier})`} pointerEvents="none">
      <circle r={15} fill="#1b1a24" stroke={B.accent} strokeWidth={3} />
      <line x1={0} y1={-9} x2={0} y2={9} stroke={B.accent} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

export default function CyklPasozyta() {
  const scene = useScene();
  const raw = useSceneValue<string>("pasozyt", "tasiemiec");
  const ochronaYaml = lista(useSceneValue<unknown>("ochrona", []));
  const pokazBariery = useSceneValue<boolean>("bariery", true) !== false;
  const koniec = !!useSceneValue("koniec", false);

  let id: PasozytId = IDS.includes(raw as PasozytId) ? (raw as PasozytId) : "tasiemiec";
  if (scene.active === "zywiciel-posredni") id = "tasiemiec";
  if (scene.active === "wedrowka") id = "glista";
  const P = PASOZYTY[id];

  // ochrona wybrana przez ucznia – wraca do YAML-u przy zmianie kroku albo pasożyta
  const klucz = `${id}|${scene.step}|${ochronaYaml.join(",")}`;
  const [st, setSt] = useState<{ klucz: string; on: string[] }>({ klucz, on: ochronaYaml });
  if (st.klucz !== klucz) setSt({ klucz, on: ochronaYaml });
  const wlaczone = new Set((st.klucz === klucz ? st.on : ochronaYaml).filter((o) => P.ochrona.some((x) => x.id === o)));

  const play = usePlay(`${id}|${scene.step}`, T, scene.motion > 0);
  const t = koniec && play.faza === "idle" ? T : play.t;
  const animuje = play.faza !== "idle" || koniec;

  const przelacz = (o: string) => {
    const nowe = new Set(wlaczone);
    if (nowe.has(o)) nowe.delete(o);
    else nowe.add(o);
    setSt({ klucz, on: [...nowe] });
    // od razu nowy przebieg z nową ochroną
    play.reset();
    play.toggle();
  };

  // przebieg: które odcinki cykl przechodzi
  const n = P.odcinki.length;
  const Ts = T / n;
  const otwarte = P.odcinki.map((o) => o.tory.some((tr) => !tr.bariera || !wlaczone.has(tr.bariera.id)));
  const pierwszyZablokowany = otwarte.findIndex((x) => !x);
  const osiagalny = (i: number) => pierwszyZablokowany < 0 || i <= pierwszyZablokowany;
  const zamkniety = pierwszyZablokowany < 0;

  const tokeny: ReactElement[] = [];
  if (animuje) {
    P.odcinki.forEach((o, i) => {
      if (!osiagalny(i)) return;
      const u = (t - i * Ts) / Ts;
      if (u <= 0) return;
      o.tory.forEach((tr, j) => {
        const zablok = tr.bariera && wlaczone.has(tr.bariera.id);
        for (let k = 0; k < 3; k++) {
          let f = Math.min(1, Math.max(0, u * 1.24 - 0.12 * k));
          if (!zablok && u > 1) continue; // przeszły dalej
          let stoi = false;
          if (zablok && f >= tr.bariera!.at - 0.06 * k) {
            f = tr.bariera!.at - 0.06 * k;
            stoi = true;
          }
          if (f <= 0) continue;
          const [x, y] = naLamanej(tr.pts, f);
          tokeny.push(<Stadium key={`${i}-${j}-${k}`} x={x} y={y} forma={o.forma} zatrzymane={stoi} />);
        }
      });
    });
  }

  // blokady na drogach
  const blokady: ReactElement[] = [];
  P.odcinki.forEach((o, i) =>
    o.tory.forEach((tr, j) => {
      if (!tr.bariera || !wlaczone.has(tr.bariera.id)) return;
      const a = naLamanej(tr.pts, tr.bariera.at - 0.02);
      const b = naLamanej(tr.pts, tr.bariera.at + 0.02);
      const kier = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
      blokady.push(<Blokada key={`${i}-${j}`} p={naLamanej(tr.pts, tr.bariera.at + 0.04)} kier={kier} />);
    }),
  );

  // napis stanu
  const koncowy = animuje && (t >= T - 1e-6 || play.faza === "done");
  const biezacy = Math.min(n - 1, Math.floor(t / Ts));
  const napisStop = (i: number): Linie => {
    const o = P.odcinki[i]!;
    if (o.tory.length > 1 && o.stop) return o.stop;
    return P.ochrona.find((x) => x.id === o.tory[0]!.bariera!.id)!.opis;
  };
  let status: Linie;
  if (!animuje) status = ["Naciśnij „Odtwórz cykl”", "i śledź drogę jaj i larw."];
  else if (!koncowy) status = osiagalny(biezacy) && biezacy !== pierwszyZablokowany ? P.odcinki[biezacy]!.opis : napisStop(pierwszyZablokowany);
  else if (zamkniety) status = wlaczone.size > 0 ? ["Ta ochrona nie wystarcza – jaja", "mają jeszcze inną drogę."] : P.zamkniety;
  else status = napisStop(pierwszyZablokowany);

  const chipW = (568 - (P.ochrona.length - 1) * 10) / P.ochrona.length;
  const opis = `${P.zywiciele}. ${status.join(" ")}${wlaczone.size ? ` Włączona ochrona: ${P.ochrona.filter((o) => wlaczone.has(o.id)).map((o) => o.label).join(", ")}.` : ""}`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      {/* strzałki cyklu */}
      {P.odcinki.flatMap((o, i) => o.tory.map((tr, j) => <Strzalka key={`${i}-${j}`} pts={tr.pts} />))}

      {P.stacje.map((s) => {
        const czesc = s.id === "usta" ? "droga" : s.id;
        return (
          <SvgPart key={s.id} id={czesc} anchor={s.anchor}>
            <rect x={s.box[0]} y={s.box[1]} width={s.box[2]} height={s.box[3]} fill="transparent" />
            {s.ikona}
            {s.linie.map((l, i) => (
              <Txt key={i} x={s.lx} y={s.ly + i * 24} color={i === 1 && s.id === "zywiciel-posredni" ? B.muted : B.text} anchor={s.kotwica ?? "middle"}>
                {l}
              </Txt>
            ))}
          </SvgPart>
        );
      })}

      {blokady}
      {tokeny}

      {/* panel: ochrona albo żywiciele, odtwarzanie, napis */}
      <rect x={4} y={452} width={592} height={144} rx={16} fill={B.panel} stroke={B.line} pointerEvents="none" />
      {pokazBariery ? (
        <SvgPart id="ochrona" anchor={[22, 446]}>
          {P.ochrona.map((o, i) => (
            <Chip key={o.id} x={16 + i * (chipW + 10)} y={462} w={chipW} label={o.label} on={wlaczone.has(o.id)} onClick={() => przelacz(o.id)} />
          ))}
        </SvgPart>
      ) : (
        <Txt x={300} y={496} color={B.muted}>
          {P.zywiciele}
        </Txt>
      )}
      <Guzik x={14} y={528} w={200} h={58} fs={21} label={napisGuzika(play.faza, "Odtwórz cykl", "Jeszcze raz")} onClick={play.toggle} />
      <Txt x={228} y={552} anchor="start" color={koncowy ? (zamkniety ? B.pink : B.accent) : B.text}>
        {status[0]}
      </Txt>
      <Txt x={228} y={578} anchor="start" color={koncowy ? (zamkniety ? B.pink : B.accent) : B.text}>
        {status[1]}
      </Txt>
    </SvgStage>
  );
}
