// zespół: c8
/**
 * Białko: wysalanie (odwracalne) czy denaturacja (nieodwracalna)? (SVG, bez three.js) – chemia kl. VIII,
 * lekcje „Aminokwasy i białka” i „Powtórka: tłuszcze, aminokwasy, białka i cukry”.
 *
 * Z lewej probówka z roztworem białka jaja, z prawej lupa: trzy cząsteczki białka (koraliki = reszty aminokwasów,
 * ten sam kolor co w `chemia/denaturacja-bialka`), każda zwinięta i otoczona otoczką z cząsteczek wody (niebieskie
 * kropki). Odczynnik (`odczynnik`) i etap (`etap`):
 *   0 – roztwór białka w wodzie (koloid),
 *   1 – dodano odczynnik:
 *       "nacl"   – jony Na⁺ i Cl⁻ przyciągają cząsteczki wody i zabierają je z otoczek; zwinięte cząsteczki białka
 *                  zbliżają się i zlepiają – biały osad, ale kształt cząsteczek zostaje,
 *       "etanol", "cuso4", "hno3" – łańcuchy się rozwijają i plączą (denaturacja), osad; CuSO₄ – roztwór
 *                  niebieskawy, stężony HNO₃ – białko ścina się i żółknie (wykrywanie białka),
 *   2 – dolano dużo wody: po NaCl otoczki wracają, cząsteczki się rozchodzą, osad znika; po denaturacji łańcuchy
 *       zostają splątane, osad zostaje.
 * Model umowny: trzy cząsteczki zamiast miliardów, w białku są setki reszt, kropki wody nie w skali.
 *
 * Elementy (`parts`): "probowka", "osad", "bialko", "otoczka", "odczynnik-drobiny", "opis".
 * Stan (`controls` / `state` / `params`): odczynnik ("nacl" | "etanol" | "cuso4" | "hno3"), etap (0–2),
 *   wniosek (true; false zakrywa wynik w etapie 2 – pytanie w kroku przewodnika).
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, clamp, kolorPierwiastka, lerp, losowe, mieszajKolor } from "./svg-wspolne";
import { FS, Probowka, Rownanie, Tekst } from "./stracanie-osadow-wspolne";

type Odcz = "nacl" | "etanol" | "cuso4" | "hno3";
const BIALKO = "#efb07c";
const ZOLTY = "#f2d22e";
const ROZTWOR = "#e6d9a8";
const MIEDZ = "#3f8fe6";

const ODCZ: Record<Odcz, { nazwa: string[]; osad: string }> = {
  nacl: { nazwa: ["stężony", "roztwór", "NaCl"], osad: "#f1efe6" },
  etanol: { nazwa: ["etanol"], osad: "#f1efe6" },
  cuso4: { nazwa: ["roztwór", "CuSO4"], osad: "#cfe0ee" },
  hno3: { nazwa: ["stężony", "HNO3"], osad: ZOLTY },
};

/* ── lupa ── */
const LX = 384;
const LY = 214;
const LR = 168;
const N_KOR = 14;
const R_KOR = 6.5;
const R_OTO = 50;
const N_OTO = 16;
const ROZNIE: [number, number][] = [
  [304, 146],
  [466, 168],
  [384, 300],
];
const RAZEM: [number, number][] = [
  [348, 196],
  [421, 196],
  [385, 260],
];

