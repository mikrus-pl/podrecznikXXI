// zespół: c8
/**
 * Próba jodowa: wykrywanie skrobi płynem Lugola (SVG, bez three.js) – chemia kl. VIII, lekcja „Laboratorium:
 * skrobia, celuloza i wykrywanie skrobi jodem” (i powtórka działu).
 *
 * Z lewej spodeczek z próbką z lekcji (`probka`) i zakraplacz z płynem Lugola (roztwór I₂ w wodnym roztworze KI,
 * żółtobrunatny). Przycisk „Dodaj płyn Lugola” (pauza / dalej / od nowa): kropla spada na próbkę; jeśli jest w niej
 * skrobia, plama ciemnieje do granatowoczarnej, w przeciwnym razie zostaje żółtobrunatna. Ograniczenie ruchu –
 * od razu wynik.
 * Z prawej lupa: skrobia – łańcuch zwinięty w spiralę, cząsteczki jodu wsuwają się do jej wnętrza; celuloza – proste
 * łańcuchy ułożone ciasno obok siebie, jod nie ma gdzie wejść; inne próbki – nie ma spirali skrobi (małe cząsteczki
 * cukrów, tłuszcz, białko albo sama woda), jod zostaje w roztworze.
 * Wyniki – dokładnie jak w tabeli z lekcji: ziemniak, chleb, mąka z wodą, ugotowany ryż – granatowoczarna;
 * dojrzałe jabłko, cukier, masło, białko jaja, twaróg, wata (celuloza), woda (próba kontrolna) – żółtobrunatna.
 * Umowność: lupa pokazuje kilka cząsteczek, kształty uproszczone, nie w skali.
 *
 * Elementy (`parts`): "probka", "zakraplacz", "plama", "skrobia", "celuloza", "jod", "wynik".
 * Stan (`controls` / `state` / `params`): probka ("ziemniak" | "chleb" | "maka" | "ryz" | "jablko" | "cukier" |
 *   "maslo" | "bialko" | "twarog" | "wata" | "woda"), etap (0 – przed, 1 – po; bez odtwarzania),
 *   wniosek (true; false zakrywa wynik – pytanie w kroku przewodnika).
 */
