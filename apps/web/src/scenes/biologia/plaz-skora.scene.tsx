/**
 * Oddychanie przez skórę płaza (2D, SVG) – wątek „dlaczego sucha skóra oznacza dla płaza śmiertelne zagrożenie”
 * z lekcji `plazy-zycie-na-granicy-dwoch-swiatow`.
 *
 * Przekrój przez skórę żaby pod lupą, od góry: powietrze z cząsteczkami tlenu (białe kropki – jak tlen w scenie
 * `biologia/ryba-skrzela`), warstewka śluzu, cienka naga skóra (dwie warstwy komórek, bez łusek) z gruczołem
 * śluzowym, pod nią naczynia krwionośne. Przełącznik `skora`:
 *   wilgotna – tlen rozpuszcza się w śluzie i przez cienką skórę przechodzi do krwi (krew jasnoczerwona);
 *              wody ubywa mało, bo gruczoły śluzowe stale uzupełniają śluz,
 *   sucha    – śluz wyparował: tlen odbija się od suchej powierzchni i nie dociera do krwi (krew ciemnieje),
 *              a przez cienką skórę paruje dużo wody – płaz się odwadnia.
 * Przycisk „Odtwórz” pokazuje drogę cząsteczek (ok. 4 s), potem scena staje; w spoczynku widać stan końcowy.
 * Licznik pod rysunkiem liczy ruchome kropki tlenu, które na rysunku doszły do naczyń (8 ruchomych kropek, liczby
 * umowne); bledsze kropki to tlen, który zostaje w powietrzu.
 *
 * Elementy (id → YAML `parts`): "powietrze", "tlen", "sluz", "skora", "gruczol", "naczynia", "woda", "licznik".
 * Stan (`controls` / `state` / `params`):
 *   skora ("wilgotna") – "wilgotna" | "sucha".
 * Zespół: B6c.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, clamp, mix } from "./svg-wspolne";
import { naDrodze, type P2 } from "./blona-plynna-mozaika-i-plazmoliza-wspolne";
import { Guzik, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { R, T } from "./ryba-przystosowania-wspolne";

const W = 600;
const H = 600;
const X0 = 168; // lewa krawędź przekroju (po lewej – podpisy warstw)
const X1 = 592;
const Y_SLUZ = 208; // górna krawędź śluzu (skóra wilgotna)
const Y_SKORA = 246; // górna krawędź skóry
const Y_SKORA_D = 316; // dolna krawędź naskórka
const Y_DOL = 448; // dolna krawędź przekroju
const NACZ = [372, 420]; // osie naczyń krwionośnych
const SEK = 4;
const KROPLE_WILG = 1;
const KROPLE_SUCHA = 6;

const TLEN_KREW = "#e8707a"; // krew z tlenem – jak w `transport-we-krwi`
const BEZ_TLENU = "#7d93e0";
const KOMORKA = "#cdb9a4";
const KOMORKA_SUCHA = "#8c7d6e";

/** Cząsteczki tlenu: start w powietrzu, x wejścia w skórę, cel (naczynie 0/1 albo null – zostaje w śluzie). */
const TLEN: { s: P2; x: number; cel: 0 | 1 | null }[] = [
  { s: [206, 96], x: 214, cel: 0 },
  { s: [262, 160], x: 268, cel: 1 },
  { s: [318, 82], x: 330, cel: 0 },
  { s: [372, 140], x: 380, cel: null },
  { s: [428, 98], x: 436, cel: 1 },
  { s: [486, 164], x: 492, cel: 0 },
  { s: [540, 92], x: 548, cel: 1 },
  { s: [512, 120], x: 520, cel: null },
];

const TLO_TLEN: P2[] = [
  [196, 46],
  [290, 36],
  [352, 186],
  [452, 186],
  [574, 168],
  [232, 192],
];

const KROPLE: { x: number; y: number }[] = [
  { x: 300, y: 120 },
  { x: 214, y: 150 },
  { x: 404, y: 166 },
  { x: 356, y: 92 },
  { x: 522, y: 132 },
  { x: 258, y: 82 },
];

