/**
 * Katalizator samochodowy (reaktor katalityczny) – przelot spalin przez kanaliki „plastra miodu” (SVG).
 *
 * U góry: schemat układu wydechowego (silnik → katalizator → wylot) i przekrój poprzeczny wkładu (plaster miodu
 * albo pusta rura). W środku: powiększony przekrój wzdłuż kanalików – ceramiczne ścianki pokryte metalem
 * szlachetnym (Pt, Pd, Rh – kropki). Po „Start” przez kanaliki płynie porcja 15 drobin spalin (model):
 *   4 CO, 2 NO (tlenki azotu, NOₓ), 1 CH₄ (najprostszy węglowodór – „resztki paliwa”), 4 O₂ (z powietrza)
 *   oraz 2 CO₂ i 2 H₂O, które powstały już w silniku.
 * Drobina, która dotknie ścianki z metalem, przemienia się (błysk):
 *   2CO + O₂ → 2CO₂,  CH₄ + 2O₂ → CO₂ + 2H₂O,  2NO → N₂ + O₂  (jak w lekcji: tlenki azotu rozkładają się do N₂ i tlenu).
 *   O₂ potrzebny do utleniania „znika” na ściance (wiąże się z CO i CH₄); bilans atomów się zgadza:
 *   na wylocie 7 CO₂, 4 H₂O, 1 N₂, 1 O₂, zero CO, NO i CH₄. CO₂ nie znika – przybywa go.
 * `wnetrze: "rura"` – pusta rura zamiast plastra: ścianki dotykają tylko drobiny lecące przy brzegu (2 CO i 1 O₂),
 *   reszta przelatuje bez zmian. `metal: false` – sama ceramika: drobiny odbijają się od ścianek bez przemiany.
 * Licznik metalu (kropki na ściankach) przed i po przelocie jest taki sam – katalizator się nie zużywa.
 * Model umowny: proporcje i liczby drobin nie są prawdziwym składem spalin; kanalików naprawdę są tysiące.
 *
 * Elementy (id → YAML `parts`): "uklad", "plaster", "kanaly", "metal", "spaliny", "trucizny", "produkty", "tlen", "wynik".
 * Stan (`params` / `controls` / `state`):
 *   wnetrze – "plaster" | "rura" (domyślnie "plaster")
 *   metal   – true: ścianki pokryte Pt, Pd, Rh (domyślnie true)
 *   koniec  – true: przed startem pokaż stan po przelocie całej porcji (do kroków o bilansie), domyślnie false
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { napisGuzika } from "../biologia/kosc-laboratorium-wspolne";
import { STYL_GUZIKA } from "../fizyka/rozpad-jadra-wspolne";
import { Atom, C, FONT, Guzik, Wzor, clamp, lerp, usePlay } from "./svg-wspolne";

type M = "CO" | "NO" | "O2" | "CH4" | "CO2" | "H2O" | "N2";

/** Budowa drobin: [symbol, dx, dy] – kolejność rysowania. */
const BUDOWA: Record<M, [string, number, number][]> = {
  CO: [
    ["C", -6.5, 0],
    ["O", 6.5, 0],
  ],
  NO: [
    ["N", -6.5, 0],
    ["O", 6.5, 0],
  ],
  O2: [
    ["O", -6.5, 0],
    ["O", 6.5, 0],
  ],
  N2: [
    ["N", -6.5, 0],
    ["N", 6.5, 0],
  ],
  CO2: [
    ["O", -12.5, 0],
    ["O", 12.5, 0],
    ["C", 0, 0],
  ],
  H2O: [
    ["H", -8, 6],
    ["H", 8, 6],
    ["O", 0, 0],
  ],
  CH4: [
    ["H", -8, -7],
    ["H", 8, -7],
    ["H", -8, 7],
    ["H", 8, 7],
    ["C", 0, 0],
  ],
};
const R_AT: Record<string, number> = { C: 8, O: 7.5, N: 7.5, H: 5 };

function Drobina({ typ, x, y, s = 1, opacity = 1 }: { typ: M; x: number; y: number; s?: number; opacity?: number }) {
  return (
    <g opacity={opacity}>
      {BUDOWA[typ].map(([el, dx, dy], i) => (
        <Atom key={i} x={x + dx * s} y={y + dy * s} el={el} r={R_AT[el]! * s} podpis={false} />
      ))}
    </g>
  );
}

/* ───────────────────────── plan przelotu ───────────────────────── */

