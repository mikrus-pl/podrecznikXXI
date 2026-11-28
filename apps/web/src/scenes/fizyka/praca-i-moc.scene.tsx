/**
 * Praca i moc (SVG, fizyka kl. I LO, lekcja t-ii-4). Dwa tryby (`tryb`):
 *
 * "praca" – plecak 10 kg (ciężar ok. 100 N) w czterech sytuacjach (`sytuacja`):
 *   "podnoszenie"  – siła ręki w górę, plecak przesuwa się w górę o 1 m: W = F · s = +100 J, energia plecaka rośnie,
 *   "trzymanie"    – siła jest, przesunięcia nie ma (stoper liczy 10 minut): W = 100 N · 0 m = 0 J,
 *   "niesienie"    – siła pionowa, ruch poziomy (3 m): siła prostopadła do przesunięcia, W = 0 J,
 *   "opuszczanie"  – siła w górę, ruch w dół: siła przeciwna do przesunięcia, W = −F · s = −100 J (ręka „hamuje”
 *                    plecak i odbiera mu energię – tak samo działa tarcie i hamulce).
 *   Żółta strzałka = siła ręki (długość ∝ F), jasna = przesunięcie plecaka. Pod rysunkiem: wzór z liczbami,
 *   pasek zmiany energii plecaka (ΔE = W; zero pośrodku, cały pasek to ±150 J) i pasek „ciepło w mięśniach” – jakościowy, bez skali: rośnie w każdej
 *   sytuacji, bo mięśnie zużywają energię chemiczną także wtedy, gdy praca mechaniczna jest równa zero.
 *   Ruch plecaka jest jednostajny (siła ręki równoważy ciężar), g = 10 m/s².
 *
 * "moc" – dwie osoby o tej samej masie wchodzą na tę samą wysokość (12 m) w różnym czasie (30 s i 6 s).
 *   Obok każdej klatki schodowej słupek energii potencjalnej rośnie razem z wysokością; po dojściu oba są równe
 *   (W = mgh = 7200 J). Słupek jest pocięty na plasterki „jedna sekunda” – grubość plasterka to moc P = W/t
 *   (240 J albo 1200 J w każdej sekundzie). Film biegnie szybciej niż stoper (cały wyścig ok. 9 s).
 *
 * Elementy (id → YAML `parts`):
 *   praca: "plecak", "sila", "przesuniecie", "wzor-pracy", "energia-plecaka", "cieplo-miesni";
 *   moc:   "schody", "osoba-a", "osoba-b", "energia-a", "energia-b", "sekunda", "odczyty", "porownanie".
 *
 * Stan (`params` / `state` / `controls`):
 *   tryb       ("praca") – "praca" | "moc",
 *   start      (false)   – odtwarzanie; MUSI być kontrolką (`type: toggle`), bo scena sama ją wyłącza na końcu,
 *   odrazu     (false)   – krok przewodnika pokazuje od razu stan końcowy (bez filmu),
 *   praca: sytuacja ("podnoszenie"), masa (10 kg; 5…15), wysokosc (1 m – o ile podnosimy), droga (3 m – jak daleko niesiemy),
 *          plecak rośnie z masą, a strzałka siły wydłuża się proporcjonalnie do F,
 *   moc:   masa (60 kg), czas1 (30 s), czas2 (6 s), wysokosc (12 m; pełne piętra po 3 m, 1…4),
 *          pokaz (3): 0 – same schody i stopery, 1 – + słupki energii i praca W, 2 – + plasterki sekund i moc P,
 *          3 – + porównanie (kW, KM).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { F, clamp, fmt, lerp, liczba, useElementSize, viewWidth } from "./svg-wspolne";
import { G, PlayButton, Txt, fitFs, staw, usePlayhead } from "./kolejka-energii-wspolne";

const H = 440;
/** ten sam kod kolorów co w scenie `kolejka-energii`: energia potencjalna fioletowa, ciepło pomarańczowe */
const KOL = { ep: F.violet, cieplo: F.hot, sila: F.light, droga: F.metal, wynik: F.accent } as const;
const KM = 735.5;
const calk = (v: number) => Math.round(v).toLocaleString("pl-PL");
const znak = (v: number, d = 0) => (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), d);

/* ───────────────────────── ludzik ───────────────────────── */

