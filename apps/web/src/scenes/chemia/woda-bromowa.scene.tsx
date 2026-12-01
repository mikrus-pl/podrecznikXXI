// zespół: c8
/**
 * Woda bromowa: węglowodór nasycony czy nienasycony? (SVG, bez three.js) – chemia kl. VIII, lekcja
 * „Eten i etyn: spalanie, przyłączanie bromu i zastosowania”.
 *
 * Z lewej probówka z wodą bromową (pomarańczowobrunatna) i rurka, którą wprowadza się gaz (`gaz`): metan, eten
 * albo etyn. Przycisk „Przepuść gaz” (pauza / dalej / od nowa) odtwarza przebieg; przy ograniczeniu ruchu – od razu
 * stan końcowy. Z prawej „lupa”: jedna cząsteczka gazu we wzorze z kulek (płasko, jak wzór strukturalny) i cząsteczki
 * bromu Br₂.
 *   eten – Br₂ podchodzi do wiązania C=C, jedna z dwóch kresek się otwiera, a każdy atom Br dołącza do jednego atomu
 *          węgla: powstaje CH₂Br–CH₂Br (1,2-dibromoetan); brom zużywa się, więc roztwór się odbarwia,
 *   etyn – to samo dwa razy: C≡C → C=C → C–C, przyłączają się dwie cząsteczki Br₂ (CHBr₂–CHBr₂),
 *   metan – same wiązania pojedyncze, przy węglu nie ma wolnego miejsca: Br₂ odpływa, barwa się nie zmienia
 *          (w ciemności i bez ogrzewania – tak jak w doświadczeniu z lekcji).
 * Pod spodem: barwa przed i po, równanie (wzory półstrukturalne), nazwa produktu, obserwacja i wniosek.
 * Umowność: jedna cząsteczka zamiast miliardów, rysunek płaski (kąty 90° jak we wzorze strukturalnym).
 *
 * Elementy (`parts`): "probowka", "gaz", "czasteczka", "wiazanie-wielokrotne", "brom", "rownanie", "obserwacje".
 * Stan (`controls` / `state` / `params`): gaz ("eten" | "etyn" | "metan"), etap (0 – przed, 1 – po; bez odtwarzania),
 *   wniosek (true – false zakrywa wniosek i nazwę produktu: pytanie w kroku przewodnika).
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { Atom, C, clamp, lerp, losowe, mieszajKolor } from "./svg-wspolne";
import { FS, Probowka, Rownanie, Tekst } from "./stracanie-osadow-wspolne";

type Gaz = "metan" | "eten" | "etyn";

const BROM = "#d9822b";
const T = 7;

interface Dane {
  nazwa: string;
  wzor: string;
  krot: 1 | 2 | 3;
  rownanie: string[];
  produkt: string;
  obserwacja: string;
  wniosek: string;
}

const GAZY: Record<Gaz, Dane> = {
  metan: {
    nazwa: "metan",
    wzor: "CH4",
    krot: 1,
    rownanie: ["CH4", "nie", "przyłącza", "Br2"],
    produkt: "brak – brom się nie przyłącza",
    obserwacja: "barwa wody bromowej się nie zmienia",
    wniosek: "same wiązania pojedyncze – węglowodór nasycony",
  },
  eten: {
    nazwa: "eten",
    wzor: "C2H4",
    krot: 2,
    rownanie: ["CH2=CH2", "+", "Br2", "→", "CH2Br–CH2Br"],
    produkt: "1,2-dibromoetan",
    obserwacja: "woda bromowa się odbarwia",
    wniosek: "wiązanie podwójne – węglowodór nienasycony",
  },
  etyn: {
    nazwa: "etyn",
    wzor: "C2H2",
    krot: 3,
    rownanie: ["CH≡CH", "+", "2Br2", "→", "CHBr2–CHBr2"],
    produkt: "1,1,2,2-tetrabromoetan",
    obserwacja: "woda bromowa się odbarwia",
    wniosek: "wiązanie potrójne – węglowodór nienasycony",
  },
};

const ease = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

/** Trzy kreski wiązania C–C dla płynnej krotności k ∈ [1, 3] (przesunięcie od osi i krycie). */
function kreski(k: number): { o: number; a: number }[] {
  if (k <= 2) {
    const t = clamp(k - 1, 0, 1);
    return [
      { o: -6 * t, a: 1 },
      { o: 6 * t, a: t },
      { o: 0, a: 0 },
    ];
  }
  const t = clamp(k - 2, 0, 1);
  return [
    { o: lerp(-6, -10, t), a: 1 },
    { o: lerp(6, 10, t), a: 1 },
    { o: 0, a: t },
  ];
}