const SEKW: M[] = ["CO", "O2", "CO2", "NO", "CO", "H2O", "O2", "CH4", "CO", "O2", "NO", "CO2", "CO", "O2", "H2O"];
const TYPY: M[] = ["CO", "NO", "CH4", "O2", "CO2", "H2O", "N2"];
const WLOT: Record<M, number> = Object.fromEntries(TYPY.map((t) => [t, SEKW.filter((s) => s === t).length])) as Record<M, number>;

const KX0 = 60; // początek wkładu
const KX1 = 540; // koniec wkładu
const X_START = 10;
const X_LICZ = KX1 + 5; // tu liczymy drobiny na wylocie
const V = 120; // jednostek planszy na sekundę
const ODSTEP = 0.36; // s między kolejnymi drobinami
const DUR = (SEKW.length - 1) * ODSTEP + (600 - X_START) / V;
const SC = 8; // grubość ścianki
const KAN = 48; // wysokość kanalika
const GORA = 104;
const DOL = 336;

/** Kanaliki: [góra, dół] wnętrza. */
const kanaly = (plaster: boolean): [number, number][] =>
  plaster ? [0, 1, 2, 3].map((c) => [GORA + SC + c * (KAN + SC), GORA + SC + c * (KAN + SC) + KAN]) : [[GORA + SC, DOL - SC]];

interface Plan {
  typ: M;
  tin: number;
  lane: number;
  dotyk: boolean;
  /** y ścianki (powierzchni), której dotyka drobina, i y środka drobiny w chwili dotyku */
  sciana: number;
  yDotyk: number;
  xr: number;
  wynik: "przelot" | "znika" | M[];
}

/** Pusta rura: 6 torów; brzegowe (0 i 5) dotykają ścianek – trafiają tam 2 CO i 1 O₂. */
const TOR_RURA: Record<number, number> = { 0: 0, 1: 5, 8: 5 };

function zaplanuj(plaster: boolean, metal: boolean): Plan[] {
  let wewn = 0;
  let nNO = 0;
  return SEKW.map((typ, i) => {
    const tin = i * ODSTEP;
    const xr = 150 + ((i * 53) % 260);
    let lane: number;
    let dotyk: boolean;
    let sciana: number;
    let yDotyk: number;
    if (plaster) {
      const [g, d] = kanaly(true)[i % 4]!;
      lane = (g + d) / 2 + (((i * 7) % 9) - 4);
      dotyk = true;
      const doGory = i % 2 === 0;
      sciana = doGory ? g : d;
      yDotyk = doGory ? g + 10 : d - 10;
    } else {
      const tor = TOR_RURA[i] ?? 1 + (wewn++ % 4);
      lane = GORA + SC + ((DOL - GORA - 2 * SC) * (tor + 0.5)) / 6;
      dotyk = tor === 0 || tor === 5;
      sciana = tor === 0 ? GORA + SC : DOL - SC;
      yDotyk = tor === 0 ? GORA + SC + 10 : DOL - SC - 10;
    }
    let wynik: Plan["wynik"] = "przelot";
    if (metal && dotyk) {
      if (typ === "CO") wynik = ["CO2"];
      else if (typ === "O2") wynik = "znika";
      else if (typ === "CH4") wynik = ["CO2", "H2O", "H2O"];
      else if (typ === "NO") wynik = nNO++ % 2 === 0 ? "znika" : ["N2", "O2"];
    }
    return { typ, tin, lane, dotyk, sciana, yDotyk, xr, wynik };
  });
}

const bump = (u: number) => (Math.abs(u) >= 1 ? 0 : (1 + Math.cos(Math.PI * u)) / 2);

interface Rysowana {
  typ: M;
  x: number;
  y: number;
}
interface Blysk {
  x: number;
  y: number;
  wiek: number;
  ok: boolean;
}

