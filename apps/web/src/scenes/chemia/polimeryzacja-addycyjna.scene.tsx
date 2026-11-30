/**
 * Polimeryzacja addycyjna (SVG, bez three.js) – zespół: C3, chemia liceum kl. III.
 *
 * Cztery cząsteczki monomeru CH₂=CHX zapisane wzorem strukturalnym (jak w lekcji: atomy węgla łańcucha głównego
 * w rzędzie, podstawniki nad i pod nimi). Przycisk „Polimeryzuj” (pauza / dalej / od nowa) pokazuje reakcję po kolei:
 * w pierwszej cząsteczce otwiera się słabsze, drugie wiązanie z C=C (zostają dwa niesparowane elektrony – kropki),
 * potem to samo dzieje się w następnych cząsteczkach i każda dołącza pojedynczym wiązaniem C–C do rosnącego łańcucha.
 * Podstawniki przepisują się bez zmian. Na końcu łańcuch ciągnie się dalej w obie strony (linie przerywane),
 * a nawias [ ]ₙ obejmuje jeden mer. Liczniki są liczone z modelu: osobne cząsteczki (4 → 1), wiązania C=C (4 → 0),
 * liczba atomów (bez zmian – nie ma produktu ubocznego). Cztery cząsteczki to umowny wycinek: w prawdziwym łańcuchu
 * są ich tysiące.
 *
 * Elementy (id → YAML `parts`): "wiazanie-podwojne", "lancuch" (atomy C łańcucha głównego i wiązania C–C),
 *   "podstawnik", "mer" (nawias z n), "rownanie", "licznik".
 * Stan (`params` / `controls` / `state`):
 *   monomer – "eten" | "propen" | "chlorek-winylu" | "tetrafluoroeten" | "styren" | "metakrylan" (domyślnie "eten"),
 *   polimer – false: stan przed reakcją (osobne monomery), true: gotowy łańcuch (bez odtwarzania),
 *   mer     – true: w gotowym łańcuchu nawias z jednym merem i indeksem n (domyślnie true),
 *   zagadka – true: nazwa i wzór monomeru zakryte, bez przycisku odtwarzania (zadanie „odzyskaj monomer”).
 */
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { napisGuzika } from "../biologia/kosc-laboratorium-wspolne";
import { STYL_GUZIKA } from "../fizyka/rozpad-jadra-wspolne";
import { Atom, C, FONT, Guzik, Wzor, clamp, lerp, rozbierzWzor, usePlay } from "./svg-wspolne";

/** Podstawniki przy dwóch atomach węgla wiązania C=C: [góra C1, dół C1, góra C2, dół C2]. */
interface Monomer {
  nazwa: string;
  wzor: string;
  mer: string;
  polimer: string;
  skrot: string;
  pod: [string, string, string, string];
}

const MONOMERY: Record<string, Monomer> = {
  eten: { nazwa: "eten", wzor: "CH2=CH2", mer: "–CH2–CH2–", polimer: "polietylen", skrot: "PE", pod: ["H", "H", "H", "H"] },
  propen: { nazwa: "propen", wzor: "CH2=CH–CH3", mer: "–CH2–CH(CH3)–", polimer: "polipropylen", skrot: "PP", pod: ["H", "H", "H", "CH3"] },
  "chlorek-winylu": { nazwa: "chloroeten (chlorek winylu)", wzor: "CH2=CHCl", mer: "–CH2–CHCl–", polimer: "poli(chlorek winylu)", skrot: "PCW", pod: ["H", "H", "H", "Cl"] },
  tetrafluoroeten: { nazwa: "tetrafluoroeten", wzor: "CF2=CF2", mer: "–CF2–CF2–", polimer: "politetrafluoroetylen", skrot: "PTFE", pod: ["F", "F", "F", "F"] },
  styren: { nazwa: "styren (fenyloeten)", wzor: "CH2=CH–C6H5", mer: "–CH2–CH(C6H5)–", polimer: "polistyren", skrot: "PS", pod: ["H", "H", "H", "C6H5"] },
  metakrylan: { nazwa: "metakrylan metylu", wzor: "CH2=C(CH3)COOCH3", mer: "–CH2–C(CH3)(COOCH3)–", polimer: "poli(metakrylan metylu)", skrot: "PMMA", pod: ["H", "H", "CH3", "COOCH3"] },
};