/** „0 cząsteczek”, „1 cząsteczka”, „3 cząsteczki”… */
function czasteczki(n: number) {
  const d = n % 10;
  const s = n % 100;
  const w = n === 1 ? "cząsteczka" : d >= 2 && d <= 4 && (s < 12 || s > 14) ? "cząsteczki" : "cząsteczek";
  return `${n} ${w}`;
}

function sciezka(i: number, sucha: boolean): P2[] {
  const t = TLEN[i]!;
  if (sucha) {
    // do powierzchni suchej skóry i z powrotem w powietrze
    return [t.s, [t.x, Y_SKORA - 10], [t.x + 26, t.s[1] - 10]];
  }
  if (t.cel === null) return [t.s, [t.x, Y_SLUZ + 4], [t.x + 6, Y_SLUZ + 22]];
  const yc = NACZ[t.cel]!;
  return [t.s, [t.x, Y_SLUZ + 4], [t.x + 4, Y_SLUZ + 22], [t.x + 6, (Y_SKORA + Y_SKORA_D) / 2], [t.x + 8, Y_SKORA_D + 18], [t.x + 10, yc]];
}

/** Powierzchnia śluzu – lekko falista. */
function falaSluzu(y: number) {
  let d = `M${X0},${y}`;
  for (let x = X0; x < X1; x += 53) d += ` q13.25,-6 26.5,0 t26.5,0`;
  return d;
}

/** Powierzchnia suchej skóry – pomarszczona, z pęknięciami. */
function suchaPowierzchnia() {
  let d = `M${X0},${Y_SKORA}`;
  for (let x = X0; x < X1; x += 24) d += ` l8,-5 l6,7 l10,-2`;
  return d;
}

function Kropla({ x, y, op = 1 }: { x: number; y: number; op?: number }) {
  return <path d={`M${x},${y - 13} C${x + 4},${y - 6} ${x + 8},${y - 2} ${x + 8},${y + 3} A8,8 0 0 1 ${x - 8},${y + 3} C${x - 8},${y - 2} ${x - 4},${y - 6} ${x},${y - 13} Z`} fill={R.woda} fillOpacity={0.85 * op} />;
}