function stan(t: number, plan: Plan[]) {
  const drobiny: Rysowana[] = [];
  const blyski: Blysk[] = [];
  const wylot = Object.fromEntries(TYPY.map((k) => [k, 0])) as Record<M, number>;
  for (const p of plan) {
    const x = X_START + V * (t - p.tin);
    if (t < p.tin) continue;
    const yAt = (xx: number) => (p.dotyk ? lerp(p.lane, p.yDotyk, bump((xx - p.xr) / 55)) : p.lane);
    const tc = p.tin + (p.xr - X_START) / V;
    if (p.dotyk && t >= tc && t - tc <= 0.5) blyski.push({ x: p.xr, y: p.sciana, wiek: t - tc, ok: p.wynik !== "przelot" });
    if (p.wynik === "przelot" || x < p.xr) {
      if (x > X_LICZ) wylot[p.typ]++;
      if (x < 600) drobiny.push({ typ: p.typ, x, y: yAt(x) });
    } else if (Array.isArray(p.wynik)) {
      const n = p.wynik.length;
      const roz = clamp((x - p.xr) / 40, 0, 1);
      p.wynik.forEach((typ, k) => {
        const xx = x + (k - (n - 1) / 2) * 22 * roz;
        const yy = yAt(x) + (n > 1 ? (k % 2 ? 8 : -8) * roz : 0);
        if (xx > X_LICZ) wylot[typ]++;
        if (xx < 600) drobiny.push({ typ, x: xx, y: yy });
      });
    }
  }
  return { drobiny, blyski, wylot };
}

/* ───────────────────────── scena ───────────────────────── */

