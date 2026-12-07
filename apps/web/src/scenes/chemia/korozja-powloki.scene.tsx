// zespół: c2b
/**
 * Korozja pod kroplą i zarysowana powłoka (SVG, bez three.js) – chemia LO, zakres rozszerzony, kl. II, lekcja
 * „Korozja elektrochemiczna metali, ochrona katodowa…”.
 *
 * Przekrój blachy stalowej (`powloka`): "brak" – goła stal, "zn" – blacha ocynkowana, "sn" – blacha ocynowana;
 * powłoka ma rysę do stali, na rysie leży kropla wody z rozpuszczonym tlenem (elektrolit). Powstaje mikroogniwo:
 *  - "zn": anodą jest cynk wokół rysy (Zn → Zn²⁺), katodą odsłonięte żelazo w rysie – stal nie rdzewieje,
 *          cynk wokół rysy ubywa;
 *  - "sn": anodą jest żelazo w rysie (Fe → Fe²⁺), katodą duża powierzchnia cyny pod kroplą – wżer w rysie
 *          pogłębia się, w rysie odkłada się rdza;
 *  - "brak": anodą jest środek kropli (mniej tlenu), katodą jej brzegi (więcej tlenu); rdza osadza się pomiędzy.
 * Elektrony płyną przez metal od anody do katody; jony metalu odchodzą do kropli z anody, na katodzie powstają
 * jony OH⁻ (`srodowisko: "obojetne"`, depolaryzacja tlenowa) albo wydziela się wodór (`"kwasowe"`, depolaryzacja
 * wodorowa). U góry potencjały z lekcji (Zn −0,76 V, Fe −0,44 V, Sn −0,14 V): niższy E° = anoda.
 * Przycisk „Uruchom” (pauza / dalej / jeszcze raz) albo `etap` 1 z kroku pokazuje stan po dłuższym czasie.
 * Kolory: utlenianie i anoda – różowy, redukcja, elektrony i katoda – niebieski, rdza – brązowa. Proporcje umowne
 * (powłoka i rysa mocno powiększone).
 *
 * Elementy (id → YAML `parts`): "potencjaly", "kropla", "blacha", "rownania".
 * Stan (`params` / `state` / `controls`):
 *   powloka    ("zn")       – "brak" | "zn" | "sn"
 *   srodowisko ("obojetne") – "obojetne" | "kwasowe"
 *   etap       (0)          – 0 początek, 1 po dłuższym czasie (bez odtwarzania)
 *   zagadka    (false)      – do pierwszego uruchomienia bez podpisów anody i katody, równań i wniosku (pytanie)
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { napisGuzika } from "../biologia/kosc-laboratorium-wspolne";
import { STYL_GUZIKA } from "../fizyka/rozpad-jadra-wspolne";
import { Babelek, Elektron, Jon, ulamek } from "./ogniwo-volty-i-daniella-wspolne";
import { Rownanie, Tekst } from "./stracanie-osadow-wspolne";
import { C, Guzik, kolorPierwiastka, lerp, usePlay } from "./svg-wspolne";

const VB = "0 0 600 600";
const UTL = C.plus;
const RED = C.minus;
const STAL = "#8e95ab";
const RDZA = "#b5552b";
const POWL: Record<string, { kol: string; sym: string; nazwa: string; e0: number }> = {
  zn: { kol: "#aebbd8", sym: "Zn", nazwa: "blacha ocynkowana, zarysowana", e0: -0.76 },
  sn: { kol: "#dfe2ea", sym: "Sn", nazwa: "blacha ocynowana, zarysowana", e0: -0.14 },
};
const DUR = 9;

/* ───────────────────────── geometria ───────────────────────── */

const YP = 352; // wierzch powłoki
const YS = 372; // wierzch stali
const YD = 438; // spód blachy
const RX = 300; // środek rysy
const KL = 128; // brzegi kropli
const KP = 472;
const KT = 232; // szczyt kropli

const xE = (e: number) => 70 + ((e + 0.9) / 1.0) * 470;