import { useId, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { Atom, C, clamp, lerp, losowe, mieszajKolor } from "./svg-wspolne";
import { FS, Rownanie, Tekst } from "./stracanie-osadow-wspolne";

type Probka = "ziemniak" | "chleb" | "maka" | "ryz" | "jablko" | "cukier" | "maslo" | "bialko" | "twarog" | "wata" | "woda";
type Lupa = "skrobia" | "celuloza" | "cukry" | "tluszcz" | "bialko" | "woda";

const LUGOL = "#b8742a"; // żółtobrunatny
const GRANAT = "#1b1d52"; // granatowoczarny
const SKROBIA = "#e9dcb4"; // łańcuch cukrowy – jak pierścienie w `chemia/sacharoza-z-glukozy-i-fruktozy`
const BIALKO = "#efb07c";
const T = 4;

const PROBKI: Record<Probka, { nazwa: string; skrobia: boolean; lupa: Lupa; opis: string }> = {
  ziemniak: { nazwa: "plasterek ziemniaka", skrobia: true, lupa: "skrobia", opis: "skrobia" },
  chleb: { nazwa: "chleb", skrobia: true, lupa: "skrobia", opis: "skrobia" },
  maka: { nazwa: "mąka pszenna z wodą", skrobia: true, lupa: "skrobia", opis: "skrobia" },
  ryz: { nazwa: "ugotowany ryż", skrobia: true, lupa: "skrobia", opis: "skrobia" },
  jablko: { nazwa: "dojrzałe jabłko", skrobia: false, lupa: "cukry", opis: "głównie cukry proste" },
  cukier: { nazwa: "cukier (sacharoza)", skrobia: false, lupa: "cukry", opis: "dwucukier – małe cząsteczki" },
  maslo: { nazwa: "masło", skrobia: false, lupa: "tluszcz", opis: "głównie tłuszcz" },
  bialko: { nazwa: "białko jaja kurzego", skrobia: false, lupa: "bialko", opis: "białko i woda" },
  twarog: { nazwa: "naturalny twaróg", skrobia: false, lupa: "bialko", opis: "głównie białko i tłuszcz" },
  wata: { nazwa: "wata bawełniana", skrobia: false, lupa: "celuloza", opis: "celuloza – proste łańcuchy" },
  woda: { nazwa: "woda (próba kontrolna)", skrobia: false, lupa: "woda", opis: "sama woda" },
};

/* ── spodeczek i próbki ── */
const SX = 150;
const SY = 300;

function RysProbka({ p }: { p: Probka }): ReactElement {
  const r = losowe(7);
  switch (p) {
    case "ziemniak":
      return (
        <g>
          <path d={`M${SX - 70},${SY - 6} C${SX - 72},${SY - 44} ${SX + 66},${SY - 50} ${SX + 72},${SY - 10} C${SX + 76},${SY + 22} ${SX - 66},${SY + 26} ${SX - 70},${SY - 6} Z`} fill="#c9a46a" />
          <path d={`M${SX - 62},${SY - 8} C${SX - 62},${SY - 38} ${SX + 58},${SY - 42} ${SX + 64},${SY - 10} C${SX + 66},${SY + 14} ${SX - 58},${SY + 18} ${SX - 62},${SY - 8} Z`} fill="#efe3b0" />
        </g>
      );
    case "chleb":
      return (
        <g>
          <path d={`M${SX - 64},${SY + 10} L${SX - 64},${SY - 34} C${SX - 84},${SY - 40} ${SX - 76},${SY - 80} ${SX - 34},${SY - 76} C${SX - 10},${SY - 96} ${SX + 30},${SY - 92} ${SX + 44},${SY - 74} C${SX + 82},${SY - 78} ${SX + 84},${SY - 40} ${SX + 64},${SY - 34} L${SX + 64},${SY + 10} Z`} fill="#b47a3e" />
          <path d={`M${SX - 56},${SY + 4} L${SX - 56},${SY - 38} C${SX - 72},${SY - 44} ${SX - 64},${SY - 70} ${SX - 32},${SY - 66} C${SX - 10},${SY - 84} ${SX + 26},${SY - 80} ${SX + 40},${SY - 64} C${SX + 70},${SY - 68} ${SX + 72},${SY - 42} ${SX + 56},${SY - 38} L${SX + 56},${SY + 4} Z`} fill="#ecd5a2" />
        </g>
      );
    case "maka":
      return <path d={`M${SX - 60},${SY} C${SX - 66},${SY - 26} ${SX - 20},${SY - 38} ${SX + 10},${SY - 30} C${SX + 50},${SY - 40} ${SX + 72},${SY - 16} ${SX + 58},${SY + 4} C${SX + 40},${SY + 20} ${SX - 50},${SY + 22} ${SX - 60},${SY} Z`} fill="#f1ece0" />;
    case "ryz":
      return (
        <g fill="#f4f1e8" stroke="#cfc8b4" strokeWidth={0.8}>
          {Array.from({ length: 34 }, (_, i) => {
            const a = r() * Math.PI * 2;
            const d = Math.sqrt(r());
            return <ellipse key={i} cx={SX + Math.cos(a) * d * 60} cy={SY - 14 + Math.sin(a) * d * 24} rx={10} ry={4.5} transform={`rotate(${r() * 180} ${SX + Math.cos(a) * d * 60} ${SY - 14 + Math.sin(a) * d * 24})`} />;
          })}
        </g>
      );
    case "jablko":
      return (
        <g>
          <path d={`M${SX - 72},${SY - 10} C${SX - 64},${SY - 70} ${SX + 64},${SY - 70} ${SX + 72},${SY - 10} Z`} fill="#b8323a" />
          <path d={`M${SX - 64},${SY - 12} C${SX - 56},${SY - 62} ${SX + 56},${SY - 62} ${SX + 64},${SY - 12} Z`} fill="#f4e7b4" />
          <ellipse cx={SX - 10} cy={SY - 30} rx={4} ry={7} fill="#5a3a22" transform={`rotate(-20 ${SX - 10} ${SY - 30})`} />
          <ellipse cx={SX + 10} cy={SY - 30} rx={4} ry={7} fill="#5a3a22" transform={`rotate(20 ${SX + 10} ${SY - 30})`} />
        </g>
      );
    case "cukier":
      return (
        <g fill="#f7f6f2" stroke="#c9c6d6" strokeWidth={0.8}>
          {Array.from({ length: 30 }, (_, i) => {
            const x = SX + (r() - 0.5) * 110;
            const y = SY - 10 + (r() - 0.5) * 34;
            return <rect key={i} x={x - 4} y={y - 4} width={8} height={8} transform={`rotate(${r() * 90} ${x} ${y})`} />;
          })}
        </g>
      );
    case "maslo":
      return (
        <g>
          <path d={`M${SX - 56},${SY - 4} L${SX - 40},${SY - 46} L${SX + 64},${SY - 46} L${SX + 50},${SY - 4} Z`} fill="#f6e49a" />
          <path d={`M${SX - 56},${SY - 4} L${SX + 50},${SY - 4} L${SX + 50},${SY + 12} L${SX - 56},${SY + 12} Z`} fill="#e6cc6e" />
          <path d={`M${SX + 50},${SY - 4} L${SX + 64},${SY - 46} L${SX + 64},${SY - 30} L${SX + 50},${SY + 12} Z`} fill="#d7bb5c" />
        </g>
      );
    case "bialko":
      return <path d={`M${SX - 70},${SY - 4} C${SX - 76},${SY - 34} ${SX - 20},${SY - 40} ${SX + 14},${SY - 32} C${SX + 60},${SY - 40} ${SX + 80},${SY - 12} ${SX + 62},${SY + 6} C${SX + 40},${SY + 20} ${SX - 58},${SY + 20} ${SX - 70},${SY - 4} Z`} fill="rgba(240,236,214,0.32)" stroke="rgba(240,236,214,0.6)" strokeWidth={1.4} />;
    case "twarog":
      return (
        <g fill="#f4f1ea" stroke="#d6d0c0" strokeWidth={0.8}>
          {Array.from({ length: 16 }, (_, i) => {
            const x = SX + (r() - 0.5) * 112;
            const y = SY - 14 + (r() - 0.5) * 36;
            const s = 9 + r() * 8;
            return <path key={i} d={`M${x - s},${y} C${x - s},${y - s} ${x + s},${y - s} ${x + s},${y} C${x + s},${y + s * 0.7} ${x - s},${y + s * 0.7} ${x - s},${y} Z`} />;
          })}
        </g>
      );
    case "wata":
      return (
        <path
          d={`M${SX - 66},${SY} C${SX - 84},${SY - 18} ${SX - 60},${SY - 46} ${SX - 36},${SY - 38} C${SX - 30},${SY - 64} ${SX + 6},${SY - 66} ${SX + 14},${SY - 46} C${SX + 30},${SY - 66} ${SX + 66},${SY - 54} ${SX + 58},${SY - 30} C${SX + 84},${SY - 22} ${SX + 74},${SY + 8} ${SX + 50},${SY + 6} C${SX + 30},${SY + 16} ${SX - 40},${SY + 16} ${SX - 66},${SY} Z`}
          fill="#f7f7fb"
          stroke="#d4d6e4"
          strokeWidth={1.2}
        />
      );
    default:
      return <ellipse cx={SX} cy={SY - 8} rx={56} ry={16} fill="rgba(74,168,255,0.22)" stroke="rgba(74,168,255,0.55)" strokeWidth={1.4} />;
  }
}

/* ── lupa ── */
const LX = 440;
const LY = 262;
const LR = 142;

/** Spirala skrobi: punkty w rzucie z boku (x wzdłuż osi, y = sin, z = cos – przód / tył). */
function spirala() {
  const pts: { x: number; y: number; z: number }[] = [];
  for (let i = 0; i <= 120; i++) {
    const t = i / 120;
    const a = t * Math.PI * 2 * 4.2;
    pts.push({ x: LX - 150 + t * 300, y: LY + Math.sin(a) * 34, z: Math.cos(a) });
  }
  return pts;
}
const SPIR = spirala();

export default function ProbaJodowaSkrobia() {
  const scene = useScene();
  const uid = useId().replace(/:/g, "");
  const pIn = String(useSceneValue("probka", "ziemniak"));
  const etap = Number(useSceneValue("etap", 0));
  const pokazWniosek = useSceneValue<unknown>("wniosek", true) !== false;
  const probka: Probka = pIn in PROBKI ? (pIn as Probka) : "ziemniak";
  const dane = PROBKI[probka];
  const play = usePlay(`${probka}|${etap}|${scene.step}`, T, scene.motion > 0);
  const p = play.faza === "idle" ? (etap >= 1 ? 1 : 0) : play.t / T;

  const spad = clamp((p - 0.08) / 0.17, 0, 1); // kropla spada
  const kropla = p >= 0.25;
  const zmiana = clamp((p - 0.3) / 0.45, 0, 1); // barwa plamy
  const kolorPlamy = dane.skrobia ? mieszajKolor(LUGOL, GRANAT, zmiana) : LUGOL;
  const wsun = clamp((p - 0.3) / 0.6, 0, 1); // jod wchodzi do spirali
  const po = p >= 0.75;
  const ZX = SX;
  const ZY = 116;

  // cząsteczki jodu I₂ w lupie: przed dodaniem – brak; potem wpływają z prawej góry; w skrobi – na oś spirali
  const jod = Array.from({ length: 5 }, (_, i) => {
    const r = losowe(90 + i);
    const startX = LX + 60 + r() * 70;
    const startY = LY - 120 + r() * 40;
    const wolnyX = LX - 110 + r() * 220;
    const wolnyY = dane.lupa === "celuloza" ? (i % 2 ? LY - 100 : LY + 96) + (r() - 0.5) * 16 : LY - 90 + r() * 180;
    const osX = LX - 116 + i * 58;
    const wej = clamp((p - 0.28) / 0.25, 0, 1);
    const [cx, cy] = dane.lupa === "skrobia" ? [lerp(lerp(startX, osX, 0.2), osX, wsun), lerp(startY, LY, wsun)] : [lerp(startX, wolnyX, wej), lerp(startY, wolnyY, wej)];
    const kat = dane.lupa === "skrobia" ? lerp(40, 0, wsun) : 25 + i * 50;
    return { cx, cy, kat, op: clamp((p - 0.26) / 0.06, 0, 1) };
  });
  const rysujJod = (key: string, front: boolean) =>
    jod.map((j, i) => {
      if (j.op <= 0) return null;
      // w spirali: jod jest „w środku” – rysujemy go między tylną a przednią częścią łańcucha
      if (dane.lupa === "skrobia" && wsun > 0.5 && front) return null;
      if (!(dane.lupa === "skrobia" && wsun > 0.5) && !front) return null;
      const a = (j.kat * Math.PI) / 180;
      const dx = Math.cos(a) * 9;
      const dy = Math.sin(a) * 9;
      return (
        <g key={`${key}${i}`} opacity={j.op}>
          <Atom x={j.cx - dx} y={j.cy - dy} el="I" r={10} podpis={false} />
          <Atom x={j.cx + dx} y={j.cy + dy} el="I" r={10} podpis={false} />
        </g>
      );
    });

  // spirala: tył (z < 0) i przód (z ≥ 0) jako osobne odcinki
  const odcinki = (przod: boolean) => {
    const out: string[] = [];
    let cur: string[] = [];
    SPIR.forEach((q) => {
      if (q.z >= 0 === przod) cur.push(`${q.x.toFixed(1)},${q.y.toFixed(1)}`);
      else if (cur.length) {
        out.push(cur.join(" "));
        cur = [];
      }
    });
    if (cur.length) out.push(cur.join(" "));
    return out;
  };

  const rnd = losowe(3);
  const male = Array.from({ length: 9 }, () => [LX - 100 + rnd() * 200, LY - 90 + rnd() * 180] as [number, number]);
  const etykieta = play.faza === "idle" && etap >= 1 ? "Od nowa" : napisGuzika(play.faza, "Dodaj płyn Lugola", "Od nowa");
  // w kroku z pytaniem (wniosek: false) lupa nie zdradza, co jest w próbce
  const lupaWidac = pokazWniosek;
  const lupaTxt =
    dane.lupa === "skrobia"
      ? po
        ? "jod we wnętrzu spirali"
        : "łańcuch skrobi – spirala"
      : dane.lupa === "celuloza"
        ? "celuloza – brak tunelu"
        : "nie ma spirali skrobi";

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`Próba jodowa: ${dane.nazwa}`}>
      <Guzik x={14} y={12} w={262} h={50} label={etykieta} onClick={play.toggle} />
      <Tekst x={14} y={92} size={FS.txt} weight={700}>
        {dane.nazwa}
      </Tekst>

      {/* ── zakraplacz z płynem Lugola ── */}
      <SvgPart id="zakraplacz" anchor={[ZX + 34, ZY + 30]}>
        <path d={`M${ZX - 10},${ZY + 14} L${ZX + 10},${ZY + 14} L${ZX + 10},${ZY + 66} L${ZX + 3},${ZY + 86} L${ZX - 3},${ZY + 86} L${ZX - 10},${ZY + 66} Z`} fill={LUGOL} fillOpacity={0.55} stroke={C.szklo} strokeWidth={2} strokeLinejoin="round" />
        <rect x={ZX - 12} y={ZY - 8} width={24} height={24} rx={8} fill="#6c6f86" />
        <Tekst x={ZX + 22} y={ZY + 54} size={FS.small} color={C.muted}>
          płyn Lugola
        </Tekst>
      </SvgPart>
      {spad > 0 && !kropla && <circle cx={ZX} cy={lerp(ZY + 92, SY - 30, spad)} r={6} fill={LUGOL} />}

      {/* ── spodeczek i próbka ── */}
      <SvgPart id="probka" anchor={[SX - 112, SY - 40]}>
        <ellipse cx={SX} cy={SY + 6} rx={128} ry={40} fill="#e9e9ef" stroke="#babccb" strokeWidth={2} />
        <ellipse cx={SX} cy={SY + 2} rx={98} ry={26} fill="#f4f4f8" />
        <RysProbka p={probka} />
      </SvgPart>
      {kropla && (
        <SvgPart id="plama" anchor={[SX + 46, SY - 50]}>
          <ellipse cx={SX} cy={SY - 24} rx={lerp(12, 26, clamp(zmiana * 2, 0, 1))} ry={lerp(6, 11, clamp(zmiana * 2, 0, 1))} fill={kolorPlamy} opacity={probka === "woda" ? 0.75 : 0.92} />
        </SvgPart>
      )}

      {/* ── lupa ── */}
      <defs>
        <clipPath id={`lj-${uid}`}>
          <circle cx={LX} cy={LY} r={LR - 3} />
        </clipPath>
      </defs>
      <circle cx={LX} cy={LY} r={LR} fill="rgba(74,168,255,0.06)" stroke={C.szklo} strokeWidth={2.5} />
      <line x1={SX + 74} y1={SY - 30} x2={LX - LR * 0.97} y2={LY + 30} stroke={C.line} strokeWidth={2} strokeDasharray="4 6" />
      <g clipPath={`url(#lj-${uid})`} opacity={lupaWidac ? 1 : 0}>
        {dane.lupa === "skrobia" && (
          <SvgPart id="skrobia" anchor={[LX + 96, LY + 64]}>
            {odcinki(false).map((d, i) => (
              <polyline key={`t${i}`} points={d} fill="none" stroke={mieszajKolor(SKROBIA, "#1a1a26", 0.45)} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </SvgPart>
        )}
        <SvgPart id="jod" anchor={[LX + 70, LY - 112]}>
          {rysujJod("t", false)}
        </SvgPart>
        {dane.lupa === "skrobia" && (
          <SvgPart id="skrobia">
            {odcinki(true).map((d, i) => (
              <polyline key={`p${i}`} points={d} fill="none" stroke={SKROBIA} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </SvgPart>
        )}
        {dane.lupa === "celuloza" && (
          <SvgPart id="celuloza" anchor={[LX + 104, LY + 4]}>
            {[-36, 0, 36].map((dy) => (
              <g key={dy}>
                <line x1={LX - 150} y1={LY + dy} x2={LX + 150} y2={LY + dy} stroke={SKROBIA} strokeWidth={5} />
                {Array.from({ length: 10 }, (_, i) => {
                  const x = LX - 135 + i * 30;
                  return <polygon key={i} points={`${x - 11},${LY + dy} ${x - 5},${LY + dy - 10} ${x + 5},${LY + dy - 10} ${x + 11},${LY + dy} ${x + 5},${LY + dy + 10} ${x - 5},${LY + dy + 10}`} fill="#2a2b3a" stroke={SKROBIA} strokeWidth={2.4} transform={i % 2 ? `rotate(180 ${x} ${LY + dy})` : undefined} />;
                })}
              </g>
            ))}
          </SvgPart>
        )}
        {dane.lupa === "cukry" &&
          male.map(([x, y], i) => (
            <g key={i}>
              <polygon points={`${x - 12},${y} ${x - 6},${y - 10} ${x + 6},${y - 10} ${x + 12},${y} ${x + 6},${y + 10} ${x - 6},${y + 10}`} fill="none" stroke={SKROBIA} strokeWidth={2.6} />
              {probka === "cukier" && <polygon points={`${x + 14},${y + 6} ${x + 24},${y - 2} ${x + 34},${y + 6} ${x + 30},${y + 17} ${x + 18},${y + 17}`} fill="none" stroke={SKROBIA} strokeWidth={2.6} />}
            </g>
          ))}
        {dane.lupa === "tluszcz" &&
          male.slice(0, 6).map(([x, y], i) => (
            <polyline key={i} points={Array.from({ length: 9 }, (_, k) => `${x - 40 + k * 10},${y + (k % 2 ? -5 : 5)}`).join(" ")} fill="none" stroke={C.metal} strokeWidth={2.8} strokeLinejoin="round" />
          ))}
        {dane.lupa === "bialko" &&
          male.slice(0, 4).map(([x, y], i) => (
            <g key={i}>
              {Array.from({ length: 10 }, (_, k) => {
                const a = i + k * 0.95;
                const rr = 4 + 2.3 * k;
                return <circle key={k} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr} r={5} fill={BIALKO} stroke={C.ink} strokeWidth={0.8} />;
              })}
            </g>
          ))}
        {(dane.lupa === "woda" || dane.lupa === "cukry" || dane.lupa === "bialko") &&
          (() => {
            const r = losowe(211);
            return Array.from({ length: 18 }, (_, i) => <circle key={`w${i}`} cx={LX - 110 + r() * 220} cy={LY - 100 + r() * 200} r={3.4} fill={C.wodaBrzeg} />);
          })()}
        <SvgPart id="jod">{rysujJod("p", true)}</SvgPart>
      </g>
      <Tekst x={LX} y={LY + LR + 28} anchor="middle" size={FS.small} color={C.muted}>
        {lupaWidac ? lupaTxt : "najpierw porównaj barwy"}
      </Tekst>

      {/* ── wynik ── */}
      <SvgPart id="wynik" anchor={[574, 470]}>
        <rect x={14} y={450} width={572} height={140} rx={14} fill={C.panel} stroke={C.line} />
        <Tekst x={30} y={488} size={FS.small} color={C.muted}>
          barwa:
        </Tekst>
        <rect x={110} y={468} width={34} height={26} rx={6} fill={LUGOL} stroke={C.line} />
        <Tekst x={156} y={488} size={FS.small} color={C.muted}>
          →
        </Tekst>
        <rect x={184} y={468} width={34} height={26} rx={6} fill={po && pokazWniosek ? kolorPlamy : "transparent"} stroke={C.line} strokeDasharray={po && pokazWniosek ? undefined : "4 4"} />
        <Tekst x={232} y={488} size={FS.small} color={po && pokazWniosek ? C.text : C.dim}>
          {po && pokazWniosek ? (dane.skrobia ? "granatowoczarna" : "żółtobrunatna – bez zmiany") : "?"}
        </Tekst>
        <Tekst x={30} y={530} size={FS.txt} color={po && pokazWniosek ? C.accent : C.dim} weight={600}>
          {po && pokazWniosek ? (dane.skrobia ? "wynik dodatni – jest skrobia" : "wynik ujemny – brak skrobi") : "wynik: dodaj płyn Lugola"}
        </Tekst>
        {po && pokazWniosek && <Rownanie x={30} y={570} t={["w", "próbce:", dane.opis]} size={FS.small} color={C.muted} weight={400} />}
      </SvgPart>
    </SvgStage>
  );
}