/* ───── plansza ───── */
const LX = 405; // środek lupy
const LY = 196;
const LR = 140;
const DC = 50; // połowa odległości C–C
const DH = 64; // odległość C–H i C–Br na rysunku
const RC = 24;
const RH = 15;
const RBR = 26;

export default function WodaBromowa() {
  const scene = useScene();
  const gIn = String(useSceneValue("gaz", "eten"));
  const gaz: Gaz = gIn === "metan" || gIn === "etyn" ? gIn : "eten";
  const etap = Number(useSceneValue("etap", 0));
  const pokazWniosek = useSceneValue<unknown>("wniosek", true) !== false;
  const anim = scene.motion > 0;
  const clip = useId().replace(/:/g, "");

  const d = GAZY[gaz];
  const play = usePlay(`${gaz}|${etap}|${scene.step}`, T, anim);
  const p = play.faza === "idle" ? (etap >= 1 ? 1 : 0) : play.t / T;
  const ruch = play.faza !== "idle" && p > 0 && p < 1;

  // ── przebieg ──
  // eten: Br₂ podchodzi (0,12–0,4), kreska się otwiera (0,4–0,55), atomy Br do węgli (0,42–0,66)
  // etyn: pierwsza Br₂ z góry (0,1–0,48), druga z dołu (0,48–0,86)
  const nasycony = gaz === "metan";
  const fazy =
    gaz === "eten"
      ? [{ od: 0.12, z: -1 as const }]
      : gaz === "etyn"
        ? [
            { od: 0.1, z: -1 as const },
            { od: 0.48, z: 1 as const },
          ]
        : [{ od: 0.14, z: -1 as const }];
  const k = gaz === "eten" ? 2 - ease((p - 0.4) / 0.15) : gaz === "etyn" ? 3 - ease((p - 0.3) / 0.12) - ease((p - 0.68) / 0.12) : 1;
  const odb = nasycony ? 0 : ease((p - 0.28) / 0.6);
  const krycie = lerp(0.62, 0.04, odb);
  const barwa = mieszajKolor(BROM, "#f3efe2", odb * 0.6);

  // ── probówka i gaz ──
  const PX = 52;
  const PY = 96;
  const PW = 92;
  const PH = 236;
  const poziom = 0.66;
  const top = PY + PH - PH * 0.95 * poziom;
  const rurX = PX + PW / 2 + 8;
  const rurDol = PY + PH - 46;
  const rnd = losowe(gaz === "eten" ? 11 : gaz === "etyn" ? 23 : 37);
  const babelki = ruch && p > 0.04 && p < 0.92
    ? Array.from({ length: 7 }, (_, i) => {
        const faza = (play.t * 0.9 + i / 7 + rnd() * 0.05) % 1;
        const y = lerp(rurDol - 6, top + 8, faza);
        const x = rurX + Math.sin((faza + i) * 7) * 6 + (rnd() - 0.5) * 10;
        return { x, y, r: 4 + 2 * ((i * 37) % 3) * 0.5 };
      })
    : [];

  // ── lupa: położenia ──
  const c1: [number, number] = gaz === "metan" ? [LX, LY] : [LX - DC, LY];
  const c2: [number, number] = [LX + DC, LY];
  type H = { x: number; y: number };
  const hy: H[] =
    gaz === "metan"
      ? [
          { x: LX - DH, y: LY },
          { x: LX + DH, y: LY },
          { x: LX, y: LY - DH },
          { x: LX, y: LY + DH },
        ]
      : gaz === "eten"
        ? [
            { x: c1[0] - DH, y: LY },
            { x: c2[0] + DH, y: LY },
            { x: c1[0], y: LY + DH },
            { x: c2[0], y: LY + DH },
          ]
        : [
            { x: c1[0] - DH, y: LY },
            { x: c2[0] + DH, y: LY },
          ];

  // cząsteczki bromu: w nienasyconym podchodzą z góry (i z dołu) i rozpadają się na dwa atomy przy węglach;
  // przy metanie cząsteczka Br₂ podpływa ukośnie (między atomy H) i dwa razy odbija się – nie ma gdzie się przyłączyć
  const bromy = fazy.map(({ od, z }, j) => {
    if (nasycony) {
      const u = clamp((p - od) / 0.66, 0, 1);
      const d = lerp(74, 60, Math.abs(Math.sin(2 * Math.PI * u)));
      const cx = LX + d;
      const cy = LY - d;
      const s = 21; // połowa odstępu Br–Br wzdłuż stycznej do lupy
      return { j, z, bx1: cx - s, by1: cy - s, bx2: cx + s, by2: cy + s, rozdz: 0, op: 1 };
    }
    const dojscie = ease((p - od) / 0.26);
    const yStart = LY + z * (LR - 34);
    const yBlisko = LY + z * (DH + 34);
    const cy = lerp(yStart, yBlisko, dojscie);
    const rozdz = ease((p - od - 0.28) / 0.22);
    const by = lerp(cy, LY + z * DH, rozdz);
    return {
      j,
      z,
      bx1: lerp(LX - 30, c1[0], rozdz),
      by1: by,
      bx2: lerp(LX + 30, c2[0], rozdz),
      by2: by,
      rozdz,
      op: p >= od - 0.02 || etap >= 1 ? 1 : 0,
    };
  });

  const kr = kreski(k);
  const kolorWiaz = "rgba(235,238,255,0.72)";
  const liniaWiaz = (xa: number, ya: number, xb: number, yb: number, ra: number, rb: number, key: string | number, o = 0, a = 1, kolor = kolorWiaz) => {
    const L = Math.hypot(xb - xa, yb - ya) || 1;
    const ux = (xb - xa) / L;
    const uy = (yb - ya) / L;
    return (
      <line
        key={key}
        x1={xa + ux * ra * 0.8 - uy * o}
        y1={ya + uy * ra * 0.8 + ux * o}
        x2={xb - ux * rb * 0.8 - uy * o}
        y2={yb - uy * rb * 0.8 + ux * o}
        stroke={kolor}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={a}
      />
    );
  };

  const etykieta = play.faza === "idle" && etap >= 1 ? "Od nowa" : napisGuzika(play.faza, "Przepuść gaz", "Od nowa");
  const po = p >= 0.75;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`Woda bromowa i ${d.nazwa}`}>
      {/* ── probówka ── */}
      <SvgPart id="probowka" anchor={[PX - 16, PY + PH - 40]}>
        <Probowka x={PX} y={PY} w={PW} h={PH} poziom={poziom} barwa={barwa} krycie={krycie} />
        <Tekst x={PX + PW / 2} y={PY + PH + 34} anchor="middle" size={FS.small} color={C.muted}>
          woda bromowa
        </Tekst>
      </SvgPart>
      <SvgPart id="gaz" anchor={[rurX + 70, 50]}>
        <path d={`M${rurX + 120},${44} L${rurX},${44} L${rurX},${rurDol}`} fill="none" stroke={C.szklo} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        <path d={`M${rurX + 120},${44} L${rurX},${44} L${rurX},${rurDol}`} fill="none" stroke="#14131f" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        <Rownanie x={rurX + 128} y={52} t={[d.nazwa, d.wzor]} size={FS.txt} color={C.text} />
        {babelki.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.7)" strokeWidth={1.4} />
        ))}
      </SvgPart>

      {/* ── lupa ── */}
      <defs>
        <clipPath id={`lupa-${clip}`}>
          <circle cx={LX} cy={LY} r={LR - 3} />
        </clipPath>
      </defs>
      <circle cx={LX} cy={LY} r={LR} fill="rgba(74,168,255,0.07)" stroke={C.szklo} strokeWidth={2.5} />
      <line x1={PX + PW + 6} y1={top + 30} x2={LX - LR * 0.93} y2={LY + 40} stroke={C.line} strokeWidth={2} strokeDasharray="4 6" />
      <g clipPath={`url(#lupa-${clip})`}>
        <SvgPart id="czasteczka" anchor={[LX - LR + 34, LY + LR - 54]}>
          {hy.map((h, i) => {
            const cx = gaz === "metan" ? LX : h.x < LX ? c1[0] : c2[0];
            return liniaWiaz(cx, LY, h.x, h.y, RC, RH, `wh${i}`);
          })}
          {hy.map((h, i) => (
            <Atom key={`h${i}`} x={h.x} y={h.y} el="H" r={RH} />
          ))}
          <Atom x={c1[0]} y={c1[1]} el="C" r={RC} />
          {gaz !== "metan" && <Atom x={c2[0]} y={c2[1]} el="C" r={RC} />}
        </SvgPart>
        {gaz !== "metan" && (
          <SvgPart id="wiazanie-wielokrotne" anchor={[LX, LY - 34]}>
            <rect x={c1[0] + RC * 0.6} y={LY - 18} width={2 * DC - RC * 1.2} height={36} fill="transparent" />
            {kr.map((w, i) => liniaWiaz(c1[0], LY, c2[0], LY, RC, RC, `cc${i}`, w.o, w.a, C.accent))}
          </SvgPart>
        )}
        <SvgPart id="brom" anchor={[LX + 66, LY - LR + 46]}>
          {bromy.map((b) =>
            b.op > 0.01 ? (
              <g key={b.j} opacity={b.op}>
                {b.rozdz < 0.6 && liniaWiaz(b.bx1, b.by1, b.bx2, b.by2, RBR, RBR, "bb", 0, 1 - b.rozdz / 0.6)}
                {b.rozdz > 0.6 && (
                  <>
                    {liniaWiaz(c1[0], LY, b.bx1, b.by1, RC, RBR, "b1", 0, (b.rozdz - 0.6) / 0.4)}
                    {liniaWiaz(c2[0], LY, b.bx2, b.by2, RC, RBR, "b2", 0, (b.rozdz - 0.6) / 0.4)}
                  </>
                )}
                <Atom x={b.bx1} y={b.by1} el="Br" r={RBR} />
                <Atom x={b.bx2} y={b.by2} el="Br" r={RBR} />
              </g>
            ) : null,
          )}
        </SvgPart>
      </g>
      <Tekst x={LX} y={LY + LR + 30} anchor="middle" size={FS.small} color={C.muted}>
        {nasycony && p > 0.4 ? "przy węglu nie ma wolnego miejsca" : "lupa: jedna cząsteczka gazu i brom"}
      </Tekst>

      {/* ── przycisk i barwy ── */}
      <Guzik x={24} y={392} w={220} h={56} label={etykieta} onClick={play.toggle} />
      <g pointerEvents="none">
        <Tekst x={268} y={414} size={FS.small} color={C.muted}>
          barwa:
        </Tekst>
        <rect x={340} y={394} width={34} height={26} rx={6} fill={BROM} opacity={0.85} stroke={C.line} />
        <Tekst x={384} y={414} size={FS.small} color={C.muted}>
          →
        </Tekst>
        <rect x={410} y={394} width={34} height={26} rx={6} fill={p > 0.02 ? barwa : BROM} opacity={p > 0.02 ? Math.max(0.12, krycie * 1.35) : 0.85} stroke={C.line} />
        <Tekst x={454} y={414} size={FS.small} color={C.muted}>
          {p < 0.02 ? "?" : nasycony ? "bez zmian" : odb > 0.9 ? "bezbarwna" : "blednie…"}
        </Tekst>
      </g>

      {/* ── równanie, obserwacja, wniosek ── */}
      <SvgPart id="rownanie" anchor={[572, 470]}>
        <rect x={20} y={458} width={560} height={72} fill="transparent" />
        <Rownanie x={24} y={490} t={po ? d.rownanie : nasycony ? ["CH4", "+", "Br2", "→", "?"] : [...d.rownanie.slice(0, d.rownanie.indexOf("→") + 1), "?"]} size={FS.eq} />
        <Tekst x={24} y={524} size={FS.small} color={C.muted}>
          {`produkt: ${po && pokazWniosek ? d.produkt : "?"}`}
        </Tekst>
      </SvgPart>
      <SvgPart id="obserwacje" anchor={[572, 548]}>
        <rect x={20} y={538} width={560} height={58} fill="transparent" />
        <Tekst x={24} y={560} size={FS.txt} color={po ? C.text : C.dim}>
          {po ? d.obserwacja : "obserwacja: przepuść gaz przez wodę bromową"}
        </Tekst>
        <Tekst x={24} y={590} size={FS.txt} color={C.accent} weight={600}>
          {po && pokazWniosek ? d.wniosek : ""}
        </Tekst>
      </SvgPart>
    </SvgStage>
  );
}