export default function PlazSkora() {
  const scene = useScene();
  const sucha = useSceneValue<string>("skora", "wilgotna") === "sucha";
  const ruch = scene.motion > 0;
  const play = usePlay(`${sucha ? "s" : "w"}-${scene.step}`, SEK, ruch);
  // w spoczynku – stan końcowy; po „Odtwórz” – droga cząsteczek od początku
  const u = play.faza === "idle" ? 1 : play.t / SEK;
  const hl = (id: string) => scene.active === id || scene.focus === id;

  const lok = (i: number) => clamp((u - i * 0.05) / 0.65, 0, 1);
  const doszly = sucha ? 0 : TLEN.filter((t, i) => t.cel !== null && lok(i) >= 1).length;
  const krople = sucha ? KROPLE_SUCHA : KROPLE_WILG;
  const krew = mix(TLEN_KREW, BEZ_TLENU, sucha ? 0.55 * clamp(u * 1.4, 0, 1) : 0);

  const opis = sucha
    ? `Skóra sucha: śluz wyparował, tlen nie przenika do krwi (${czasteczki(doszly)}), z ciała paruje dużo wody.`
    : `Skóra wilgotna: tlen rozpuszcza się w śluzie i przenika do krwi (${czasteczki(doszly)}).`;

  const yRowA = Y_SKORA + 4;
  const yRowB = Y_SKORA + 37;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <defs>
        <clipPath id="b6c-skora-clip">
          <rect x={X0} y={8} width={X1 - X0} height={Y_DOL - 8} rx={12} />
        </clipPath>
      </defs>

      {/* ── podpisy warstw (lewa kolumna) ── */}
      <T x={10} y={44} size={26} weight={700}>
        {sucha ? "sucha" : "wilgotna"}
      </T>
      <T x={10} y={72} size={26} weight={700}>
        skóra
      </T>
      <T x={10} y={150} size={24} color={B.muted}>
        powietrze
      </T>
      <T x={10} y={Y_SLUZ + 28} size={24} color={sucha ? B.dim : R.woda} weight={700}>
        {sucha ? "śluzu brak" : "śluz"}
      </T>
      <T x={10} y={Y_SKORA + 46} size={24} color={sucha ? KOMORKA_SUCHA : KOMORKA} weight={700}>
        skóra
      </T>
      <T x={10} y={Y_SKORA + 72} size={21} color={B.muted}>
        (bez łusek)
      </T>
      <T x={10} y={NACZ[0]! + 8} size={24} color={krew} weight={700}>
        naczynia
      </T>
      <T x={10} y={NACZ[0]! + 36} size={24} color={krew} weight={700}>
        krwionośne
      </T>

      {/* ── przekrój ── */}
      <rect x={X0} y={8} width={X1 - X0} height={Y_DOL - 8} rx={12} fill="rgba(255,255,255,0.03)" stroke={B.line} strokeWidth={1.5} />
      <g clipPath="url(#b6c-skora-clip)">
        <SvgPart id="powietrze" anchor={[X0 + 30, 40]}>
          <rect x={X0} y={8} width={X1 - X0} height={Y_SLUZ - 8} fill="transparent" />
        </SvgPart>

        {/* tkanka pod naskórkiem */}
        <rect x={X0} y={Y_SKORA_D} width={X1 - X0} height={Y_DOL - Y_SKORA_D} fill="#3a2f3a" fillOpacity={0.55} pointerEvents="none" />

        {/* naczynia krwionośne */}
        <SvgPart id="naczynia" anchor={[X1 - 40, NACZ[1]! + 4]}>
          {NACZ.map((y, k) => (
            <g key={k}>
              <path
                d={`M${X0},${y} C${X0 + 90},${y - 14} ${X0 + 180},${y + 14} ${X0 + 270},${y} S${X0 + 400},${y - 12} ${X1},${y}`}
                fill="none"
                stroke={hl("naczynia") ? R.hl : krew}
                strokeOpacity={hl("naczynia") ? 1 : 0.95}
                strokeWidth={hl("naczynia") ? 24 : 20}
                strokeLinecap="round"
              />
              <path d={`M${X0},${y} C${X0 + 90},${y - 14} ${X0 + 180},${y + 14} ${X0 + 270},${y} S${X0 + 400},${y - 12} ${X1},${y}`} fill="none" stroke={krew} strokeWidth={14} strokeLinecap="round" />
            </g>
          ))}
        </SvgPart>

        {/* naskórek: dwie warstwy komórek */}
        <SvgPart id="skora" anchor={[X0 + 30, Y_SKORA + 36]}>
          <rect x={X0} y={Y_SKORA} width={X1 - X0} height={Y_SKORA_D - Y_SKORA} fill={sucha ? "#4a4038" : "#4f4440"} />
          {Array.from({ length: 9 }, (_, k) => (
            <rect key={`a${k}`} x={X0 + 4 + k * 48} y={yRowA} width={44} height={30} rx={10} fill={sucha ? KOMORKA_SUCHA : KOMORKA} fillOpacity={0.85} stroke={hl("skora") ? R.hl : "#6c5b4f"} strokeWidth={hl("skora") ? 2.5 : 1.2} />
          ))}
          {Array.from({ length: 10 }, (_, k) => (
            <rect key={`b${k}`} x={X0 - 20 + k * 48} y={yRowB} width={44} height={30} rx={10} fill={sucha ? KOMORKA_SUCHA : KOMORKA} fillOpacity={0.75} stroke={hl("skora") ? R.hl : "#6c5b4f"} strokeWidth={hl("skora") ? 2.5 : 1.2} />
          ))}
          {sucha && <path d={suchaPowierzchnia()} fill="none" stroke="#b5a48f" strokeWidth={3} strokeLinejoin="round" />}
        </SvgPart>

        {/* gruczoł śluzowy: kolba w skórze z przewodem otwierającym się na powierzchni */}
        <SvgPart id="gruczol" anchor={[X0 + 300, Y_SKORA_D + 40]}>
          <path
            d={`M${X0 + 236},${Y_SKORA} L${X0 + 236},${Y_SKORA_D - 4} C${X0 + 206},${Y_SKORA_D + 4} ${X0 + 206},${Y_SKORA_D + 44} ${X0 + 244},${Y_SKORA_D + 46} C${X0 + 282},${Y_SKORA_D + 44} ${X0 + 282},${Y_SKORA_D + 4} ${X0 + 252},${Y_SKORA_D - 4} L${X0 + 252},${Y_SKORA} Z`}
            fill={sucha ? "#4a4038" : R.woda}
            fillOpacity={sucha ? 1 : 0.55}
            stroke={hl("gruczol") ? R.hl : "#b9b6cc"}
            strokeWidth={hl("gruczol") ? 3 : 1.6}
          />
        </SvgPart>

        {/* śluz */}
        <SvgPart id="sluz" anchor={[X0 + 140, Y_SLUZ + 18]}>
          {!sucha ? (
            <>
              <path d={`${falaSluzu(Y_SLUZ)} L${X1},${Y_SKORA} L${X0},${Y_SKORA} Z`} fill={R.woda} fillOpacity={0.28} stroke={hl("sluz") ? R.hl : R.woda} strokeWidth={hl("sluz") ? 3 : 2} />
            </>
          ) : (
            <rect x={X0} y={Y_SKORA - 6} width={X1 - X0} height={6} fill="transparent" />
          )}
        </SvgPart>

        {/* para wodna uchodząca z ciała */}
        <SvgPart id="woda" anchor={[X1 - 34, 196]}>
          {KROPLE.slice(0, krople).map((k, i) => {
            const l = clamp((u - i * 0.06) / 0.7, 0, 1);
            const y = Y_SKORA - 8 + (k.y - (Y_SKORA - 8)) * l;
            return <Kropla key={i} x={k.x} y={y} op={0.35 + 0.65 * l} />;
          })}
        </SvgPart>

        {/* tlen */}
        <SvgPart id="tlen" anchor={[X0 + 30, 186]}>
          {/* tlen, który zostaje w powietrzu – powietrza wokół płaza nie ubywa */}
          {TLO_TLEN.map(([x, y], i) => (
            <circle key={`t${i}`} cx={x} cy={y} r={6} fill="#f2f1f8" opacity={0.45} />
          ))}
          {/* droga cząsteczek (linia przerywana) */}
          {TLEN.map((t, i) =>
            t.cel !== null || sucha ? (
              <polyline key={`d${i}`} points={sciezka(i, sucha).map((p) => p.join(",")).join(" ")} fill="none" stroke="#f2f1f8" strokeOpacity={0.3} strokeWidth={2} strokeDasharray="5 6" />
            ) : null,
          )}
          {TLEN.map((t, i) => {
            const [x, y] = naDrodze(sciezka(i, sucha), lok(i));
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={hl("tlen") ? 9 : 7.5} fill="#f2f1f8" stroke={hl("tlen") ? R.hl : "none"} strokeWidth={2.5} />
              </g>
            );
          })}
          {/* odbicie od suchej skóry – znaczki „×” w miejscach uderzenia */}
          {sucha &&
            TLEN.map((t, i) =>
              lok(i) > 0.45 ? <path key={`x${i}`} d={`M${t.x - 7},${Y_SKORA - 22} l14,14 m0,-14 l-14,14`} stroke="#e8707a" strokeWidth={3} strokeLinecap="round" opacity={0.85} /> : null,
            )}
        </SvgPart>
      </g>

      <Guzik x={X1 - 178} y={18} w={168} h={58} label={napisGuzika(play.faza, "Odtwórz", "Jeszcze raz")} onClick={play.toggle} />

      {/* ── licznik ── */}
      <SvgPart id="licznik">
        <rect x={10} y={462} width={582} height={130} rx={14} fill={B.panel} stroke={B.line} />
        <circle cx={34} cy={500} r={8} fill="#f2f1f8" />
        <T x={52} y={508} size={25}>
          tlen, który doszedł do krwi:
        </T>
        <T x={580} y={508} size={25} weight={700} anchor="end" color={sucha ? TLEN_KREW : B.text}>
          {czasteczki(doszly)}
        </T>
        <Kropla x={34} y={548} />
        <T x={52} y={556} size={25}>
          utrata wody:
        </T>
        <T x={580} y={556} size={25} weight={700} anchor="end" color={sucha ? TLEN_KREW : B.text}>
          {sucha ? "duża – płaz się odwadnia" : "mała"}
        </T>
        <T x={52} y={584} size={20} color={B.dim}>
          {sucha ? "sucha skóra nie przepuszcza tlenu" : "tlen najpierw rozpuszcza się w śluzie"}
        </T>
      </SvgPart>
    </SvgStage>
  );
}
