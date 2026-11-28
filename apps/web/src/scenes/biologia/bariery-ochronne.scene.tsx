/**
 * Nieswoiste bariery ochronne (2D, SVG) – dwa widoki tej samej sceny.
 *
 * „mapa”: schematyczna sylwetka z drogami, którymi drobnoustroje (różowe) próbują dostać się do organizmu,
 * i barierami, które je zatrzymują: skóra, łzy i ślina z lizozymem, śluz i rzęski dróg oddechowych, kaszel
 * i kichanie, sok żołądkowy, mikrobiota jelit. Kolor = sposób działania (jak w tabeli lekcji):
 * mechaniczna – niebieski, chemiczna – bursztynowy, biologiczna – zielony.
 *
 * „tchawica”: nabłonek migawkowy w powiększeniu. Rzęski przesuwają warstwę śluzu z uwięzionymi drobnoustrojami
 * i pyłem ku gardłu. Przełącznik „dym tytoniowy” unieruchamia rzęski – śluz przestaje odpływać i zalega.
 *
 * Elementy (id → YAML `parts`): mapa – "skora", "lizozym", "sluz", "kaszel", "zoladek", "mikrobiota";
 * powiększenie – "sluz", "rzeski", "dym". Wybranie elementu z drugiego widoku samo przełącza widok.
 * Stan (`state` / `controls` / `params`):
 *   widok ("mapa")      – "mapa" | "tchawica",
 *   dym    (false)      – dym tytoniowy w drogach oddechowych,
 *   odtwarzaj (false)   – ruch rzęsek i śluzu w powiększeniu (wyłączony = nieruchomy rysunek),
 *   uklad ("auto")      – "waski" | "szeroki" wymusza szerokość rysunku.
 * Rysunek jest schematem: proporcje narządów i rozmiary drobnoustrojów są umowne.
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { BODY, C_GERM, F, Germ as GermBase, H, HALO, HEAD, HEAD_CY, HEAD_RX, HEAD_RY, Sylwetka, bodyAxis, useSceneWidth, useSwitchOnPlay, useSyncOnSelect, useVisible } from "./bariery-ochronne-wspolne";
import { B, FONT } from "./svg-wspolne";

const C_MECH = B.cyan;
const C_CHEM = B.sun;
const C_BIO = B.mint;
const C_SMOKE = "#a3a1b3";

const MAP_ONLY = new Set(["skora", "lizozym", "kaszel", "zoladek", "mikrobiota"]);
const ZOOM_ONLY = new Set(["rzeski", "dym"]);

/** Drobnoustrój w skali mapy; `dead` = zniszczony przez barierę. */
function Germ({ x, y, s = 0.6, dead }: { x: number; y: number; s?: number; dead?: boolean }) {
  return <GermBase x={x} y={y} s={s} variant={dead ? "martwy" : "zywy"} />;
}

type Kind = "mech" | "chem" | "bio" | "both";
const kindColor = (k: Kind) => (k === "chem" ? C_CHEM : k === "bio" ? C_BIO : C_MECH);

function Chip({ x, y, kind }: { x: number; y: number; kind: Kind }) {
  return kind === "both" ? (
    <g>
      <path d={`M${x} ${y + 4} a4 4 0 0 1 4 -4 h5 v16 h-5 a4 4 0 0 1 -4 -4 Z`} fill={C_MECH} />
      <path d={`M${x + 9} ${y} h5 a4 4 0 0 1 4 4 v8 a4 4 0 0 1 -4 4 h-5 Z`} fill={C_CHEM} />
    </g>
  ) : (
    <rect x={x} y={y} width={18} height={16} rx={4} fill={kindColor(kind)} />
  );
}

const STOMACH = "M8 316 C30 306 58 318 56 342 C54 364 28 372 6 362 C-6 356 -4 344 6 340 C14 336 12 326 8 316 Z";
const GUT = "M-58 396 H58 a11 11 0 0 1 0 22 H-58 a11 11 0 0 0 0 22 H58 a11 11 0 0 1 0 22 H-58 a11 11 0 0 0 0 22 H58";