type P2 = [number, number];
const UDO = 0.46;
const TULOW = 0.52;
const RAMIE = 0.33;
const CIALO = "#aeacc4";
const CIALO_TYL = "#6d6b8c";

/**
 * Sylwetka z boku (współrzędne w metrach, y w górę; `na` zamienia je na jednostki rysunku).
 * Kolana i łokieć wyznacza kinematyka odwrotna, więc wystarczy podać biodro, pochylenie, stopy i dłoń.
 */
function Ludzik({ na, hip, lean, feet, hand, hand2, sc, children }: { na(p: P2): P2; hip: P2; lean: number; feet: [P2, P2]; hand: P2; hand2?: P2; sc: number; children?: ReactNode }) {
  const bark: P2 = [hip[0] + TULOW * Math.sin(lean), hip[1] + TULOW * Math.cos(lean)];
  const glowa: P2 = [bark[0] + 0.2 * Math.sin(lean * 0.7) + 0.02, bark[1] + 0.2];
  const kolana = feet.map((f) => staw(hip[0], hip[1], f[0], f[1], UDO, UDO, 1) as P2);
  const lokiec = staw(bark[0], bark[1], hand[0], hand[1], RAMIE, RAMIE, -1) as P2;
  const lokiec2 = hand2 ? (staw(bark[0], bark[1], hand2[0], hand2[1], RAMIE, RAMIE, -1) as P2) : null;
  const linia = (pts: P2[], w: number, col: string) => (
    <polyline points={pts.map((p) => na(p).map((v) => v.toFixed(1)).join(",")).join(" ")} fill="none" stroke={col} strokeWidth={w * sc} strokeLinecap="round" strokeLinejoin="round" />
  );
  const [gx, gy] = na(glowa);
  return (
    <g>
      {linia([hip, kolana[1]!, feet[1]], 0.11, CIALO_TYL)}
      {hand2 && lokiec2 && linia([bark, lokiec2, hand2], 0.085, CIALO_TYL)}
      {linia([hip, bark], 0.2, CIALO)}
      <circle cx={gx} cy={gy} r={0.115 * sc} fill={CIALO} />
      {linia([hip, kolana[0]!, feet[0]], 0.11, CIALO)}
      {children}
      {linia([bark, lokiec, hand], 0.085, F.text)}
      <circle cx={na(hand)[0]} cy={na(hand)[1]} r={0.055 * sc} fill={F.text} />
    </g>
  );
}

/** Strzałka między dwoma punktami (jednostki rysunku). */
function Strzalka({ x1, y1, x2, y2, col, w = 3, dash }: { x1: number; y1: number; x2: number; y2: number; col: string; w?: number; dash?: string }) {
  const L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 2) return null;
  const ux = (x2 - x1) / L;
  const uy = (y2 - y1) / L;
  const g = Math.min(11, L * 0.6);
  const bx = x2 - ux * g;
  const by = y2 - uy * g;
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={col} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <path d={`M${x2},${y2} L${bx - uy * g * 0.5},${by + ux * g * 0.5} L${bx + uy * g * 0.5},${by - ux * g * 0.5} Z`} fill={col} />
    </g>
  );
}

/* ───────────────────────── tryb „praca” ───────────────────────── */

type Sytuacja = "podnoszenie" | "trzymanie" | "niesienie" | "opuszczanie";
const SYTUACJE: Sytuacja[] = ["podnoszenie", "trzymanie", "niesienie", "opuszczanie"];
const OPIS: Record<Sytuacja, [string, string]> = {
  podnoszenie: ["Podnosisz plecak", "siła zgodna z ruchem"],
  trzymanie: ["Trzymasz plecak", "siła jest, ruchu nie ma"],
  niesienie: ["Niesiesz plecak", "siła prostopadła do ruchu"],
  opuszczanie: ["Opuszczasz plecak", "siła przeciwna do ruchu"],
};
/** ile sekund trwa film i ile ciepła (umownie, 0…1) wydzielają w tym czasie mięśnie */
const FILM: Record<Sytuacja, { czas: number; cieplo: number }> = {
  podnoszenie: { czas: 2.6, cieplo: 0.2 },
  trzymanie: { czas: 6, cieplo: 1 },
  niesienie: { czas: 4.5, cieplo: 0.42 },
  opuszczanie: { czas: 2.6, cieplo: 0.3 },
};
const POSTOJ_MIN = 10; // „stoisz dziesięć minut na przystanku”