/** Liczba atomów w podstawniku (do licznika atomów). */
const ATOMY: Record<string, number> = { H: 1, F: 1, Cl: 1, CH3: 4, C6H5: 11, COOCH3: 7 };

const N = 4; // cząsteczek monomeru w kadrze
const FAZA = 1.3; // sekundy na dołączenie jednej cząsteczki
const DUR = N * FAZA;
const YC = 200; // rząd atomów węgla
const DY = 68; // odległość podstawnika od węgla
const OKRES = 136; // odstęp między środkami cząsteczek
const SRODEK0 = 96;
const POL_MONO = 27; // połowa długości C=C
const POL_POLI = 34; // połowa długości C–C w łańcuchu

const BOND = "rgba(255,255,255,0.62)";

/** Wzór z indeksem dolnym „n” na końcu (zapis polimeru). */
function WzorN({ x, y, s, n, size = 24, color = C.text }: { x: number; y: number; s: string; n?: boolean; size?: number; color?: string }) {
  const parts = rozbierzWzor(s);
  let shift = 0;
  const nodes = parts.map((p, k) => {
    const target = (p.poz === "dolny" ? 0.32 : p.poz === "gorny" ? -0.45 : 0) * size;
    const dy = target - shift;
    shift = target;
    return (
      <tspan key={k} dy={dy || undefined} fontSize={p.poz === "zwykly" ? size : size * 0.7}>
        {p.t}
      </tspan>
    );
  });
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={650} fontFamily={FONT}>
      {nodes}
      {n && (
        <tspan dy={0.32 * size - shift} fontSize={size * 0.78} fontStyle="italic">
          n
        </tspan>
      )}
    </text>
  );
}

/** Podstawnik: pojedynczy atom jako kulka, grupa atomów jako tabliczka ze wzorem. */
function Podstawnik({ x, y, s }: { x: number; y: number; s: string }) {
  if (s === "H" || s === "F" || s === "Cl") return <Atom x={x} y={y} el={s} r={s === "H" ? 14 : 17} />;
  const w = s.length > 4 ? 104 : 62;
  return (
    <g>
      <rect x={x - w / 2} y={y - 18} width={w} height={36} rx={10} fill={C.ink} stroke={C.violet} strokeWidth={1.6} />
      <Wzor x={x} y={y + 8} s={s} size={22} anchor="middle" color={C.text} />
    </g>
  );
}