/* ───────────────────────── widok 1: mapa barier ───────────────────────── */

function Mapa({ W, dym }: { W: number; dym: boolean }) {
  const cx = bodyAxis(W);
  const listX = cx + 152;
  const friendly = useMemo(() => {
    const rnd = seeded(41);
    return Array.from({ length: 22 }, (_, i) => ({ x: -54 + ((i * 37) % 108) + (rnd() - 0.5) * 6, y: 396 + (i % 5) * 22 + (rnd() - 0.5) * 5 }));
  }, []);

  const rows: { id: string; name: string; sub?: string; y: number; kind: Kind; to: [number, number]; alert?: boolean }[] = [
    { id: "lizozym", name: "łzy i ślina", sub: "lizozym", y: 44, kind: "chem", to: [36, 68] },
    { id: "kaszel", name: "kaszel i kichanie", y: 112, kind: "mech", to: [92, 106] },
    { id: "sluz", name: "śluz i rzęski", sub: dym ? "dym: rzęski stoją" : "tchawica i oskrzela", y: 168, kind: "mech", to: [8, 166], alert: dym },
    { id: "skora", name: "skóra", sub: "naskórek, pH ok. 5", y: 252, kind: "both", to: [114, 240] },
    { id: "zoladek", name: "sok żołądkowy", sub: "kwas solny, pH ok. 2", y: 338, kind: "chem", to: [58, 336] },
    { id: "mikrobiota", name: "mikrobiota jelit", sub: "pożyteczne bakterie", y: 440, kind: "bio", to: [68, 438] },
  ];
  const row = (id: string) => {
    const r = rows.find((q) => q.id === id)!;
    const col = r.kind === "both" ? C_MECH : kindColor(r.kind);
    return (
      <g>
        <path d={`M${listX - 8} ${r.y - 8} L${cx + r.to[0]} ${r.to[1]}`} stroke={col} strokeWidth={1.6} opacity={0.65} fill="none" />
        <circle cx={cx + r.to[0]} cy={r.to[1]} r={3.2} fill={col} />
        <Chip x={listX} y={r.y - 16} kind={r.kind} />
        <text x={listX + 26} y={r.y} fontSize={F} fontWeight={700} fill={B.text} fontFamily={FONT}>
          {r.name}
        </text>
        {r.sub && (
          <text x={listX + 26} y={r.y + 27} fontSize={F - 1} fill={r.alert ? C_GERM : B.muted} fontWeight={r.alert ? 700 : 400} fontFamily={FONT}>
            {r.sub}
          </text>
        )}
      </g>
    );
  };

  return (
    <>
      {/* sylwetka – tło, płuca, przełyk */}
      <Sylwetka cx={cx} />
      <g transform={`translate(${cx} 0)`} pointerEvents="none">
        <ellipse cx={-40} cy={242} rx={33} ry={52} fill="rgba(111,205,230,0.06)" stroke={B.line} />
        <ellipse cx={40} cy={242} rx={33} ry={52} fill="rgba(111,205,230,0.06)" stroke={B.line} />
        <path d="M6 126 C12 200 10 280 12 314" stroke={B.dim} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.55} />
        <path d="M5 362 Q-40 368 -58 394" stroke={C_BIO} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.22} />
      </g>

      {/* skóra: zrogowaciały naskórek (ściana) i kwaśny płaszcz */}
      <SvgPart id="skora" anchor={[cx - 110, 262]}>
        <g transform={`translate(${cx} 0)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={BODY} stroke={C_CHEM} strokeWidth={11} opacity={0.3} />
          <ellipse cy={HEAD_CY} rx={HEAD_RX} ry={HEAD_RY} stroke={C_CHEM} strokeWidth={11} opacity={0.3} />
          <path d={BODY} stroke={C_MECH} strokeWidth={4} />
          <path d={HEAD} stroke={C_MECH} strokeWidth={4} />
          <Germ x={-134} y={232} />
          <Germ x={-138} y={268} />
          <Germ x={-134} y={304} />
        </g>
        {row("skora")}
      </SvgPart>

      {/* łzy i ślina z lizozymem */}
      <SvgPart id="lizozym" anchor={[cx - 20, 60]}>
        <g transform={`translate(${cx} 0)`}>
          <ellipse cx={-20} cy={60} rx={11} ry={6.5} fill="#131124" stroke={B.text} strokeWidth={2.2} />
          <ellipse cx={20} cy={60} rx={11} ry={6.5} fill="#131124" stroke={B.text} strokeWidth={2.2} />
          <circle cx={-20} cy={60} r={3} fill={B.text} />
          <circle cx={20} cy={60} r={3} fill={B.text} />
          {/* łzy */}
          <path d="M-34 62 q-5.5 10 0 14 q5.5 -4 0 -14 Z M34 62 q-5.5 10 0 14 q5.5 -4 0 -14 Z" fill={C_CHEM} />
          {/* usta i ślina */}
          <path d="M-15 100 Q0 109 15 100" stroke={B.text} strokeWidth={2.6} strokeLinecap="round" fill="none" />
          <circle cx={-9} cy={110} r={3.2} fill={C_CHEM} />
          <circle cx={0} cy={113} r={3.2} fill={C_CHEM} />
          <circle cx={9} cy={110} r={3.2} fill={C_CHEM} />
          <Germ x={-76} y={44} />
          <Germ x={-64} y={70} dead />
        </g>
        {row("lizozym")}
      </SvgPart>

      {/* kaszel i kichanie */}
      <SvgPart id="kaszel" anchor={[cx + 74, 92]}>
        <g transform={`translate(${cx} 0)`} stroke={C_MECH} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M24 98 L60 90 M53 86 L60 90 L55 96" />
          <path d="M26 105 L66 106 M60 101 L66 106 L60 111" />
          <path d="M24 112 L60 122 M55 116 L60 122 L52 124" />
          <Germ x={73} y={86} s={0.5} />
          <Germ x={81} y={107} s={0.5} />
          <Germ x={72} y={127} s={0.5} />
        </g>
        {row("kaszel")}
      </SvgPart>

      {/* śluz i rzęski dróg oddechowych */}
      <SvgPart id="sluz" anchor={[cx - 2, 150]}>
        <g transform={`translate(${cx} 0)`} fill="none" strokeLinecap="round">
          <path d="M0 128 V196 M0 196 Q-4 214 -28 226 M0 196 Q4 214 28 226" stroke={dym ? C_SMOKE : C_MECH} strokeWidth={10} />
          <path d="M0 128 V196 M0 196 Q-4 214 -28 226 M0 196 Q4 214 28 226" stroke="#131124" strokeWidth={4} />
          {dym && (
            <g fill={C_SMOKE} stroke="none" opacity={0.75}>
              <circle cx={-58} cy={118} r={8} />
              <circle cx={-70} cy={106} r={6} />
              <circle cx={-44} cy={126} r={5} />
              <circle cx={0} cy={150} r={3} />
              <circle cx={0} cy={176} r={3} />
            </g>
          )}
        </g>
        {row("sluz")}
      </SvgPart>

      {/* sok żołądkowy */}
      <SvgPart id="zoladek" anchor={[cx + 26, 340]}>
        <g transform={`translate(${cx} 0)`}>
          <path d={STOMACH} fill={C_CHEM} fillOpacity={0.3} stroke={C_CHEM} strokeWidth={2.4} strokeLinejoin="round" />
          <Germ x={22} y={330} s={0.5} dead />
          <Germ x={38} y={348} s={0.5} dead />
          <Germ x={14} y={352} s={0.5} dead />
        </g>
        {row("zoladek")}
      </SvgPart>

      {/* mikrobiota jelit */}
      <SvgPart id="mikrobiota" anchor={[cx, 440]}>
        <g transform={`translate(${cx} 0)`}>
          <path d={GUT} stroke={C_BIO} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.28} />
          {friendly.map((p, i) => (
            <rect key={i} x={p.x - 5} y={p.y - 2.6} width={10} height={5.2} rx={2.6} fill={C_BIO} transform={`rotate(${(i * 47) % 180} ${p.x} ${p.y})`} />
          ))}
          <Germ x={48} y={462} s={0.5} />
        </g>
        {row("mikrobiota")}
      </SvgPart>

      {/* legenda: sposób działania */}
      <g fontFamily={FONT} fontSize={F - 1} fill={B.muted}>
        {(
          [
            ["mech", "mechaniczna", 16],
            ["chem", "chemiczna", 200],
            ["bio", "biologiczna", 360],
          ] as const
        ).map(([k, t, x]) => (
          <g key={k}>
            <Chip x={x} y={562} kind={k} />
            <text x={x + 26} y={577}>
              {t}
            </text>
          </g>
        ))}
      </g>
    </>
  );
}

/* ───────────────────────── widok 2: tchawica w powiększeniu ───────────────────────── */

function Tchawica({ W, dym, play, uid }: { W: number; dym: boolean; play: boolean; uid: string }) {
  const x0 = 16;
  const x1 = W - 16;
  const pw = x1 - x0;
  const top = 16;
  const bottom = 432;
  const mucusTop = dym ? 222 : 248;
  const mucusBottom = 302;
  const base = 352; // podstawa rzęsek = górna powierzchnia komórek
  const cellW = 46;
  const nCells = Math.ceil(pw / cellW);

  const trapped = useMemo(() => {
    const rnd = seeded(9);
    return Array.from({ length: 26 }, (_, i) => ({ u: (i + rnd() * 0.7) / 26, v: 0.15 + rnd() * 0.7, germ: i % 2 === 0, extra: i % 13 >= 8 }));
  }, []);
  const floating = useMemo(() => {
    const rnd = seeded(15);
    return Array.from({ length: 16 }, (_, i) => ({ u: 0.04 + rnd() * 0.92, v: rnd(), germ: i % 3 === 0, r: 3 + rnd() * 2.5, smoke: i >= 6 }));
  }, []);

  const moving = play && !dym;
  const band = (shift: number) =>
    trapped
      .filter((t) => dym || !t.extra)
      .map((t, i) => {
        const x = x0 + t.u * pw + shift;
        const y = mucusTop + 8 + t.v * (mucusBottom - mucusTop - 14);
        return t.germ ? <Germ key={`${shift}-${i}`} x={x} y={y} s={0.62} /> : <circle key={`${shift}-${i}`} cx={x} cy={y} r={4.2} fill={C_SMOKE} />;
      });

  // falisty górny brzeg śluzu
  const wave = (() => {
    let d = `M${x0 - pw} ${mucusTop}`;
    for (let x = x0 - pw; x < x1 + pw; x += 48) d += ` q12 -7 24 0 t24 0`;
    return `${d} V${mucusBottom + 46} H${x0 - pw} Z`;
  })();

  return (
    <>
      <defs>
        <clipPath id={`${uid}-zoom`}>
          <rect x={x0} y={top} width={pw} height={bottom - top} rx={16} />
        </clipPath>
        <linearGradient id={`${uid}-air`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1d1a33" />
          <stop offset="1" stopColor="#131124" />
        </linearGradient>
        <style>{`
          @keyframes ${uid}-flow { from { transform: translateX(0px); } to { transform: translateX(${pw}px); } }
          .${uid}-flow { animation: ${uid}-flow 11s linear infinite; }
          @keyframes ${uid}-beat { 0% { transform: skewX(-24deg); } 35% { transform: skewX(26deg); } 100% { transform: skewX(-24deg); } }
          .${uid}-beat { transform-box: fill-box; transform-origin: 50% 100%; animation: ${uid}-beat 0.9s ease-in-out infinite; }
        `}</style>
      </defs>

      <rect x={x0} y={top} width={pw} height={bottom - top} rx={16} fill={`url(#${uid}-air)`} stroke={B.line} strokeWidth={1.5} />
      <g clipPath={`url(#${uid}-zoom)`}>
        {/* światło tchawicy: wdychane powietrze z pyłem i drobnoustrojami, ewentualnie dym */}
        <SvgPart id="dym" anchor={[x1 - 60, 96]}>
          {floating
            .filter((p) => !p.smoke)
            .map((p, i) => {
              const x = x0 + p.u * pw;
              const y = 70 + p.v * 122;
              return p.germ ? <Germ key={i} x={x} y={y} s={0.62} /> : <circle key={i} cx={x} cy={y} r={p.r} fill={C_SMOKE} opacity={0.8} />;
            })}
          {dym &&
            floating
              .filter((p) => p.smoke)
              .map((p, i) => <circle key={`s${i}`} cx={x0 + p.u * pw} cy={66 + p.v * 140} r={10 + p.r * 2.4} fill={C_SMOKE} opacity={0.3} />)}
          <rect x={x1 - 80} y={76} width={40} height={40} fill="transparent" />
        </SvgPart>

        {/* śluz z uwięzionymi drobnoustrojami */}
        <SvgPart id="sluz" anchor={[x0 + pw * 0.5, (mucusTop + mucusBottom) / 2]}>
          <g className={moving ? `${uid}-flow` : undefined}>
            <path d={wave} fill={C_CHEM} fillOpacity={0.22} stroke={C_CHEM} strokeOpacity={0.55} strokeWidth={1.5} />
            {band(0)}
            {band(-pw)}
          </g>
        </SvgPart>

        {/* nabłonek migawkowy: komórki z rzęskami */}
        <SvgPart id="rzeski" anchor={[x0 + pw * 0.78, base + 34]}>
          {Array.from({ length: nCells }, (_, c) => {
            const cxl = x0 + c * cellW;
            const goblet = c % 5 === 3;
            return (
              <g key={c}>
                <rect x={cxl + 1.5} y={base} width={cellW - 3} height={bottom - base + 20} rx={7} fill={goblet ? "rgba(236,195,90,0.14)" : "rgba(111,205,230,0.12)"} stroke={goblet ? C_CHEM : C_MECH} strokeOpacity={0.55} strokeWidth={1.5} />
                <ellipse cx={cxl + cellW / 2} cy={base + 42} rx={9} ry={11} fill={goblet ? C_CHEM : C_MECH} opacity={0.35} />
                {!goblet && (
                  <g
                    className={moving ? `${uid}-beat` : undefined}
                    style={moving ? { animationDelay: `${(-c * 0.11).toFixed(2)}s` } : undefined}
                    stroke={dym ? C_SMOKE : C_MECH}
                    strokeWidth={3}
                    strokeLinecap="round"
                    fill="none"
                  >
                    {Array.from({ length: 5 }, (_, j) => {
                      const x = cxl + 7 + j * 8;
                      // dym: rzęski oklapnięte i nieruchome; bez dymu: wyprostowane (w ruchu pochylają się falą)
                      return dym ? <path key={j} d={`M${x} ${base} q-3 -9 -14 -12`} /> : <path key={j} d={`M${x} ${base} q${moving ? 0 : 5} -22 ${moving ? 0 : 10} -46`} />;
                    })}
                  </g>
                )}
              </g>
            );
          })}
        </SvgPart>
      </g>

      {/* napisy na rysunku */}
      <g fontFamily={FONT} fontSize={F} paintOrder="stroke" stroke={HALO} strokeWidth={6} strokeLinejoin="round" pointerEvents="none">
        <text x={x0 + 16} y={top + 34} fontWeight={700} fill={B.text}>
          tchawica w powiększeniu
        </text>
        <text x={x0 + 16} y={mucusBottom - 12} fill={C_CHEM} fontWeight={700}>
          śluz
        </text>
        <text x={x0 + 16} y={base - 10} fill={dym ? C_SMOKE : C_MECH} fontWeight={700}>
          rzęski
        </text>
        <text x={x0 + 16} y={bottom - 14} fill={B.muted}>
          komórki nabłonka
        </text>
      </g>
      {/* kierunek odpływu śluzu */}
      {dym ? (
        <text x={x1 - 16} y={mucusTop - 14} textAnchor="end" fontSize={F} fontWeight={700} fill={C_GERM} fontFamily={FONT} paintOrder="stroke" stroke={HALO} strokeWidth={6} strokeLinejoin="round">
          śluz zalega
        </text>
      ) : (
        <g pointerEvents="none">
          <text x={x1 - 62} y={mucusTop - 26} textAnchor="end" fontSize={F} fontWeight={700} fill={B.accent} fontFamily={FONT} paintOrder="stroke" stroke={HALO} strokeWidth={6} strokeLinejoin="round">
            do gardła
          </text>
          <path d={`M${x1 - 52} ${mucusTop - 34} h30 m-10 -9 l10 9 l-10 9`} stroke={B.accent} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      )}

      {/* stan słownie */}
      <g fontFamily={FONT} fontSize={F} fill={B.muted}>
        <text x={x0 + 4} y={472}>
          rzęski:{" "}
          <tspan fill={dym ? C_GERM : B.text} fontWeight={700}>
            {dym ? "unieruchomione przez dym" : "przesuwają śluz"}
          </tspan>
        </text>
        <text x={x0 + 4} y={506}>
          drobnoustroje:{" "}
          <tspan fill={dym ? C_GERM : B.text} fontWeight={700}>
            {dym ? "zostają w oskrzelach" : "odpływają ze śluzem"}
          </tspan>
        </text>
      </g>
      <g fontFamily={FONT} fontSize={F - 1} fill={B.muted}>
        <Germ x={x0 + 14} y={569} s={0.62} />
        <text x={x0 + 32} y={577}>
          drobnoustroje
        </text>
        <circle cx={x0 + 212} cy={569} r={4.6} fill={C_SMOKE} />
        <text x={x0 + 226} y={577}>
          pył
        </text>
        {dym && (
          <>
            <circle cx={x0 + 304} cy={568} r={11} fill={C_SMOKE} opacity={0.4} />
            <text x={x0 + 324} y={577}>
              dym tytoniowy
            </text>
          </>
        )}
      </g>
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function BarieryOchronne() {
  const uid = useId().replace(/:/g, "");
  const scene = useScene();
  const widok = String(useSceneValue("widok", "mapa"));
  const dymIn = !!useSceneValue("dym", false);
  const playOn = !!useSceneValue("odtwarzaj", false);
  // ruch widać tylko w powiększeniu – włączenie odtwarzania na mapie przenosi do tchawicy
  useSwitchOnPlay("odtwarzaj", "widok", "tchawica");
  const { ref, W } = useSceneWidth<SVGSVGElement>();
  // rzęski biją w pętli tylko wtedy, gdy odtwarzanie jest włączone, scena jest na ekranie i ruch nie jest ograniczony
  const visible = useVisible(ref);
  const play = playOn && visible && scene.motion > 0;

  // element wybrany przez ucznia albo wskazany przez krok może należeć tylko do jednego z widoków:
  // rysunek przełącza się od razu, a kontrolki pod sceną dostają te same wartości
  useSyncOnSelect((id) => (id === "dym" ? { widok: "tchawica", dym: true } : ZOOM_ONLY.has(id) ? { widok: "tchawica" } : MAP_ONLY.has(id) ? { widok: "mapa" } : null));
  const sel = scene.active ?? scene.focus;
  const zoom = sel && ZOOM_ONLY.has(sel) ? true : sel && MAP_ONLY.has(sel) ? false : widok === "tchawica";
  const dym = dymIn || sel === "dym";

  const describe = zoom
    ? `Tchawica w powiększeniu: komórki nabłonka z rzęskami, nad nimi warstwa śluzu z uwięzionymi drobnoustrojami. ${dym ? "Dym tytoniowy unieruchomił rzęski – śluz zalega." : "Rzęski przesuwają śluz w stronę gardła."}`
    : `Mapa nieswoistych barier ochronnych: łzy i ślina z lizozymem, kaszel i kichanie, śluz i rzęski dróg oddechowych, skóra, sok żołądkowy, mikrobiota jelit.${dym ? " Dym tytoniowy unieruchamia rzęski." : ""}`;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={describe}>
      {zoom ? <Tchawica W={W} dym={dym} play={play} uid={uid} /> : <Mapa W={W} dym={dym} />}
    </SvgStage>
  );
}