export default function KorozjaPowloki() {
  const scene = useScene();
  const pw = String(useSceneValue("powloka", "zn"));
  const kwas = String(useSceneValue("srodowisko", "obojetne")) === "kwasowe";
  const etap = Number(useSceneValue("etap", 0)) >= 1 ? 1 : 0;
  const zagadkaIn = !!useSceneValue<boolean>("zagadka", false);
  const play = usePlay(`${scene.step}|${pw}|${kwas}|${etap}`, DUR, scene.motion > 0);
  const t = play.faza === "idle" ? etap * DUR : play.t;
  const p = t / DUR;
  const ruch = play.faza === "run" || play.faza === "pause";
  const zagadka = zagadkaIn && t <= 0;
  const pow = POWL[pw];
  const label = napisGuzika(play.faza, etap ? "Jeszcze raz" : "Uruchom", "Jeszcze raz");

  // kto jest anodą: niższy E°
  const anodaZn = pw === "zn";
  const anody: number[] = anodaZn ? [205, 395] : [RX];
  const katody: number[] = anodaZn ? [RX] : pw === "sn" ? [190, 410] : [168, 432];
  const anodaY = anodaZn ? YP : pw === "sn" ? YS + 14 + 10 * p : YS;
  const katodaY = anodaZn ? YS + 14 : pw === "sn" ? YP : YS;
  const kolMetalu = anodaZn ? kolorPierwiastka("Zn") : kolorPierwiastka("Fe");
  /** drogi elektronów w metalu: od anody do katody */
  const pary: [number, number][] = anody.length > 1 ? anody.map((a) => [a, katody[0]!]) : katody.map((c) => [anody[0]!, c]);

  // ───── blacha: powłoka z rysą, stal z (pogłębiającym się) wżerem ─────
  const szerRysy = 30 + (anodaZn ? 34 * p : 0); // cynk wokół rysy się roztwarza
  const wzer = pw === "sn" ? 14 + 16 * p : pw === "brak" ? 4 * p : 10;
  const stal = `M20,${YS} L${RX - 24},${YS} L${RX},${YS + wzer} L${RX + 24},${YS} L580,${YS} L580,${YD} L20,${YD} Z`;

  // ───── rdza ─────
  const rdza: { x: number; y: number; r: number }[] = [];
  if (pw === "sn" && p > 0.05) for (let i = 0; i < 5; i++) rdza.push({ x: RX - 20 + i * 10, y: YS + wzer - 6 - (i % 2) * 6, r: 5 + 7 * p });
  if (pw === "brak" && p > 0.05) for (const x0 of [228, 372]) for (let i = 0; i < 3; i++) rdza.push({ x: x0 - 12 + i * 12, y: YS - 4 - (i % 2) * 4, r: 4 + 6 * p });

  // ───── jony i elektrony (ruch tylko w czasie odtwarzania) ─────
  const jonyMetalu: ReactElement[] = [];
  const jonyKatody: ReactElement[] = [];
  const elektrony: ReactElement[] = [];
  const babelki: ReactElement[] = [];
  if (t > 0) {
    for (let i = 0; i < 6; i++) {
      const a = anody[i % anody.length]!;
      const f = ruch ? ulamek(i / 6 + p * 4) : 0.25 + 0.12 * (i % 3);
      jonyMetalu.push(<Jon key={i} x={a + (i % 3 - 1) * 14} y={lerp(anodaY - 14, anodaY - 96, f)} kolor={kolMetalu} znak="+" r={10} opacity={ruch ? (f > 0.85 ? (1 - f) / 0.15 : 1) : 0.95} />);
    }
    for (let i = 0; i < 6; i++) {
      const k = katody[i % katody.length]!;
      const f = ruch ? ulamek(i / 6 + p * 3.5) : 0.3 + 0.15 * (i % 3);
      if (kwas) babelki.push(<Babelek key={i} x={k + (i % 3 - 1) * 12} y={lerp(katodaY - 10, KT + 40, f)} r={4 + (i % 2) * 2} opacity={ruch ? 1 - f * 0.6 : 0.9} />);
      else jonyKatody.push(<Jon key={i} x={k + (i % 3 - 1) * 15} y={lerp(katodaY - 14, katodaY - 70, f)} kolor={kolorPierwiastka("O")} znak="-" r={9} opacity={ruch ? (f > 0.85 ? (1 - f) / 0.15 : 1) : 0.95} />);
    }
    pary.forEach(([a, c], j) => {
      for (let i = 0; i < 3; i++) {
        const f = ruch ? ulamek(i / 3 + p * 5) : (i + 0.5) / 3;
        elektrony.push(<Elektron key={`${j}-${i}`} x={lerp(a + (c > a ? 14 : -14), c - (c > a ? 14 : -14), f)} y={YS + 30} r={7} />);
      }
    });
  }
  // tlen w kropli (depolaryzator) – przy brzegach, gdzie kropla jest cienka i tlen łatwo do niej dociera
  const tlen = kwas
    ? []
    : [
        [KL + 40, YP - 30],
        [KL + 72, YP - 60],
        [KP - 40, YP - 30],
        [KP - 74, YP - 58],
      ];

  const lewe = pw === "brak" ? null : `M20,${YP} L${RX - szerRysy / 2},${YP} L${RX - szerRysy / 2},${YS} L20,${YS} Z`;
  const prawe = pw === "brak" ? null : `M${RX + szerRysy / 2},${YP} L580,${YP} L580,${YS} L${RX + szerRysy / 2},${YS} Z`;
  const kroplaPath = `M${KL},${pw === "brak" ? YS : YP} C${KL + 20},${KT - 10} ${KP - 20},${KT - 10} ${KP},${pw === "brak" ? YS : YP} Z`;

  // ───── potencjały ─────
  const metale = [
    { sym: "Zn", e0: -0.76, on: pw === "zn" },
    { sym: "Fe", e0: -0.44, on: true },
    { sym: "Sn", e0: -0.14, on: pw === "sn" },
  ];
  const anodaSym = anodaZn ? "Zn" : "Fe";
  const katodaSym = pw === "zn" ? "Fe" : pw === "sn" ? "Sn" : "Fe";

  const nazwa = pow ? pow.nazwa : "goła stal pod kroplą wody";
  const rAn = anodaZn ? ["Zn", "→", "Zn^2+", "+", "2e^-"] : ["Fe", "→", "Fe^2+", "+", "2e^-"];
  const rKat = kwas ? ["2H^+", "+", "2e^-", "→", "H2↑"] : ["O2", "+", "2H2O", "+", "4e^-", "→", "4OH^-"];
  const gdzieKat = pw === "brak" ? "brzeg" : katodaSym;
  const wniosek = pw === "zn" ? "koroduje cynk – stal w rysie chroniona" : pw === "sn" ? "żelazo w rysie koroduje szybciej" : "rdza: między środkiem a brzegiem kropli";

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`${nazwa}.${zagadka ? "" : ` Anoda: ${anodaSym}. ${wniosek}.`}`}>
      <style>{STYL_GUZIKA}</style>
      <Tekst x={24} y={36} size={27} weight={700} color={C.text}>
        {nazwa}
      </Tekst>

      {/* ───── potencjały ───── */}
      <SvgPart id="potencjaly" anchor={[30, 96]}>
        <rect x={20} y={52} width={560} height={118} fill="transparent" />
        <line x1={xE(-0.9)} y1={110} x2={xE(0.1)} y2={110} stroke={C.muted} strokeWidth={1.8} />
        <Tekst x={xE(0.1)} y={140} size={22} color={C.dim} anchor="end">
          E°
        </Tekst>
        {metale.map((m) => {
          const rola = zagadka || !m.on ? null : pw === "brak" ? null : m.sym === anodaSym ? "anoda" : m.sym === katodaSym ? "katoda" : null;
          return (
            <g key={m.sym} opacity={m.on ? 1 : 0.35} pointerEvents="none">
              <line x1={xE(m.e0)} y1={102} x2={xE(m.e0)} y2={118} stroke={m.on ? C.text : C.dim} strokeWidth={2.4} />
              <Tekst x={xE(m.e0)} y={92} size={26} weight={700} color={C.text} anchor="middle">
                {m.sym}
              </Tekst>
              <Tekst x={xE(m.e0)} y={142} size={22} color={C.muted} anchor="middle">
                {`${m.e0 < 0 ? "−" : "+"}${Math.abs(m.e0).toFixed(2).replace(".", ",")} V`}
              </Tekst>
              {rola && (
                <Tekst x={xE(m.e0)} y={168} size={23} weight={700} color={rola === "anoda" ? UTL : RED} anchor="middle">
                  {rola === "anoda" ? "anoda (−)" : "katoda (+)"}
                </Tekst>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* ───── kropla z jonami ───── */}
      <SvgPart id="kropla" anchor={[KP - 10, KT + 10]}>
        <path d={kroplaPath} fill={kwas ? "rgba(255,170,120,0.13)" : C.woda} stroke={C.wodaBrzeg} strokeWidth={1.8} />
        {tlen.map(([x, y], i) => (
          <g key={i} pointerEvents="none">
            <circle cx={x! - 6} cy={y} r={6.5} fill={kolorPierwiastka("O")} />
            <circle cx={x! + 6} cy={y} r={6.5} fill={kolorPierwiastka("O")} />
          </g>
        ))}
        {jonyMetalu}
        {jonyKatody}
        {babelki}
        {!zagadka && t > 0 && (
          <g pointerEvents="none">
            {anody.map((a, i) => (
              <Rownanie key={`a${i}`} x={a} y={anodaY - 108} t={[anodaZn ? "Zn^2+" : "Fe^2+"]} size={23} color={UTL} weight={700} anchor="middle" />
            ))}
            {katody.map((k, i) => (
              <Rownanie key={`k${i}`} x={k} y={katodaY - (kwas ? 74 : 82)} t={[kwas ? "H2" : "OH^-"]} size={23} color={RED} weight={700} anchor="middle" />
            ))}
          </g>
        )}
      </SvgPart>

      {/* ───── blacha ───── */}
      <SvgPart id="blacha" anchor={[40, YD - 20]}>
        <path d={stal} fill={STAL} stroke="rgba(255,255,255,0.35)" strokeWidth={1.2} />
        {lewe && pow && <path d={lewe} fill={pow.kol} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />}
        {prawe && pow && <path d={prawe} fill={pow.kol} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />}
        {rdza.map((r, i) => (
          <circle key={i} cx={r.x} cy={r.y} r={r.r} fill={RDZA} opacity={0.9} pointerEvents="none" />
        ))}
        {t > 0 &&
          pary.map(([a, c], i) => {
            const k = c > a ? 1 : -1;
            const x2 = c - k * 16;
            return (
              <g key={`s${i}`} pointerEvents="none">
                <line x1={a + k * 10} y1={YS + 52} x2={x2} y2={YS + 52} stroke={RED} strokeWidth={2.4} />
                <path d={`M${x2},${YS + 45} L${x2 + k * 12},${YS + 52} L${x2},${YS + 59} Z`} fill={RED} />
              </g>
            );
          })}
        {elektrony}
        <Tekst x={30} y={YD - 12} size={23} weight={700} color={C.ink}>
          stal (Fe)
        </Tekst>
        {rdza.length > 0 && p > 0.4 && (
          <Tekst x={RX} y={YD + 26} size={23} weight={700} color={RDZA} anchor="middle">
            rdza
          </Tekst>
        )}
        {pow && (
          <Tekst x={580} y={YD + 26} size={23} weight={700} color={pow.kol} anchor="end">
            {`powłoka: ${pow.sym}`}
          </Tekst>
        )}
      </SvgPart>

      <Guzik x={436} y={190} w={154} h={48} fs={24} label={label} opis="Uruchom albo zatrzymaj korozję" onClick={play.toggle} />

      {/* ───── równania i wniosek ───── */}
      <SvgPart id="rownania" anchor={[24, 476]}>
        <rect x={10} y={472} width={580} height={126} fill="transparent" />
        {zagadka ? (
          <Tekst x={300} y={530} size={27} weight={700} color={C.muted} anchor="middle">
            gdzie jest anoda, a gdzie katoda?
          </Tekst>
        ) : (
          <>
            <Rownanie x={24} y={500} t={[`anoda (${anodaSym}):`, ...rAn]} size={25} color={UTL} anchor="start" />
            <Rownanie x={24} y={538} t={[`katoda (${gdzieKat}):`, ...rKat]} size={25} color={RED} anchor="start" />
            <Tekst x={24} y={582} size={27} weight={700} color={C.accent}>
              {wniosek}
            </Tekst>
          </>
        )}
      </SvgPart>
    </SvgStage>
  );
}