function Praca({ W }: { W: number }) {
  const scene = useScene();
  const { setValue, motion } = scene;
  const sytRaw = String(useSceneValue("sytuacja", "podnoszenie")) as Sytuacja;
  const syt: Sytuacja = SYTUACJE.includes(sytRaw) ? sytRaw : "podnoszenie";
  const masa = clamp(Number(useSceneValue("masa", 10)) || 10, 2, 15);
  const wys = clamp(Number(useSceneValue("wysokosc", 1)) || 1, 0.2, 1.1);
  const droga = clamp(Number(useSceneValue("droga", 3)) || 3, 1, 3);
  const start = !!useSceneValue("start", false);
  const film = FILM[syt];
  const odRazu = !!useSceneValue("odrazu", false);
  const play = usePlayhead({ playing: start, resetKey: `${syt}|${masa}|${wys}|${droga}|${scene.step}|${odRazu}`, end: film.czas, motion, odRazu, onDone: () => setValue("start", false) });
  const u = clamp(play.t / film.czas, 0, 1);

  const fs = W < 600 ? 16.5 : 15.5;
  const mX = 14;
  const yF = 262; // podłoga
  const sc = Math.min(92, (W - 106) / 3.69); // jednostek rysunku na metr (mieści 3 m marszu z podpisami)
  const Fr = masa * G; // siła ręki = ciężar plecaka [N]
  const pion = syt === "podnoszenie" || syt === "opuszczanie";
  const s = syt === "trzymanie" ? 0 : (pion ? wys : droga) * u; // przesunięcie plecaka [m]
  const praca = syt === "podnoszenie" ? Fr * s : syt === "opuszczanie" ? -Fr * s : 0;
  const cieplo = clamp(film.cieplo * u * (0.4 + masa / 16.7), 0, 1);

  /* ── poza ── */
  const xStart = pion ? clamp(W / 2 - 0.75 * sc, mX + 0.4 * sc, W) : syt === "niesienie" ? Math.max(mX + 0.42 * sc, W / 2 - 1.9 * sc) : clamp(W / 2 - 0.5 * sc, mX + 0.4 * sc, W);
  const idzie = syt === "niesienie";
  const hipX = idzie ? s : 0; // metry od miejsca startu
  const na = (p: P2): P2 => [xStart + p[0] * sc, yF - p[1] * sc];
  const rozm = clamp(Math.cbrt(masa / 10), 0.78, 1.28); // plecak rośnie z masą
  const pw = 0.32 * rozm;
  const ph = 0.42 * rozm;
  let hip: P2;
  let lean: number;
  let hand: P2;
  let feet: [P2, P2];
  let hand2: P2 | undefined;
  if (pion) {
    const hy = 0.05 + ph + (syt === "podnoszenie" ? s : wys - s); // dłoń trzyma uchwyt plecaka
    const c = smooth((1.02 - hy) / 0.55); // 1 = przysiad, 0 = wyprost
    hip = [-0.22 * c, 0.89 - 0.39 * c];
    lean = 0.04 + 0.46 * c;
    hand = [0.4, hy];
    feet = [
      [0.12, 0],
      [-0.06, 0],
    ];
  } else {
    const krok = idzie ? smooth(Math.min(u / 0.08, (1 - u) / 0.08, 1)) : 0;
    const stopa = (p: number): P2 => {
      const q = ((p % 1) + 1) % 1;
      if (q < 0.5) return [hipX + krok * (0.3 - 1.2 * q), 0];
      const w = (q - 0.5) / 0.5;
      return [hipX + krok * (-0.3 + 0.6 * w), krok * 0.09 * Math.sin(Math.PI * w)];
    };
    const faza = s / 1.3;
    hip = [hipX, 0.86];
    lean = 0.04 + 0.05 * krok;
    hand = [hipX + 0.27, 0.05 + ph + 0.33];
    feet = idzie
      ? [stopa(faza), stopa(faza + 0.5)]
      : [
          [0.07, 0],
          [-0.07, 0],
        ];
    hand2 = [hipX - 0.05 - 0.2 * krok * Math.sin(2 * Math.PI * faza), 0.8];
  }
  const [hx, hy] = na(hand);
  const px = hx - (pw * sc) / 2; // lewy górny róg plecaka
  const py = hy + 0.05 * sc;
  const lF = clamp(Fr * 0.35, 12, 56); // długość strzałki siły
  const nazwa = OPIS[syt];

  /* ── strzałka przesunięcia i miarka ── */
  const xM = hx + (pw * sc) / 2 + 0.2 * sc; // pionowa miarka obok plecaka
  const yDol = yF;
  const yGora = yF - wys * sc;
  const ySt = syt === "podnoszenie" ? yDol : yGora;
  const yTeraz = syt === "podnoszenie" ? yF - s * sc : yGora + s * sc;
  const xPocz = xStart + 0.27 * sc;
  const stanP = start ? "pauza" : play.naKoncu ? "powrot" : "start";
  const nacisk = () => {
    if (start) setValue("start", false);
    else if (play.naKoncu) play.reset();
    else setValue("start", true);
  };
  const minuty = POSTOJ_MIN * 60 * u;

  /* ── panel pod rysunkiem ── */
  const sTxt = `${fmt(s, 2)} m`;
  const wzor =
    syt === "podnoszenie"
      ? [`W = F · s = ${calk(Fr)} N · ${sTxt} = `, `${calk(praca)} J`]
      : syt === "opuszczanie"
        ? [`W = −F · s = −${calk(Fr)} N · ${sTxt} = `, `${znak(Math.round(praca))} J`]
        : syt === "trzymanie"
          ? [`W = F · s = ${calk(Fr)} N · 0 m = `, "0 J"]
          : ["siła ⊥ przesunięcie, więc W = ", "0 J"];
  const pW = W - 2 * mX;
  const yA = yF + 62;
  const yB = yA + 34;
  const yC = yB + 46;
  const barH = 13;
  const dE = Math.round(praca);
  const opisE = dE > 0 ? "energia rośnie" : dE < 0 ? "energia maleje" : "bez zmian";
  const half = pW / 2;
  const skalaE = 150; // J na pół paska (plecak 15 kg podniesiony o 1 m)
  const lE = clamp(praca / skalaE, -1, 1) * half;

  return (
    <g>
      <PlayButton cx={mX + 25} cy={33} stan={stanP} label={start ? "Zatrzymaj" : play.naKoncu ? "Od początku" : "Start"} onPress={nacisk} />
      <Txt x={mX + 62} y={28} fs={fs + 1} w={700}>
        {nazwa[0]}
      </Txt>
      <Txt x={mX + 62} y={50} fs={fs} c={F.muted} w={500}>
        {nazwa[1]}
      </Txt>
      {syt === "trzymanie" && (
        <g>
          <circle cx={W - mX - 15} cy={31} r={13} fill="none" stroke={F.muted} strokeWidth={2} />
          <line x1={W - mX - 15} y1={31} x2={W - mX - 15 + 9 * Math.sin(2 * Math.PI * u)} y2={31 - 9 * Math.cos(2 * Math.PI * u)} stroke={F.text} strokeWidth={2} strokeLinecap="round" />
          <Txt x={W - mX} y={64} fs={fs} c={F.text} w={600} a="end">
            {Math.floor(minuty / 60)} min {String(Math.floor(minuty % 60)).padStart(2, "0")} s
          </Txt>
        </g>
      )}

      {/* podłoga */}
      <line x1={mX - 4} x2={W - mX + 4} y1={yF} y2={yF} stroke={F.line} strokeWidth={2} />

      <SvgPart id="przesuniecie" anchor={pion ? [xM + 26, yF - 0.5 * sc + 34] : [W - mX - 24, yF - 26]}>
        {pion && (
          <g>
            <line x1={xM} x2={xM} y1={yDol} y2={yGora - 0.12 * sc} stroke={F.dim} strokeWidth={1.4} />
            {[0, 0.5, 1].map((v) =>
              v <= wys + 1e-6 ? (
                <g key={v}>
                  <line x1={xM - 5} x2={xM + 5} y1={yF - v * sc} y2={yF - v * sc} stroke={F.dim} strokeWidth={1.4} />
                </g>
              ) : null,
            )}
            <Strzalka x1={xM} y1={ySt} x2={xM} y2={yTeraz} col={KOL.droga} w={3.4} />
            <Txt x={xM + 10} y={yF - 0.5 * sc + 5} fs={fs} c={KOL.droga} w={700} halo>
              s = {sTxt}
            </Txt>
          </g>
        )}
        {idzie && (
          <g>
            {Array.from({ length: Math.round(droga) + 1 }, (_, i) => (
              <g key={i}>
                <line x1={xPocz + i * sc} x2={xPocz + i * sc} y1={yF} y2={yF + 7} stroke={F.dim} strokeWidth={1.4} />
              </g>
            ))}
            <Strzalka x1={xPocz} y1={yF} x2={xPocz + s * sc} y2={yF} col={KOL.droga} w={3.6} />
            <Txt x={clamp(xPocz + s * sc, xPocz + 42, W - mX - 46)} y={yF + 26} fs={fs} c={KOL.droga} w={700} a="middle">
              s = {sTxt}
            </Txt>
          </g>
        )}
        {syt === "trzymanie" && (
          <Txt x={hx + (pw * sc) / 2 + 12} y={py + ph * sc - 4} fs={fs} c={KOL.droga} w={700}>
            s = 0 m
          </Txt>
        )}
      </SvgPart>

      <Ludzik na={na} hip={hip} lean={lean} feet={feet} hand={hand} hand2={hand2} sc={sc}>
        <SvgPart id="plecak" anchor={[px + (pw * sc) / 2, py + ph * sc + 22]}>
          <path d={`M${hx - 0.07 * sc},${py + 2} C${hx - 0.07 * sc},${py - 0.09 * sc} ${hx + 0.07 * sc},${py - 0.09 * sc} ${hx + 0.07 * sc},${py + 2}`} fill="none" stroke={KOL.ep} strokeWidth={0.035 * sc} strokeLinecap="round" />
          <rect x={px} y={py} width={pw * sc} height={ph * sc} rx={0.08 * sc} fill="#6f5fd0" stroke={KOL.ep} strokeWidth={1.6} />
          <rect x={px + pw * sc * 0.18} y={py + ph * sc * 0.48} width={pw * sc * 0.64} height={ph * sc * 0.34} rx={0.035 * sc} fill="none" stroke={KOL.ep} strokeWidth={1.4} />
          <line x1={px + 3} x2={px + pw * sc - 3} y1={py + ph * sc * 0.3} y2={py + ph * sc * 0.3} stroke={KOL.ep} strokeWidth={1.4} />
        </SvgPart>
      </Ludzik>

      <SvgPart id="sila" anchor={[Math.min(W - 26, hx + 112), hy - 0.06 * sc - lF - 12]}>
        <Strzalka x1={hx} y1={hy - 0.06 * sc} x2={hx} y2={hy - 0.06 * sc - lF} col={KOL.sila} w={4} />
        <Txt x={hx - 4} y={hy - 0.06 * sc - lF - 7} fs={fs} c={KOL.sila} w={700} halo>
          F = {calk(Fr)} N
        </Txt>
        {idzie && (
          <g>
            <Strzalka x1={hx} y1={hy - 0.06 * sc} x2={hx + 34} y2={hy - 0.06 * sc} col={KOL.droga} w={2.4} dash="5 4" />
            <path d={`M${hx},${hy - 0.06 * sc - 10} h10 v10`} fill="none" stroke={F.text} strokeWidth={1.5} />
            <Txt x={hx + 14} y={hy - 0.06 * sc - 14} fs={fs - 2} c={F.text} w={600} halo>
              90°
            </Txt>
          </g>
        )}
      </SvgPart>

      {/* panel: wzór, energia plecaka, ciepło w mięśniach */}
      <SvgPart id="wzor-pracy" anchor={[W - mX - 22, yA - 6]}>
        <rect x={mX} y={yA - 20} width={pW} height={28} fill="transparent" />
        <Txt x={mX} y={yA} fs={fitFs(wzor[0]!.length + wzor[1]!.length, pW, fs + 1, 13)} c={F.text} w={600}>
          {wzor[0]}
          <tspan fill={KOL.wynik} fontWeight={700}>
            {wzor[1]}
          </tspan>
        </Txt>
      </SvgPart>

      <SvgPart id="energia-plecaka" anchor={[W - mX - 22, yB + 12]}>
        <Txt x={mX} y={yB} fs={fs} c={KOL.ep} w={700}>
          ΔE plecaka = {znak(dE)} J
          <tspan fill={F.muted} fontWeight={500}>
            {"  "}– {opisE}
          </tspan>
        </Txt>
        <rect x={mX} y={yB + 9} width={pW} height={barH} rx={4} fill="rgba(255,255,255,0.06)" />
        <rect x={mX + half + Math.min(0, lE)} y={yB + 9} width={Math.abs(lE)} height={barH} rx={Math.min(4, Math.abs(lE) / 2)} fill={KOL.ep} />
        <line x1={mX + half} x2={mX + half} y1={yB + 5} y2={yB + 9 + barH + 4} stroke={F.text} strokeWidth={1.6} />
        <line x1={mX + 1} x2={mX + 1} y1={yB + 9} y2={yB + 9 + barH} stroke={F.dim} strokeWidth={1.4} />
        <line x1={mX + pW - 1} x2={mX + pW - 1} y1={yB + 9} y2={yB + 9 + barH} stroke={F.dim} strokeWidth={1.4} />
      </SvgPart>

      <SvgPart id="cieplo-miesni" anchor={[W - mX - 22, yC + 12]}>
        <Txt x={mX} y={yC + 5} fs={fs} c={KOL.cieplo} w={700}>
          ciepło w mięśniach
          <tspan fill={F.muted} fontWeight={500}>
            {"  "}– bez skali
          </tspan>
        </Txt>
        <rect x={mX} y={yC + 13} width={pW} height={barH} rx={4} fill="rgba(255,255,255,0.06)" />
        <rect x={mX} y={yC + 13} width={pW * cieplo} height={barH} rx={Math.min(4, (pW * cieplo) / 2)} fill={KOL.cieplo} />
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── tryb „moc” ───────────────────────── */

function Moc({ W }: { W: number }) {
  const scene = useScene();
  const { setValue, motion } = scene;
  const masa = clamp(Number(useSceneValue("masa", 60)) || 60, 10, 200);
  const T = [clamp(Number(useSceneValue("czas1", 30)) || 30, 2, 120), clamp(Number(useSceneValue("czas2", 6)) || 6, 2, 120)];
  const pietra = clamp(Math.round((Number(useSceneValue("wysokosc", 12)) || 12) / 3), 1, 4);
  const wys = pietra * 3;
  const pokaz = clamp(Math.round(Number(useSceneValue("pokaz", 3))), 0, 3);
  const start = !!useSceneValue("start", false);
  const odRazu = !!useSceneValue("odrazu", false);
  const tMax = Math.max(T[0]!, T[1]!);
  const play = usePlayhead({
    playing: start,
    resetKey: `${masa}|${T[0]}|${T[1]}|${wys}|${scene.step}|${odRazu}`,
    end: tMax,
    rate: Math.max(1, tMax / 9),
    motion,
    odRazu,
    onDone: () => setValue("start", false),
  });
  const praca = masa * G * wys; // W = mgh [J]
  const fs = W < 600 ? 16.5 : 15.5;
  const mX = 14;
  const colW = Math.min(300, (W - 2 * mX) / 2);
  const x00 = W / 2 - colW;
  const yTop = 70;
  const yG = 276;
  const sc = (yG - yTop) / wys;
  const bwid = 36;
  const koniec = play.naKoncu;
  const moce = T.map((t) => praca / t);
  const stanP = start ? "pauza" : koniec ? "powrot" : "start";
  const nacisk = () => {
    if (start) setValue("start", false);
    else if (koniec) play.reset();
    else setValue("start", true);
  };
  const ratio = moce[1]! / moce[0]!;
  const wieksza = Math.max(moce[0]!, moce[1]!);
  const porown =
    Math.abs(ratio - 1) < 1e-6
      ? "Ta sama praca i ta sama moc"
      : `Praca ta sama, moc ${ratio > 1 ? "B" : "A"} jest ${liczba(ratio > 1 ? ratio : 1 / ratio, 1)}× większa`;
  const jednostki = `${liczba(wieksza, 0)} W = ${liczba(wieksza / 1000, 2)} kW ≈ ${liczba(wieksza / KM, 2)} KM`;

  const kolumny = [0, 1].map((i) => {
    const x0 = x00 + i * colW;
    const boxL = x0 + 8;
    const sw = colW - 8 - 14 - bwid - 22;
    const xs0 = boxL + 12;
    const xs1 = boxL + sw - 12;
    const barX = boxL + sw + 14;
    const ti = Math.min(play.t, T[i]!);
    const hNow = (ti / T[i]!) * wys;
    return { i, x0, boxL, sw, xs0, xs1, barX, ti, hNow };
  });
  /** położenie stóp na schodach na wysokości h [m] */
  const naSchodach = (k: (typeof kolumny)[number], h: number): P2 => {
    const j = Math.min(pietra - 1, Math.floor(h / 3));
    const fr = clamp((h - 3 * j) / 3, 0, 1);
    const x = j % 2 === 0 ? lerp(k.xs0, k.xs1, fr) : lerp(k.xs1, k.xs0, fr);
    return [x, yG - h * sc];
  };

  return (
    <g>
      {kolumny.map((k) => {
        const lit = k.i === 0 ? "A" : "B";
        const idA = k.i === 0 ? "osoba-a" : "osoba-b";
        const idE = k.i === 0 ? "energia-a" : "energia-b";
        const [fx, fy] = naSchodach(k, k.hNow);
        const idzie = start && k.ti < T[k.i]! - 1e-6 && k.ti > 0;
        const faza = (k.hNow / 0.34) * Math.PI; // jeden stopień ≈ 17 cm, krok = dwa stopnie
        const noga = idzie ? Math.sin(faza) * 4.5 : 2.2;
        const wLewo = Math.floor(Math.min(k.hNow, wys - 1e-6) / 3) % 2 === 1;
        const kier = wLewo ? -1 : 1;
        // schody: biegi po 3 m, na zmianę w prawo i w lewo
        let d = "";
        for (let j = 0; j < pietra; j++) {
          const a = j % 2 === 0 ? k.xs0 : k.xs1;
          const b = j % 2 === 0 ? k.xs1 : k.xs0;
          const n = 6;
          d += `M${a},${yG - 3 * j * sc}`;
          for (let q = 1; q <= n; q++) d += ` H${(a + ((b - a) * q) / n).toFixed(1)} V${(yG - (3 * j + (3 * q) / n) * sc).toFixed(1)}`;
          d += ` H${(b + Math.sign(b - a) * 12).toFixed(1)}`;
        }
        const plastry = pokaz >= 2;
        const hS = (yG - yTop) / T[k.i]!; // wysokość plasterka „1 s”
        const cxk = k.x0 + colW / 2;
        return (
          <g key={k.i}>
            <Txt x={cxk} y={26} fs={fs + 1} w={700} a="middle">
              Osoba {lit}
            </Txt>
            <SvgPart id="schody" anchor={k.i === 0 ? [k.xs1 - 4, yG - 1.5 * sc] : undefined}>
              <rect x={k.boxL} y={yTop - 6} width={k.sw} height={yG - yTop + 10} fill="transparent" />
              <line x1={k.boxL} x2={k.boxL + k.sw} y1={yG} y2={yG} stroke={F.line} strokeWidth={2} />
              {Array.from({ length: pietra }, (_, j) => (
                <line key={j} x1={k.boxL} x2={k.barX} y1={yG - 3 * (j + 1) * sc} y2={yG - 3 * (j + 1) * sc} stroke="rgba(255,255,255,0.08)" strokeWidth={1.2} />
              ))}
              <path d={d} fill="none" stroke={F.metal} strokeOpacity={0.75} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
              <Txt x={k.barX - 6} y={yG - 5} fs={fs - 2.5} c={F.dim} w={500} a="end">
                0 m
              </Txt>
              <Txt x={k.barX - 6} y={yTop + 12} fs={fs - 2.5} c={F.dim} w={500} a="end">
                {wys} m
              </Txt>
            </SvgPart>

            <SvgPart id={idA} anchor={[fx + kier * 22, fy - 15]}>
              <circle cx={fx} cy={fy - 15} r={20} fill="transparent" />
              <line x1={fx} y1={fy - 11} x2={fx - noga} y2={fy} stroke={F.text} strokeWidth={3.2} strokeLinecap="round" />
              <line x1={fx} y1={fy - 11} x2={fx + noga} y2={fy - (idzie ? 2.5 : 0)} stroke={F.text} strokeWidth={3.2} strokeLinecap="round" />
              <line x1={fx} y1={fy - 11} x2={fx + kier * 1.4} y2={fy - 20.5} stroke={F.text} strokeWidth={6} strokeLinecap="round" />
              <circle cx={fx + kier * 2.2} cy={fy - 28} r={4.3} fill={F.text} />
            </SvgPart>

            <SvgPart id={idE} anchor={[k.barX + bwid / 2, yTop - 8]}>
              {pokaz >= 1 && k.ti > 0 && <line x1={fx + 8} x2={k.barX} y1={fy} y2={fy} stroke={KOL.ep} strokeOpacity={0.55} strokeWidth={1.4} strokeDasharray="3 4" />}
              <rect x={k.barX} y={yTop} width={bwid} height={yG - yTop} rx={3} fill="rgba(255,255,255,0.05)" stroke={F.line} strokeWidth={1.4} />
              {pokaz >= 1 &&
                (plastry ? (
                  Array.from({ length: Math.ceil(k.ti - 1e-6) }, (_, n) => {
                    const yA = yG - Math.min(k.ti, n + 1) * hS;
                    const yB = yG - n * hS;
                    return <rect key={n} x={k.barX + 1} y={yA} width={bwid - 2} height={Math.max(0.5, yB - yA - (hS > 3 ? 1 : 0.4))} fill={KOL.ep} fillOpacity={n % 2 ? 0.62 : 0.95} />;
                  })
                ) : (
                  <rect x={k.barX + 1} y={yG - k.ti * hS} width={bwid - 2} height={k.ti * hS} fill={KOL.ep} fillOpacity={0.9} />
                ))}
            </SvgPart>
            {plastry && (
              <SvgPart id="sekunda" anchor={k.i === 0 ? [k.barX + bwid + 4, yG - hS / 2 - 26] : undefined}>
                <rect x={k.barX - 1.5} y={yG - hS - 0.5} width={bwid + 3} height={hS + 1} fill="none" stroke={KOL.wynik} strokeWidth={2} rx={2} />
                <Txt x={k.barX + bwid + 6} y={yG - Math.max(4, hS / 2 - 5)} fs={fs - 2} c={KOL.wynik} w={700} halo>
                  1 s
                </Txt>
              </SvgPart>
            )}

            <SvgPart id="odczyty" anchor={k.i === 0 ? [x00 + colW, yG + 46] : undefined}>
              <rect x={k.x0} y={yG + 8} width={colW} height={78} fill="transparent" />
              <Txt x={cxk} y={yG + 26} fs={fs} c={F.text} w={600} a="middle">
                t = {fmt(k.ti, 1)} s
              </Txt>
              {pokaz >= 1 && (
                <Txt x={cxk} y={yG + 49} fs={fs} c={KOL.ep} w={700} a="middle">
                  W = {calk(masa * G * k.hNow)} J
                </Txt>
              )}
              {pokaz >= 2 && (
                <Txt x={cxk} y={yG + 72} fs={fs} c={KOL.wynik} w={700} a="middle">
                  P = {k.ti > 0.05 ? `${liczba(moce[k.i]!, 1)} W` : "—"}
                </Txt>
              )}
            </SvgPart>
          </g>
        );
      })}

      <PlayButton cx={x00 + 8 + 25} cy={yG + 120} stan={stanP} label={start ? "Zatrzymaj" : koniec ? "Od początku" : "Start"} onPress={nacisk} />
      <SvgPart id="porownanie" anchor={[W - mX - 24, yG + 108]}>
        <rect x={x00 + 70} y={yG + 96} width={colW * 2 - 70} height={50} fill="transparent" />
        {pokaz >= 3 && koniec ? (
          <g>
            <Txt x={x00 + 70} y={yG + 113} fs={fitFs(porown.length, colW * 2 - 74, fs, 13)} c={F.text} w={600}>
              {porown}
            </Txt>
            <Txt x={x00 + 70} y={yG + 137} fs={fitFs(jednostki.length, colW * 2 - 74, fs, 13)} c={KOL.wynik} w={700}>
              {jednostki}
            </Txt>
          </g>
        ) : (
          <Txt x={x00 + 70} y={yG + 125} fs={fs} c={F.muted} w={500}>
            {koniec ? `obie osoby są ${wys} m wyżej` : `masa ${calk(masa)} kg, wysokość ${wys} m`}
          </Txt>
        )}
      </SvgPart>
    </g>
  );
}

export default function PracaIMoc() {
  const tryb = String(useSceneValue("tryb", "praca"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 900);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tryb === "moc" ? "Dwie osoby wchodzą po schodach w różnym czasie: ta sama praca, różna moc" : "Plecak, siła ręki i przesunięcie: kiedy siła wykonuje pracę"}>
      {tryb === "moc" ? <Moc W={W} /> : <Praca W={W} />}
    </SvgStage>
  );
}
