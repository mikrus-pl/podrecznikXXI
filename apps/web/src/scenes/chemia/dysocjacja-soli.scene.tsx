// zespół: c8
/**
 * Dysocjacja elektrolityczna soli (SVG, bez three.js) – chemia kl. VIII, lekcja „Sole w wodzie: dysocjacja
 * elektrolityczna soli”.
 *
 * Jedna „porcja” soli – tyle jonów, ile mówi wzór (np. Al₂(SO₄)₃: 2 kationy Al³⁺ i 3 aniony SO₄²⁻) – leży jako
 * kryształek na dnie zlewki. Przełącznik `rozpad` („Wrzuć do wody”) rozprasza jony po wodzie; każdy jon dostaje
 * przerywaną otoczkę z cząsteczek wody (umownie). Sól nierozpuszczalna (CaCO₃, w tabeli N) zostaje na dnie jako osad.
 * Kationy i aniony rysowane jak w scenie `chemia/sole-skladanka` (kolor metalu, reszta kwasowa w przerywanej
 * obwódce z ładunkiem całej grupy), dane jonów – z `sole-skladanka-wspolne.tsx`.
 * Panel: wzór i nazwa soli, równanie dysocjacji (H₂O nad strzałką, współczynniki = indeksy ze wzoru), skąd liczby
 * jonów, bilans ładunków i rozpuszczalność z tabeli. Umowność: jedna porcja zamiast miliardów, woda jako tło.
 *
 * Elementy (`parts`): "kation", "anion", "woda", "rownanie", "liczby", "rozpuszczalnosc".
 * Stan (`controls` / `state` / `params`):
 *   sol ("al2so43") – "nacl" | "kno3" | "cacl2" | "na2so4" | "k3po4" | "alno33" | "al2so43" | "cuso4" |
 *                     "ch3coona" | "caco3",
 *   rozpad (false)  – sól w wodzie (jony rozproszone; CaCO₃ zostaje osadem),
 *   zagadka (false) – prawa strona równania i liczby jonów zakryte (uczeń liczy jony na rysunku).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, Wzor, Zlewka, clamp, lerp } from "./svg-wspolne";
import { FS, Rownanie, Tekst } from "./stracanie-osadow-wspolne";
import { Anion, Kation, METALE, RESZTY, anion, kation, szerokoscWzoru, ulozSol } from "./sole-skladanka-wspolne";

interface SolDef {
  m: string;
  r: string;
  /** w tabeli rozpuszczalności: N – nie dysocjuje (osad) */
  n?: boolean;
}

const SOLE: Record<string, SolDef> = {
  nacl: { m: "na", r: "cl" },
  kno3: { m: "k", r: "no3" },
  cacl2: { m: "ca", r: "cl" },
  na2so4: { m: "na", r: "so4" },
  k3po4: { m: "k", r: "po4" },
  alno33: { m: "al", r: "no3" },
  al2so43: { m: "al", r: "so4" },
  cuso4: { m: "cu", r: "so4" },
  ch3coona: { m: "na", r: "ch3coo" },
  caco3: { m: "ca", r: "co3", n: true },
};

/** Rozproszone położenia jonów w wodzie (dla 2–5 jonów), tak by kationy i aniony się przeplatały. */
const ROZPROSZONE: Record<number, [number, number][]> = {
  2: [
    [170, 186],
    [430, 204],
  ],
  3: [
    [120, 162],
    [300, 238],
    [480, 162],
  ],
  4: [
    [110, 152],
    [240, 246],
    [370, 152],
    [500, 246],
  ],
  5: [
    [100, 152],
    [200, 250],
    [300, 146],
    [400, 250],
    [500, 152],
  ],
};

const ease = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