export default function KatalizatorSamochodowy() {
  const scene = useScene();
  const plaster = String(useSceneValue("wnetrze", "plaster")) !== "rura";
  const metal = useSceneValue<unknown>("metal", true) !== false;
  const koniec = useSceneValue<unknown>("koniec", false) === true;
  const play = usePlay(`${plaster}|${metal}`, DUR, scene.motion !== 0);
  const t = koniec && play.faza === "idle" ? DUR : play.t;
  const plan = zaplanuj(plaster, metal);
  const { drobiny, blyski, wylot } = stan(t, plan);
  const kan = kanaly(plaster);
  const sciany: [number, number][] = plaster ? [0, 1, 2, 3, 4].map((c) => [GORA + c * (KAN + SC), GORA + c * (KAN + SC) + SC]) : [[GORA, GORA + SC], [DOL - SC, DOL]];
  const powierzchnie = kan.flatMap(([g, d]) => [g, d]);
  const kropkiX = Array.from({ length: 20 }, (_, k) => 72 + 24 * k);
  const nMetal = metal ? powierzchnie.length * kropkiX.length : 0;
  const poPrzelocie = t >= DUR - 1e-6;

  let linia1 = "Naciśnij start – popłyną spaliny.";
  let linia2 = "Porcja spalin: 15 drobin (model).";
  if (play.faza === "run" || play.faza === "pause") {
    linia1 = "Spaliny płyną przez kanaliki…";
    linia2 = play.faza === "pause" ? "Pauza." : "Patrz na ścianki i na bilans.";
  } else if (poPrzelocie) {
    if (!metal) {
      linia1 = "Nic się nie zmieniło.";
      linia2 = "Sama ceramika to nie katalizator.";
    } else if (!plaster) {
      linia1 = "Część CO, NO i CH4 przelatuje!";
      linia2 = "Mało ścianek – mały kontakt.";
    } else {
      linia1 = "Bez CO, NO i CH4 – ale CO2 zostaje!";
      linia2 = "Metal na ściankach: bez zmian.";
    }
  }

  const opis = `Katalizator samochodowy: ${plaster ? "plaster miodu" : "pusta rura"}, ${metal ? "ścianki z platyną, palladem i rodem" : "ścianki bez metalu"}. Na wylocie: ${TYPY.map((k) => `${k} ${wylot[k]}`).join(", ")}.`;

  /* ── bilans: wiersze tabeli ── */
  const wiersz = (typ: M, x0: number, y: number, ostrz = false) => (
    <g key={typ}>
      <Drobina typ={typ} x={x0 + 26} y={y - 7} s={0.95} />
      <Wzor x={x0 + 58} y={y} s={typ} size={22} color={ostrz ? C.plus : C.text} />
      <text x={x0 + 206} y={y} textAnchor="middle" fontSize={22} fill={C.muted} fontFamily={FONT}>
        {WLOT[typ]}
      </text>
      <text x={x0 + 236} y={y} textAnchor="middle" fontSize={20} fill={C.dim} fontFamily={FONT}>
        →
      </text>
      <text x={x0 + 266} y={y} textAnchor="middle" fontSize={22} fontWeight={700} fill={typ === "CO2" && wylot.CO2 > WLOT.CO2 ? C.light : C.text} fontFamily={FONT}>
        {wylot[typ]}
      </text>
    </g>
  );
  const RZ = [400, 436, 472, 508];

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      <style>{STYL_GUZIKA}</style>

      {/* schemat układu wydechowego */}
      <SvgPart id="uklad" anchor={[234, 70]}>
        <rect x={8} y={14} width={436} height={52} fill="transparent" />
        <rect x={8} y={16} width={84} height={40} rx={8} fill={C.panel} stroke={C.line} strokeWidth={1.4} />
        <text x={50} y={43} textAnchor="middle" fontSize={20} fill={C.text} fontFamily={FONT}>
          silnik
        </text>
        <line x1={92} y1={36} x2={168} y2={36} stroke={C.metal} strokeOpacity={0.45} strokeWidth={9} />
        <rect x={168} y={12} width={132} height={48} rx={18} fill={C.accent} fillOpacity={0.08} stroke={C.accent} strokeWidth={1.6} />
        {Array.from({ length: 11 }, (_, k) => (
          <line key={k} x1={182 + k * 10.4} y1={20} x2={182 + k * 10.4} y2={52} stroke={C.accent} strokeOpacity={0.22} strokeWidth={1.2} />
        ))}
        <text x={234} y={43} textAnchor="middle" fontSize={20} fontWeight={650} fill={C.text} fontFamily={FONT} stroke={C.ink} strokeWidth={4} paintOrder="stroke">
          katalizator
        </text>
        <line x1={300} y1={36} x2={408} y2={36} stroke={C.metal} strokeOpacity={0.45} strokeWidth={9} />
        <path d="M406,26 L428,36 L406,46 Z" fill={C.metal} fillOpacity={0.6} />
        <text x={354} y={64} textAnchor="middle" fontSize={20} fill={C.muted} fontFamily={FONT}>
          wylot
        </text>
        <text x={130} y={64} textAnchor="middle" fontSize={20} fill={C.muted} fontFamily={FONT}>
          spaliny
        </text>
      </SvgPart>

      {/* przekrój poprzeczny wkładu */}
      <SvgPart id="plaster" anchor={[462, 22]}>
        <text x={530} y={19} textAnchor="middle" fontSize={19} fill={C.muted} fontFamily={FONT}>
          przekrój
        </text>
        <rect x={474} y={26} width={112} height={40} rx={10} fill="#4f4c62" stroke="rgba(255,255,255,0.2)" />
        {plaster ? (
          [0, 1].flatMap((r) =>
            Array.from({ length: 7 }, (_, c) => (
              <rect key={`${r}-${c}`} x={477 + c * 15.4} y={29 + r * 17.5} width={12.4} height={14.5} rx={1.5} fill={C.ink} stroke={metal ? C.metal : "none"} strokeOpacity={0.7} strokeWidth={1} />
            )),
          )
        ) : (
          <rect x={480} y={32} width={100} height={28} rx={6} fill={C.ink} stroke={metal ? C.metal : "none"} strokeOpacity={0.7} />
        )}
      </SvgPart>

      {/* powiększenie: kanaliki */}
      <text x={300} y={93} textAnchor="middle" fontSize={21} fill={C.muted} fontFamily={FONT}>
        wnętrze – przekrój wzdłuż kanalików
      </text>
      <text x={8} y={93} fontSize={21} fill={C.muted} fontFamily={FONT}>
        wlot
      </text>
      <text x={592} y={93} textAnchor="end" fontSize={21} fill={C.muted} fontFamily={FONT}>
        wylot
      </text>
      <SvgPart id="kanaly" anchor={[KX0 + 6, GORA + 30]}>
        {kan.map(([g, d], i) => (
          <rect key={i} x={KX0} y={g} width={KX1 - KX0} height={d - g} fill="rgba(255,255,255,0.025)" />
        ))}
        {sciany.map(([g, d], i) => (
          <rect key={i} x={KX0} y={g} width={KX1 - KX0} height={d - g} rx={2} fill="#4f4c62" stroke="rgba(255,255,255,0.18)" strokeWidth={1} />
        ))}
      </SvgPart>
      <SvgPart id="metal" anchor={[KX1 - 10, GORA + SC + 4]}>
        <rect x={KX0} y={GORA} width={KX1 - KX0} height={SC + 4} fill="transparent" />
        {metal && powierzchnie.flatMap((y, i) => kropkiX.map((x) => <circle key={`${i}-${x}`} cx={x} cy={y} r={3.1} fill={C.metal} />))}
      </SvgPart>

      <SvgPart id="spaliny" anchor={[30, GORA + 26]}>
        {blyski.map((b, i) =>
          b.ok ? (
            <circle key={i} cx={b.x} cy={b.y} r={6 + 22 * (b.wiek / 0.5)} fill="none" stroke={C.accent} strokeWidth={2.4} opacity={1 - b.wiek / 0.5} />
          ) : b.wiek < 0.3 ? (
            <circle key={i} cx={b.x} cy={b.y} r={5 + 8 * (b.wiek / 0.3)} fill="none" stroke={C.muted} strokeWidth={1.4} opacity={0.7 * (1 - b.wiek / 0.3)} />
          ) : null,
        )}
        {drobiny.map((d, i) => (
          <Drobina key={i} typ={d.typ} x={d.x} y={d.y} opacity={clamp((d.x - X_START) / 30, 0, 1) * clamp((600 - d.x) / 30, 0, 1)} />
        ))}
      </SvgPart>

      {/* bilans wlot → wylot */}
      <rect x={8} y={350} width={584} height={172} rx={12} fill={C.panel} stroke={C.line} />
      <text x={16} y={375} fontSize={20} fontWeight={650} fill={C.plus} fontFamily={FONT}>
        szkodliwe
      </text>
      <text x={312} y={375} fontSize={20} fontWeight={650} fill={C.muted} fontFamily={FONT}>
        mniej szkodliwe
      </text>
      {[8, 304].map((x0) => (
        <g key={x0}>
          <text x={x0 + 206} y={375} textAnchor="middle" fontSize={20} fill={C.muted} fontFamily={FONT}>
            wlot
          </text>
          <text x={x0 + 266} y={375} textAnchor="middle" fontSize={20} fill={C.muted} fontFamily={FONT}>
            wylot
          </text>
        </g>
      ))}
      <line x1={300} y1={360} x2={300} y2={512} stroke={C.line} />
      <SvgPart id="trucizny" anchor={[150, 392]}>
        <rect x={8} y={380} width={290} height={102} fill="transparent" />
        {wiersz("CO", 8, RZ[0]!, true)}
        {wiersz("NO", 8, RZ[1]!, true)}
        {wiersz("CH4", 8, RZ[2]!, true)}
      </SvgPart>
      <SvgPart id="tlen" anchor={[150, 500]}>
        <rect x={8} y={488} width={290} height={30} fill="transparent" />
        {wiersz("O2", 8, RZ[3]!)}
      </SvgPart>
      <SvgPart id="produkty" anchor={[460, 392]}>
        <rect x={304} y={380} width={288} height={102} fill="transparent" />
        {wiersz("CO2", 304, RZ[0]!)}
        {wiersz("H2O", 304, RZ[1]!)}
        {wiersz("N2", 304, RZ[2]!)}
      </SvgPart>
      <SvgPart id="metal">
        <rect x={304} y={488} width={288} height={30} fill="transparent" />
        <circle cx={322} cy={RZ[3]! - 7} r={4} fill={metal ? C.metal : C.dim} />
        <circle cx={334} cy={RZ[3]! - 7} r={4} fill={metal ? C.metal : C.dim} />
        <Wzor x={346} y={RZ[3]!} s="Pt, Pd, Rh" size={20} color={C.text} weight={500} />
        {metal ? (
          <>
            <text x={510} y={RZ[3]!} textAnchor="middle" fontSize={21} fill={C.muted} fontFamily={FONT}>
              {nMetal}
            </text>
            <text x={540} y={RZ[3]!} textAnchor="middle" fontSize={20} fill={C.dim} fontFamily={FONT}>
              →
            </text>
            <text x={570} y={RZ[3]!} textAnchor="middle" fontSize={21} fontWeight={700} fill={C.accent} fontFamily={FONT}>
              {nMetal}
            </text>
          </>
        ) : (
          <text x={570} y={RZ[3]!} textAnchor="end" fontSize={20} fill={C.muted} fontFamily={FONT}>
            brak
          </text>
        )}
      </SvgPart>

      {/* start / pauza + opis */}
      <Guzik x={8} y={530} w={176} h={62} label={napisGuzika(play.faza, "Start", "Od nowa")} opis={napisGuzika(play.faza, "Puść spaliny", "Puść spaliny od nowa")} onClick={play.toggle} fs={24} />
      <SvgPart id="wynik" anchor={[580, 540]}>
        <rect x={196} y={528} width={396} height={66} fill="transparent" />
        <Wzor x={200} y={556} s={linia1} size={22} color={poPrzelocie && play.faza !== "run" ? C.accent : C.text} weight={650} />
        <Wzor x={200} y={587} s={linia2} size={21} color={C.muted} weight={500} />
      </SvgPart>
    </SvgStage>
  );
}