export default function PolimeryzacjaAddycyjna() {
  const scene = useScene();
  const klucz = String(useSceneValue("monomer", "eten"));
  const gotowy = useSceneValue<unknown>("polimer", false) === true;
  const pokazMer = useSceneValue<unknown>("mer", true) !== false;
  const zagadka = useSceneValue<unknown>("zagadka", false) === true;
  const m = MONOMERY[klucz] ?? MONOMERY.eten!;
  const play = usePlay(`${klucz}|${gotowy}|${zagadka}`, DUR, scene.motion !== 0);
  const t = play.faza === "idle" ? (gotowy ? DUR : 0) : play.t;

  // o[k] – na ile otwarte jest wiązanie C=C w k-tej cząsteczce (0…1)
  const o = Array.from({ length: N }, (_, k) => smooth(clamp(t / FAZA - k, 0, 1)));
  const koniec = t >= DUR - 1e-6;
  const xs = o.map((ok, k) => {
    const c = SRODEK0 + OKRES * k;
    const pol = lerp(POL_MONO, POL_POLI, ok);
    return [c - pol, c + pol] as const;
  });

  const otwarte = o.filter((v) => v >= 0.5).length;
  const polaczenia = o.slice(1).filter((v) => v >= 0.5).length;
  const czasteczki = N - polaczenia;
  const podwojne = N - otwarte;
  const atomy = N * (2 + m.pod.reduce((s, p) => s + (ATOMY[p] ?? 1), 0));
  const rosnacy = otwarte - 1; // indeks ostatniej otwartej cząsteczki

  let linia1 = zagadka ? "Z jakiego monomeru powstał ten łańcuch?" : "Cztery osobne cząsteczki.";
  let linia2 = zagadka ? "Wytnij mer i zamknij końce w C=C." : "Każda ma wiązanie podwójne C=C.";
  if (!zagadka) {
    if (koniec) {
      linia1 = "Jeden łańcuch, tylko C–C.";
      linia2 = "Brak produktu ubocznego.";
    } else if (t > 0) {
      linia1 = otwarte <= 1 ? "Otwiera się słabsze wiązanie…" : "Dołącza kolejna cząsteczka.";
      linia2 = play.faza === "pause" ? "Pauza." : "Kropki: niesparowane elektrony.";
    }
  }

  const opis = `Polimeryzacja addycyjna: ${m.nazwa}. Osobnych cząsteczek: ${czasteczki}, wiązań podwójnych: ${podwojne}.`;
  const merX0 = SRODEK0 + OKRES - OKRES / 2;
  const merX1 = SRODEK0 + OKRES + OKRES / 2;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      <style>{STYL_GUZIKA}</style>

      {/* nagłówek: monomer → polimer */}
      <text x={12} y={32} fontSize={24} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {zagadka ? "Monomer: ?" : `Monomer: ${m.nazwa}`}
      </text>
      <text x={12} y={64} fontSize={24} fontWeight={700} fill={koniec ? C.accent : C.dim} fontFamily={FONT}>
        {koniec ? `Polimer: ${m.polimer} (${m.skrot})` : "Polimer: jeszcze nie powstał"}
      </text>

      {/* tło meru */}
      {koniec && pokazMer && <rect x={merX0} y={YC - DY - 30} width={merX1 - merX0} height={2 * DY + 60} rx={10} fill={C.accent} fillOpacity={0.07} />}

      {/* znaki „+” między osobnymi cząsteczkami */}
      {o.slice(1).map((ok, k) => (
        <text key={k} x={SRODEK0 + OKRES * k + OKRES / 2} y={YC + 9} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.muted} fontFamily={FONT} opacity={1 - ok}>
          +
        </text>
      ))}

      {/* podstawniki i ich wiązania */}
      <SvgPart id="podstawnik" anchor={[xs[0]![1] + 34, YC + DY + 34]}>
        {xs.map(([x1, x2], k) => (
          <g key={k}>
            {[x1, x1, x2, x2].map((x, j) => {
              const y = YC + (j % 2 === 0 ? -DY : DY);
              return (
                <g key={j}>
                  <line x1={x} y1={YC} x2={x} y2={y} stroke={BOND} strokeWidth={3} strokeLinecap="round" />
                  <Podstawnik x={x} y={y} s={m.pod[j]!} />
                </g>
              );
            })}
          </g>
        ))}
      </SvgPart>

      {/* wiązanie podwójne: pierwsza kreska zostaje, druga się otwiera */}
      <SvgPart id="wiazanie-podwojne" anchor={[SRODEK0, YC - 34]}>
        {xs.map(([x1, x2], k) => {
          const ok = o[k]!;
          return (
            <g key={k}>
              <rect x={x1} y={YC - 14} width={x2 - x1} height={28} fill="transparent" />
              <line x1={x1} y1={YC + 5 * (1 - ok)} x2={x2} y2={YC + 5 * (1 - ok)} stroke={BOND} strokeWidth={3.4} strokeLinecap="round" />
              {ok < 1 && <line x1={x1} y1={YC - 5 - 9 * ok} x2={x2} y2={YC - 5 - 9 * ok} stroke={C.accent} strokeWidth={3.4} strokeLinecap="round" opacity={1 - ok} />}
            </g>
          );
        })}
      </SvgPart>

      {/* łańcuch główny: nowe wiązania C–C między cząsteczkami i atomy węgla */}
      <SvgPart id="lancuch" anchor={[SRODEK0 + OKRES * 2.5, YC - 34]}>
        {o.slice(1).map((ok, k) => (
          <line key={k} x1={xs[k]![1]} y1={YC} x2={xs[k + 1]![0]} y2={YC} stroke={C.accent} strokeWidth={3.4} strokeLinecap="round" opacity={ok} />
        ))}
        {/* końce łańcucha: niesparowane elektrony w trakcie, ciąg dalszy po zakończeniu */}
        {koniec ? (
          <g stroke={C.accent} strokeWidth={3.4} strokeLinecap="round" strokeDasharray="5 7">
            <line x1={xs[0]![0]} y1={YC} x2={6} y2={YC} />
            <line x1={xs[N - 1]![1]} y1={YC} x2={594} y2={YC} />
          </g>
        ) : (
          <g fill={C.light}>
            {o[0]! > 0.3 && <circle cx={xs[0]![0] - 25} cy={YC} r={5.5} opacity={clamp((o[0]! - 0.3) * 3, 0, 1)} />}
            {rosnacy >= 0 && <circle cx={xs[rosnacy]![1] + 25} cy={YC} r={5.5} />}
          </g>
        )}
        {xs.map(([x1, x2], k) => (
          <g key={k}>
            <Atom x={x1} y={YC} el="C" r={17} />
            <Atom x={x2} y={YC} el="C" r={17} />
          </g>
        ))}
      </SvgPart>

      {/* nawias z merem */}
      {koniec && pokazMer && (
        <SvgPart id="mer" anchor={[SRODEK0 + OKRES, YC + DY + 52]}>
          <rect x={merX0} y={YC - DY - 30} width={merX1 - merX0} height={2 * DY + 60} fill="transparent" />
          <g fill="none" stroke={C.accent} strokeWidth={3.2} strokeLinejoin="round" strokeLinecap="round">
            <path d={`M ${merX0 + 12} ${YC - DY - 30} H ${merX0} V ${YC + DY + 30} H ${merX0 + 12}`} />
            <path d={`M ${merX1 - 12} ${YC - DY - 30} H ${merX1} V ${YC + DY + 30} H ${merX1 - 12}`} />
          </g>
          <text x={merX1 + 7} y={YC + DY + 38} fontSize={24} fontWeight={700} fontStyle="italic" fill={C.accent} fontFamily={FONT}>
            n
          </text>
          <text x={(merX0 + merX1) / 2} y={YC - DY - 38} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.accent} fontFamily={FONT}>
            mer
          </text>
        </SvgPart>
      )}

      {/* równanie reakcji */}
      <SvgPart id="rownanie" anchor={[572, 372]}>
        <rect x={8} y={340} width={584} height={84} rx={12} fill={C.panel} stroke={C.line} strokeWidth={1.2} />
        {zagadka ? (
          <text x={22} y={373} fontSize={24} fontWeight={650} fill={C.muted} fontFamily={FONT}>
            <tspan fontStyle="italic">n</tspan> · ?
          </text>
        ) : (
          <WzorN x={22} y={373} s={`n ${m.wzor}`} color={koniec ? C.muted : C.text} />
        )}
        <WzorN x={22} y={409} s={`→ [${m.mer}]`} n color={koniec ? C.accent : C.muted} />
      </SvgPart>

      {/* liczniki liczone z modelu */}
      <SvgPart id="licznik" anchor={[572, 462]}>
        <rect x={8} y={434} width={584} height={88} rx={12} fill={C.panel} stroke={C.line} strokeWidth={1.2} />
        {(
          [
            ["cząsteczki", String(czasteczki), czasteczki === 1],
            ["wiązania C=C", String(podwojne), podwojne === 0],
            ["atomy", String(atomy), false],
          ] as const
        ).map(([nazwa, wartosc, akcent], k) => (
          <g key={k}>
            <text x={105 + 195 * k} y={464} textAnchor="middle" fontSize={22} fill={C.muted} fontFamily={FONT}>
              {nazwa}
            </text>
            <text x={105 + 195 * k} y={506} textAnchor="middle" fontSize={34} fontWeight={750} fill={akcent ? C.accent : C.text} fontFamily={FONT}>
              {wartosc}
            </text>
          </g>
        ))}
      </SvgPart>

      {/* odtwarzanie i opis chwili */}
      {!zagadka && (
        <Guzik x={8} y={534} w={190} h={58} label={napisGuzika(play.faza, "Polimeryzuj", "Od nowa")} opis={napisGuzika(play.faza, "Uruchom polimeryzację", "Uruchom polimeryzację od nowa")} onClick={play.toggle} fs={24} />
      )}
      <text x={zagadka ? 12 : 212} y={558} fontSize={22} fontWeight={650} fill={koniec && !zagadka ? C.accent : C.text} fontFamily={FONT}>
        {linia1}
      </text>
      <text x={zagadka ? 12 : 212} y={586} fontSize={22} fill={C.muted} fontFamily={FONT}>
        {linia2}
      </text>
    </SvgStage>
  );
}