/** Zwinięty łańcuch: zwarta spirala koralików wokół środka (lokalnie). */
function zwiniety(obrot: number): [number, number][] {
  return Array.from({ length: N_KOR }, (_, i) => {
    const r = 6 + 2.35 * i;
    const a = obrot + i * 0.92;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
}
/** Rozwinięty, splątany łańcuch: błądzenie w grudce wokół środka lupy (współrzędne bezwzględne). */
function splatany(j: number): [number, number][] {
  const rnd = losowe(53 + j * 29);
  const k0 = (j / 3) * Math.PI * 2 + 0.3;
  let x = LX + Math.cos(k0) * 74;
  let y = LY + 10 + Math.sin(k0) * 62;
  let kier = k0 + Math.PI + (rnd() - 0.5) * 0.6;
  const out: [number, number][] = [];
  for (let i = 0; i < N_KOR; i++) {
    out.push([x, y]);
    kier += (rnd() - 0.5) * 1.2;
    let nx = x + Math.cos(kier) * 16;
    let ny = y + Math.sin(kier) * 16;
    if (Math.hypot(nx - LX, ny - LY - 10) > 92) {
      kier += Math.PI * 0.8;
      nx = x + Math.cos(kier) * 16;
      ny = y + Math.sin(kier) * 16;
    }
    x = nx;
    y = ny;
  }
  return out;
}
const ZW = [0.2, 2.1, 4.0].map(zwiniety);
const SPL = [0, 1, 2].map(splatany);
/** jony Na⁺ / Cl⁻ (albo drobiny odczynnika) – miejsca w lupie, z dala od białka */
const JONY: [number, number][] = Array.from({ length: 8 }, (_, i) => {
  const a = -Math.PI / 2 + 0.35 + (i * Math.PI * 2) / 8;
  return [LX + Math.cos(a) * 128, LY + Math.sin(a) * 118] as [number, number];
});
/** wolne położenia kropek wody (gdy nie są w otoczce) */
const WOLNE = (() => {
  const rnd = losowe(17);
  return Array.from({ length: 3 * N_OTO }, () => {
    const a = rnd() * Math.PI * 2;
    const r = 112 + rnd() * 46;
    return [LX + Math.cos(a) * r, LY + Math.sin(a) * r] as [number, number];
  });
})();
/** dodatkowa woda dolana w etapie 2 */
const DOLANA = (() => {
  const rnd = losowe(71);
  return Array.from({ length: 22 }, () => {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * (LR - 10);
    return [LX + Math.cos(a) * r, LY + Math.sin(a) * r] as [number, number];
  });
})();

export default function BialkoWysalanieIDenaturacja() {
  const scene = useScene();
  const uid = useId().replace(/:/g, "");
  const oIn = String(useSceneValue("odczynnik", "nacl"));
  const etap = clamp(Math.round(Number(useSceneValue("etap", 0))), 0, 2);
  const pokazWniosek = useSceneValue<unknown>("wniosek", true) !== false;
  const odcz: Odcz = oIn === "etanol" || oIn === "cuso4" || oIn === "hno3" ? oIn : "nacl";
  const sol = odcz === "nacl";

  // cele: rozwinięcie, zlepienie, otoczka, jony, dolana woda, osad, zażółcenie.
  // W kroku z pytaniem (etap 2, wniosek: false) woda jest już dolana, ale cząsteczki stoją jak w etapie 1 –
  // rysunek nie zdradza odpowiedzi; zmiana rusza dopiero w następnym kroku.
  const ev = etap === 2 && !pokazWniosek ? 1 : etap;
  const cel = {
    k: !sol && ev >= 1 ? 1 : 0,
    c: sol && ev === 1 ? 1 : 0,
    s: ev === 0 || (sol && ev === 2) ? 1 : 0,
    j: ev === 1 ? 1 : ev === 2 ? 0.3 : 0,
    d: etap === 2 ? 1 : 0,
    o: ev === 1 || (!sol && ev === 2) ? 1 : 0,
    z: odcz === "hno3" && etap >= 1 ? 1 : 0,
  };
  const tw = useTween([cel.k, cel.c, cel.s, cel.j, cel.d, cel.o, cel.z], 2.2, scene.motion > 0);
  const [k, c, s, j, d, o, z] = tw as [number, number, number, number, number, number, number];

  const srodki = ROZNIE.map((p, i) => [lerp(p[0], RAZEM[i]![0], c), lerp(p[1], RAZEM[i]![1], c)] as [number, number]);
  const lancuchy = ZW.map((zw, m) => zw.map(([x, y], i) => [lerp(srodki[m]![0] + x, SPL[m]![i]![0], k), lerp(srodki[m]![1] + y, SPL[m]![i]![1], k)] as [number, number]));
  const kolorB = mieszajKolor(BIALKO, ZOLTY, z);

  // kropki wody z otoczek: w otoczce (s = 1) albo przy jonach (NaCl) / wolne (inne odczynniki)
  const kropki = Array.from({ length: 3 * N_OTO }, (_, n) => {
    const m = Math.floor(n / N_OTO);
    const a = ((n % N_OTO) / N_OTO) * Math.PI * 2 + m;
    const sx = srodki[m]![0] + Math.cos(a) * R_OTO;
    const sy = srodki[m]![1] + Math.sin(a) * R_OTO;
    let ox: number, oy: number;
    if (sol) {
      const jon = JONY[n % JONY.length]!;
      const b = (Math.floor(n / JONY.length) / 6) * Math.PI * 2 + 0.4;
      ox = jon[0] + Math.cos(b) * 22;
      oy = jon[1] + Math.sin(b) * 22;
    } else [ox, oy] = WOLNE[n]!;
    return [lerp(ox, sx, s), lerp(oy, sy, s)] as [number, number];
  });

  // probówka
  const TX = 34;
  const TY = 74;
  const TW = 72;
  const TH = 270;
  const poziom = lerp(etap === 0 ? 0.42 : 0.6, 0.92, d);
  const barwa = odcz === "cuso4" && etap >= 1 ? mieszajKolor(ROZTWOR, MIEDZ, 0.75) : ROZTWOR;
  const osadKolor = mieszajKolor(ODCZ[odcz].osad === ZOLTY ? "#f1efe6" : ODCZ[odcz].osad, ZOLTY, z);

  const etapTxt: string[] = etap === 0 ? ["roztwór", "białka", "jaja"] : etap === 1 ? ["dodajemy", ...ODCZ[odcz].nazwa] : ["dolewamy", "dużo", "wody"];
  const stan =
    etap === 0
      ? "cząsteczki zwinięte, każda w otoczce wody"
      : etap === 1
        ? sol
          ? "zwinięte, bez otoczek – zlepiają się w osad"
          : "łańcuchy rozwinięte i splątane – osad"
        : !pokazWniosek
          ? "co stanie się z osadem?"
          : sol
            ? "otoczki wracają, cząsteczki się rozchodzą"
            : "łańcuchy dalej splątane – osad zostaje";
  const wniosek = etap === 2 && pokazWniosek ? (sol ? "wysalanie – proces odwracalny" : "denaturacja – proces nieodwracalny") : etap === 1 && odcz === "hno3" ? "żółte zabarwienie – w próbce jest białko" : "";

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`Białko jaja i ${ODCZ[odcz].nazwa.join(" ")}, etap ${etap}: ${stan}`}>
      <Rownanie x={14} y={36} t={[`Etap ${etap}:`, ...etapTxt]} size={FS.txt} kolory={{ 0: C.accent }} weight={500} />

      {/* ── probówka ── */}
      <SvgPart id="probowka" anchor={[TX + TW + 22, TY + 40]}>
        <Probowka x={TX} y={TY} w={TW} h={TH} poziom={poziom} barwa={barwa} krycie={0.32} osadBarwa={osadKolor} zawiesina={o * 0.35} osad={o * 0.16} wyglad="serowaty" />
        <Tekst x={TX + TW / 2} y={TY + TH + 34} anchor="middle" size={FS.small} color={C.muted}>
          białko jaja
        </Tekst>
      </SvgPart>
      {o > 0.05 && (
        <SvgPart id="osad" anchor={[TX - 6, TY + TH - 24]}>
          <rect x={TX} y={TY + TH * 0.78} width={TW} height={TH * 0.22} fill="transparent" />
        </SvgPart>
      )}
      <line x1={TX + TW + 8} y1={TY + TH * 0.7} x2={LX - LR * 0.97} y2={LY + 40} stroke={C.line} strokeWidth={2} strokeDasharray="4 6" />

      {/* ── lupa ── */}
      <defs>
        <clipPath id={`lb-${uid}`}>
          <circle cx={LX} cy={LY} r={LR - 3} />
        </clipPath>
      </defs>
      <circle cx={LX} cy={LY} r={LR} fill="rgba(74,168,255,0.06)" stroke={C.szklo} strokeWidth={2.5} />
      <g clipPath={`url(#lb-${uid})`}>
        {d > 0.02 && (
          <g opacity={d}>
            {DOLANA.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={3.6} fill={C.wodaBrzeg} />
            ))}
          </g>
        )}
        <SvgPart id="odczynnik-drobiny" anchor={[JONY[1]![0] + 22, JONY[1]![1] + 30]}>
          {j > 0.02 &&
            JONY.map(([x, y], i) => (
              <g key={i} opacity={i < 2 ? j : clamp((j - 0.3) / 0.7, 0, 1)}>
                {sol ? (
                  <Atom x={x} y={y} el={i % 2 ? "Cl" : "Na"} r={i % 2 ? 13 : 11} ladunek={i % 2 ? -1 : 1} />
                ) : odcz === "etanol" ? (
                  <g transform={`rotate(${i * 47} ${x} ${y})`}>
                    <circle cx={x - 10} cy={y} r={6} fill={kolorPierwiastka("C")} stroke="rgba(255,255,255,0.5)" />
                    <circle cx={x} cy={y} r={6} fill={kolorPierwiastka("C")} stroke="rgba(255,255,255,0.5)" />
                    <circle cx={x + 10} cy={y} r={6} fill={kolorPierwiastka("O")} />
                  </g>
                ) : odcz === "cuso4" ? (
                  <Atom x={x} y={y} el="Cu" r={11} ladunek={2} />
                ) : (
                  i % 2 ? null : <Rownanie x={x} y={y + 7} t={["HNO3"]} size={18} anchor="middle" color={C.muted} />
                )}
              </g>
            ))}
        </SvgPart>
        <SvgPart id="otoczka" anchor={[srodki[0]![0] - R_OTO - 10, srodki[0]![1] - 30]}>
          {kropki.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={4.2} fill={C.wodaBrzeg} stroke="rgba(255,255,255,0.35)" strokeWidth={0.8} />
          ))}
        </SvgPart>
        <SvgPart id="bialko" anchor={[srodki[1]![0] + 40, srodki[1]![1] + 40]}>
          {lancuchy.map((pts, m) => (
            <g key={m}>
              <polyline points={pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ")} fill="none" stroke={kolorB} strokeWidth={R_KOR * 0.8} strokeLinejoin="round" opacity={0.7} />
              {pts.map((q, i) => (
                <circle key={i} cx={q[0]} cy={q[1]} r={R_KOR} fill={kolorB} stroke={C.ink} strokeWidth={0.8} />
              ))}
            </g>
          ))}
        </SvgPart>
      </g>
      <Tekst x={LX} y={LY + LR + 26} anchor="middle" size={FS.small} color={C.muted}>
        lupa: cząsteczki białka i wody
      </Tekst>

      {/* ── opis ── */}
      <SvgPart id="opis" anchor={[574, 470]}>
        <rect x={14} y={432} width={572} height={156} rx={14} fill={C.panel} stroke={C.line} />
        <Tekst x={30} y={470} size={FS.small} color={C.muted}>
          w lupie:
        </Tekst>
        <Tekst x={30} y={502} size={FS.txt} color={C.text}>
          {stan}
        </Tekst>
        <Tekst x={30} y={550} size={FS.txt} color={C.accent} weight={600}>
          {wniosek}
        </Tekst>
      </SvgPart>
    </SvgStage>
  );
}