export default function DysocjacjaSoli() {
  const scene = useScene();
  const solId = String(useSceneValue("sol", "al2so43"));
  const rozpadIn = !!useSceneValue("rozpad", false);
  const zagadka = !!useSceneValue("zagadka", false);
  const def = SOLE[solId] ?? SOLE.al2so43!;
  const m = METALE[def.m]!;
  const r = RESZTY[def.r]!;
  const sol = ulozSol(m, r);
  const anim = scene.motion > 0;
  const [tIn] = useTween([rozpadIn ? 1 : 0], 2.6, anim);
  const t = tIn ?? (rozpadIn ? 1 : 0);
  const nierozp = !!def.n;
  const rozpad = nierozp ? 0 : t;

  // ── jony: kolejność przeplatana (kation, anion, kation…), żeby w kryształku sąsiadowały przeciwne ładunki ──
  type Jon = { typ: "k" | "a"; home: [number, number]; mix: [number, number] };
  const N = sol.nk + sol.na;
  const kolej: ("k" | "a")[] = [];
  {
    let k = sol.nk;
    let a = sol.na;
    let nast: "k" | "a" = sol.nk >= sol.na ? "k" : "a";
    while (k + a > 0) {
      if ((nast === "k" && k > 0) || a === 0) {
        kolej.push("k");
        k--;
      } else {
        kolej.push("a");
        a--;
      }
      nast = nast === "k" ? "a" : "k";
    }
  }
  // kryształek: dolny rząd (do 3 jonów) i górny rząd nad szczelinami
  const DNO = 264;
  const ODST = 88;
  const dol = Math.min(3, N);
  const gora = N - dol;
  const krysztal: [number, number][] = [];
  for (let i = 0; i < dol; i++) krysztal.push([300 + (i - (dol - 1) / 2) * ODST, DNO]);
  for (let i = 0; i < gora; i++) krysztal.push([300 + (i - (gora - 1) / 2) * ODST, DNO - 76]);
  // w kryształku górny rząd siedzi „na szczelinach” – kolejność wypełniania: dół, potem góra
  const rozp = ROZPROSZONE[N] ?? ROZPROSZONE[5]!;
  const jony: Jon[] = kolej.map((typ, i) => ({ typ, home: krysztal[i]!, mix: rozp[i]! }));
  const pozycja = (j: Jon, i: number): [number, number] => {
    const e = ease((rozpad - i * 0.08) / (1 - 0.08 * (N - 1)));
    return [lerp(j.home[0], j.mix[0], e), lerp(j.home[1], j.mix[1], e)];
  };
  const rJonu = (typ: "k" | "a") => (typ === "k" ? 30 : r.jednoatomowa ? r.atomy[0]!.r : r.rg);
  const iK = kolej.indexOf("k");
  const iA = kolej.indexOf("a");
  const pK = pozycja(jony[iK]!, iK);
  const pA = pozycja(jony[iA]!, iA);

  // ── zapis ──
  const kat = kation(m);
  const an = anion(r);
  const prawa = [`${sol.nk > 1 ? sol.nk : ""}${kat}`, "+", `${sol.na > 1 ? sol.na : ""}${an}`];
  const EQ = 30;
  const xL = 30;
  const wL = szerokoscWzoru(sol.wzor, EQ);
  const xS = xL + wL + 14; // strzałka
  const pokazZapis = rozpad > 0.55 || (nierozp && t > 0.55);
  const ladunek = (v: number, znak: string) => `${znak}${v}`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`${sol.nazwa} w wodzie`}>
      <SvgPart id="woda" anchor={[548, 70]}>
        <Zlewka x={30} y={24} w={540} h={292} poziom={0.88} />
        <Tekst x={52} y={64} size={FS.small} color={C.muted}>
          woda
        </Tekst>
      </SvgPart>
      {nierozp && t > 0.3 && (
        <Tekst x={300} y={DNO + 2 - 130} anchor="middle" size={FS.small} color={C.muted} opacity={ease((t - 0.3) / 0.4)}>
          osad – jony zostają razem
        </Tekst>
      )}
      <SvgPart id="kation" anchor={[pK[0] - 34, pK[1] - 36]}>
        {jony.map((j, i) =>
          j.typ === "k" ? (
            <g key={i} transform={`translate(${pozycja(j, i)[0]} ${pozycja(j, i)[1]})`}>
              {rozpad > 0.6 && <circle r={rJonu("k") + 12} fill="none" stroke={C.wodaBrzeg} strokeWidth={1.6} strokeDasharray="3 5" opacity={(rozpad - 0.6) / 0.4} />}
              <Kation m={m} r={28} />
            </g>
          ) : null,
        )}
      </SvgPart>
      <SvgPart id="anion" anchor={[pA[0] - rJonu("a") * 0.7, pA[1] + rJonu("a") * 0.7]}>
        {jony.map((j, i) =>
          j.typ === "a" ? (
            <g key={i} transform={`translate(${pozycja(j, i)[0]} ${pozycja(j, i)[1]})`}>
              {rozpad > 0.6 && <circle r={rJonu("a") + 10} fill="none" stroke={C.wodaBrzeg} strokeWidth={1.6} strokeDasharray="3 5" opacity={(rozpad - 0.6) / 0.4} />}
              <Anion r={r} />
            </g>
          ) : null,
        )}
      </SvgPart>

      {/* ── panel ── */}
      <SvgPart id="rownanie" anchor={[572, 346]}>
        <rect x={20} y={334} width={560} height={64} fill="transparent" />
        {!pokazZapis ? (
          <>
            <Wzor x={xL} y={378} s={sol.wzor} size={EQ} />
            <Tekst x={xL + wL + 18} y={376} size={FS.txt} color={C.muted}>
              {sol.nazwa}
            </Tekst>
          </>
        ) : nierozp ? (
          <>
            <Wzor x={xL} y={378} s={sol.wzor} size={EQ} />
            <Tekst x={xL + wL + 18} y={376} size={FS.txt} color={C.text}>
              nie dysocjuje – zostaje osadem
            </Tekst>
          </>
        ) : (
          <>
            <Wzor x={xL} y={378} s={sol.wzor} size={EQ} />
            <line x1={xS} y1={368} x2={xS + 56} y2={368} stroke={C.muted} strokeWidth={2.4} />
            <path d={`M${xS + 56},368 l-10,-6 l0,12 Z`} fill={C.muted} />
            <Wzor x={xS + 28} y={354} s="H2O" size={17} color={C.muted} anchor="middle" weight={500} />
            <Rownanie x={xS + 68} y={378} t={zagadka ? ["?"] : prawa} size={EQ} color={C.accent} />
          </>
        )}
      </SvgPart>
      <SvgPart id="liczby" anchor={[572, 418]}>
        <rect x={20} y={404} width={560} height={110} fill="transparent" />
        {pokazZapis && !nierozp ? (
          <>
            <Rownanie x={30} y={432} t={["kationy:", zagadka ? "?" : `${sol.nk}`, "×", kat]} size={FS.txt} weight={500} />
            <Tekst x={250} y={432} size={FS.small} color={C.muted}>
              {sol.nk > 1 ? `indeks ${sol.nk} przy metalu` : "przy metalu brak indeksu – 1"}
            </Tekst>
            <Rownanie x={30} y={468} t={["aniony:", zagadka ? "?" : `${sol.na}`, "×", an]} size={FS.txt} weight={500} />
            <Tekst x={250} y={468} size={FS.small} color={C.muted}>
              {sol.na > 1 ? `indeks ${sol.na} ${r.jednoatomowa ? "przy reszcie" : "za nawiasem"}` : "przy reszcie brak indeksu – 1"}
            </Tekst>
            <Tekst x={30} y={504} size={FS.txt}>
              {zagadka
                ? "ładunki: ? (policz jony na rysunku)"
                : `ładunki: ${sol.nk} · (${ladunek(m.v, "+")}) + ${sol.na} · (${ladunek(r.v, "−")}) = ${ladunek(sol.nk * m.v, "+")} − ${sol.na * r.v} = 0`}
            </Tekst>
          </>
        ) : (
          <Tekst x={30} y={440} size={FS.small} color={C.muted}>
            {nierozp && pokazZapis ? "jony trzymają się razem w krysztale" : "wrzuć sól do wody – przełącznik pod sceną"}
          </Tekst>
        )}
      </SvgPart>
      <SvgPart id="rozpuszczalnosc" anchor={[572, 540]}>
        <rect x={20} y={526} width={560} height={66} fill="transparent" />
        <Tekst x={30} y={552} size={FS.small} color={C.muted}>
          tabela rozpuszczalności:
        </Tekst>
        <Tekst x={300} y={552} size={FS.txt} weight={700} color={nierozp ? C.plus : C.accent}>
          {nierozp ? "N – nierozpuszczalna" : "R – rozpuszczalna"}
        </Tekst>
        <Tekst x={30} y={586} size={FS.small} color={C.muted}>
          {nierozp ? "zostaje osad, jonów w roztworze prawie brak" : "rozpada się na jony – roztwór przewodzi prąd"}
        </Tekst>
      </SvgPart>
    </SvgStage>
  );
}
