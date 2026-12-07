/**
 * Składanka soli (SVG, bez three.js) – chemia kl. VIII: „Sole: kation metalu spotyka anion reszty kwasowej”,
 * „Dziewięć soli, które zbudowały nasz świat”, „Powtórka: kwasy, wodorotlenki, pH i sole”.
 *
 * Widok "skladanka": sól = kation metalu + anion reszty kwasowej. Po lewej kationy (kolor metalu, ładunek w kółku),
 * po prawej aniony (reszta wieloatomowa w przerywanej obwódce z ładunkiem całej grupy). Pod nimi bilans ładunków
 * (np. 2 · (+3) = +6 i 3 · (−2) = −6 → +6 − 6 = 0), niżej reguła krzyża (wartościowości nad symbolami przechodzą
 * „na krzyż” w indeksy), wzór (skracanie wspólnego dzielnika, nawias przy wieloatomowej reszcie, w octanach metal
 * na końcu) i nazwa (cyfra rzymska tylko przy metalu o zmiennej wartościowości). Kationy i aniony – te z lekcji.
 * Etapy (`etap`) odsłaniają kolejne piętra: 1 – po jednym jonie, 2 – tyle jonów, ile trzeba (bilans = 0),
 * 3 – krzyż, 4 – wzór, 5 – nazwa. Tryb „układam sam” (`buduj`): przyciski „+ / −” dla kationów i anionów (1–4),
 * wzór i nazwa pojawiają się dopiero wtedy, gdy suma ładunków wynosi zero.
 *
 * Widok "zastosowania": dziewięć soli z lekcji (karty: wzór i przykład użycia). Wybrana sól (klik w karcie
 * w trybie „Odkrywaj”, `focus` kroku albo `sol`) – jej jony, rozpuszczalność w wodzie (zlewka: jony rozproszone,
 * trochę jonów nad osadem albo sam osad) i kluczowa cecha; `srodowisko: true` – znak „!” przy solach, które
 * w nadmiarze szkodzą środowisku (sól drogowa, saletra, fosforany), i opis szkody zamiast cechy.
 *
 * Elementy (id → YAML `parts`):
 *   skladanka: "kation", "anion", "bilans", "krzyz", "wzor", "nazwa";
 *   zastosowania: "nacl", "cacl2", "kno3", "caso4", "mgso4", "na2co3", "caco3", "na3po4", "ca3po42".
 * Stan (`params` / `state` / `controls`):
 *   widok   "skladanka" | "zastosowania"                                   (domyślnie "skladanka")
 *   metal   "na" | "k" | "ca" | "mg" | "al" | "fe" | "cu"                 ("na")
 *   reszta  "cl" | "no3" | "so4" | "co3" | "po4" | "ch3coo"                ("cl")
 *   etap    1–5 (opis wyżej)                                               (5)
 *   krzyz   false – bez reguły krzyża (większe drobiny, wzór zaraz pod bilansem) (true)
 *   buduj   true – uczeń sam dobiera liczbę jonów przyciskami              (false)
 *   sol     id soli z widoku „zastosowania”, gdy nic nie jest wybrane      ("nacl")
 *   srodowisko  true – szkody dla środowiska                               (false)
 *   oh      0 | 1 | 2 – hydroksosól: tyle anionów OH⁻ dochodzi do anionów reszty (LO rozszerzony, zespół c2b) (0)
 *           – po stronie anionów grupy OH⁻ i reszty, bilans z oboma rodzajami anionów, wzór z (OH) zaraz po metalu
 *           („Cu2(OH)2CO3”, „Al(OH)Cl2”), nazwa „dihydroksowęglan miedzi(II)”; bez reguły krzyża. W trybie `buduj`
 *           liczba OH⁻ jest stała, uczeń dobiera kationy i reszty.
 *   Reszty wodorosoli (LO rozszerzony, zespół c2b): "hco3" "hso3" "hso4" "h2po4" "hpo4" – anion z atomem H,
 *           nazwa „wodorowęglan sodu”, „diwodorofosforan(V) wapnia”.
 * Uwaga: w pytaniu powtórkowym ustawiaj `etap: 1` w `state` kroku i nie dawaj kontrolki `etap` (nie może zdradzać wzoru).
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { STYL_GUZIKA } from "../fizyka/rozpad-jadra-wspolne";
import { Zdanie } from "./skala-ph-i-zobojetnianie-wspolne";
import { C, FONT, Guzik, Wzor, Zlewka, clamp, losowe, useStanKroku } from "./svg-wspolne";
import {
  Anion,
  Kation,
  METALE,
  MalyJon,
  RESZTY,
  RESZTA_OH,
  ROZP_OPIS,
  RZYM,
  SOLE9,
  anion,
  atomCentralny,
  kation,
  podpisAnionow,
  podpisKationow,
  szerokoscWzoru,
  nazwaHydroksosoli,
  tylkoZapis,
  ulozHydroksosol,
  ulozSol,
  wzorHydroksosoli,
  type Metal,
  type Reszta,
  type SolCodzienna,
} from "./sole-skladanka-wspolne";

const W = 600;
const H = 640;
const XK = 150; // środek grupy kationów
const XA = 450; // środek grupy anionów
const MAX = 4;

interface Uklad {
  yLab: number;
  yG: number;
  s: number;
  d: number;
  ySum: number;
  yTot: number;
  yHint: number;
  yWz: number;
  yWzN: number;
  yNaz: number;
  yNazN: number;
}

/** z krzyżem albo z przyciskami: drobiny mniejsze, u dołu wzór i nazwa */
const ZWARTY: Uklad = { yLab: 26, yG: 128, s: 1, d: 100, ySum: 248, yTot: 282, yHint: 412, yWz: 510, yWzN: 550, yNaz: 594, yNazN: 628 };
/** same jony (i ewentualnie wzór bez krzyża): drobiny większe */
const DUZY: Uklad = { yLab: 32, yG: 196, s: 1.2, d: 120, ySum: 362, yTot: 404, yHint: 458, yWz: 490, yWzN: 532, yNaz: 580, yNazN: 614 };

/** Położenia n drobin w grupie (środek grupy w 0,0). */
function sloty(n: number, d: number): [number, number][] {
  if (n <= 1) return [[0, 0]];
  if (n === 2) return [[-d / 2, 0], [d / 2, 0]];
  if (n === 3) return [[-d / 2, -d * 0.45], [d / 2, -d * 0.45], [0, d * 0.45]];
  return [[-d / 2, -d / 2], [d / 2, -d / 2], [-d / 2, d / 2], [d / 2, d / 2]];
}

const lad = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");

const DOLNE = "₀₁₂₃₄₅₆₇₈₉";
const GORNE: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "+": "⁺", "-": "⁻", "−": "⁻" };
/** „CO3^2-” → „CO₃²⁻” (do zwykłego napisu, gdzie `Wzor` nie pasuje) */
function unicodeJonu(s: string): string {
  const [g, q = ""] = s.split("^");
  return `${(g ?? "").replace(/(?<=[A-Za-z)])(\d+)/g, (d) => [...d].map((c) => DOLNE[Number(c)]).join(""))}${[...q].map((c) => GORNE[c] ?? c).join("")}`;
}

function Napis({ x, y, t, size = 21, color = C.muted, weight = 500, anchor = "middle" }: { x: number; y: number; t: string; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} fontFamily={FONT} textAnchor={anchor} pointerEvents="none">
      {t}
    </text>
  );
}

/* ───────────────────────── widok: składanka ───────────────────────── */

/**
 * Reguła krzyża (jak schemat w lekcji): wartościowości nad symbolami, pod spodem kreski „na krzyż” – wartościowość
 * metalu (różowa) staje się indeksem reszty, wartościowość reszty (niebieska) – indeksem metalu (przed skróceniem).
 */
function Krzyz({ m, r, y0 }: { m: Metal; r: Reszta; y0: number }) {
  const cxm = 220;
  const cxr = 380;
  const yV = y0 + 30;
  const yS = y0 + 72;
  const yL0 = y0 + 90;
  const yL1 = y0 + 126;
  const yP = y0 + 152;
  const lewy = `${m.sym}${r.v}`;
  const prawy = r.jednoatomowa || m.v === 1 ? `${r.wz}${m.v}` : `(${r.wz})${m.v}`;
  const wl = szerokoscWzoru(lewy, 30);
  const wp = szerokoscWzoru(prawy, 30);
  return (
    <g pointerEvents="none">
      <Napis x={cxm} y={yV} t={RZYM[m.v]!} size={27} weight={700} color={C.plus} />
      <Napis x={cxr} y={yV} t={RZYM[r.v]!} size={27} weight={700} color={C.minus} />
      <Wzor x={cxm} y={yS} s={m.sym} size={36} anchor="middle" />
      <Wzor x={cxr} y={yS} s={r.wz} size={36} anchor="middle" />
      <line x1={cxm + 12} y1={yL0} x2={cxr + wp / 2 - 8} y2={yL1} stroke={C.plus} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={cxr - 12} y1={yL0} x2={cxm + wl / 2 - 6} y2={yL1} stroke={C.minus} strokeWidth={2.6} strokeLinecap="round" />
      <Wzor x={cxm} y={yP} s={lewy} size={30} anchor="middle" color={C.text} />
      <Wzor x={cxr} y={yP} s={prawy} size={30} anchor="middle" color={C.text} />
      <circle cx={cxm + wl / 2 - 6} cy={yP + 1} r={11} fill="none" stroke={C.minus} strokeWidth={1.6} />
      <circle cx={cxr + wp / 2 - 7} cy={yP + 1} r={11} fill="none" stroke={C.plus} strokeWidth={1.6} />
    </g>
  );
}

/** Zdanie pod wzorem: skąd taki zapis. */
function uwagaDoWzoru(r: Reszta, nk: number, na: number, dzielnik: number, ik: number, ia: number): (string | { w: string; kolor?: string })[] {
  if (dzielnik > 1) return [`indeksy ${ik} i ${ia} skracamy przez ${dzielnik}`];
  if (r.metalNaKoncu) return [na > 1 ? "w octanach metal na końcu, reszta w nawiasie" : "w octanach metal piszemy na końcu"];
  if (!r.jednoatomowa && na > 1) return ["nawias: reszta ", { w: r.wz, kolor: C.text }, ` wzięta ${na} razy`];
  if (r.jednoatomowa && na > 1) return ["bez nawiasu: ", { w: r.wz, kolor: C.text }, " to jeden atom"];
  if (nk === 1 && na === 1) return ["indeksów równych 1 nie piszemy"];
  return ["indeksy: liczby jonów we wzorze"];
}

function Skladanka() {
  const scene = useScene();
  const anim = scene.motion > 0;
  const mId = String(useSceneValue("metal", "na"));
  const rId = String(useSceneValue("reszta", "cl"));
  const m = METALE[mId] ?? METALE.na!;
  const r = RESZTY[rId] ?? RESZTY.cl!;
  const etap = clamp(Math.round(Number(useSceneValue("etap", 5)) || 5), 1, 5);
  const krzyz = useSceneValue<boolean>("krzyz", true) !== false;
  const buduj = !!useSceneValue<boolean>("buduj", false);
  const noh = clamp(Math.round(Number(useSceneValue("oh", 0)) || 0), 0, 2);
  const sol = ulozSol(m, r);
  const hs = noh > 0 ? ulozHydroksosol(m, r, noh) : null;
  const [licz, setLicz] = useStanKroku(`${scene.step}|${mId}|${rId}|${buduj}|${noh}`, () => ({ nk: 1, na: 1 }));

  const nk = buduj ? licz.nk : etap <= 1 ? 1 : noh > 0 ? (hs?.nk ?? 1) : sol.nk;
  const na = buduj ? licz.na : etap <= 1 ? 1 : noh > 0 ? (hs?.na ?? 1) : sol.na;
  const P = nk * m.v;
  const Q = na * r.v + noh;
  const zero = P === Q;
  const pokazKrzyz = !buduj && krzyz && etap >= 3 && noh === 0;
  const pokazWzor = buduj ? zero : etap >= 4;
  const pokazNazwe = buduj ? zero : etap >= 5;
  const L = buduj || pokazKrzyz ? ZWARTY : DUZY;
  const k = buduj && zero && noh === 0 ? nk / sol.nk : 1; // ile razy więcej jonów niż w najprostszym stosunku

  const slK = sloty(nk, L.d);
  const slA = sloty(na + noh, L.d);
  const przejscie = anim ? "transform 0.55s ease, opacity 0.4s ease" : "none";
  const drobiny = (n: number, sl: [number, number][], x0: number, rys: (i: number) => ReactElement) =>
    Array.from({ length: MAX }, (_, i) => {
      const on = i < n;
      const [dx, dy] = on ? sl[i]! : [0, 0];
      return (
        <g key={i} style={{ transform: `translate(${x0 + dx}px, ${L.yG + dy}px) scale(${on ? L.s : L.s * 0.5})`, opacity: on ? 1 : 0, transition: przejscie }}>
          {rys(i)}
        </g>
      );
    });

  // wzór i nazwa (hydroksosól: OH⁻ w nawiasie zaraz po metalu)
  const minimalna = noh === 0 || (hs !== null && hs.nk === nk && hs.na === na);
  const wzor = noh > 0 ? wzorHydroksosoli(m, r, buduj ? nk : (hs?.nk ?? nk), noh, buduj ? na : (hs?.na ?? na)) : sol.wzor;
  const nazwaSoli = noh > 0 ? nazwaHydroksosoli(m, r, noh, buduj ? na : (hs?.na ?? na)) : sol.nazwa;
  const uwagaWzoru: (string | { w: string; kolor?: string })[] =
    noh > 0
      ? [minimalna ? "grupa OH w nawiasie, zaraz po metalu" : "ładunki się znoszą, ale szukaj mniejszych liczb"]
      : buduj && k > 1
        ? [`stosunek ${nk} : ${na} skracamy do ${sol.nk} : ${sol.na}`]
        : buduj
          ? uwagaDoWzoru(r, sol.nk, sol.na, 1, sol.ik, sol.ia)
          : uwagaDoWzoru(r, sol.nk, sol.na, sol.dzielnik, sol.ik, sol.ia);
  const uwagaNazwy = tylkoZapis(mId, rId)
    ? "ćwiczenie zapisu: w wodzie ta sól nie powstaje"
    : m.zmienna
      ? `${m.skad} ma zmienną wartościowość – stąd (${RZYM[m.v]})`
      : `${m.skad}: stała wartościowość`;
  const skracanie = !buduj && pokazKrzyz && sol.dzielnik > 1;

  const pelny = podpisAnionow(r, na);
  // długie nazwy anionów wodorosoli („2 aniony diwodorofosforanowe(V)”) nie mieszczą się nad grupą – wtedy wzór
  const podpisA = noh > 0 ? `${na} ${unicodeJonu(anion(r))} + ${noh} OH⁻` : pelny.length > 24 ? `${na} ${na > 1 ? "aniony" : "anion"} ${unicodeJonu(anion(r))}` : pelny;
  const opis = pokazNazwe ? `${nazwaSoli}, ${wzor}` : pokazWzor ? wzor : `${podpisKationow(m, nk)} i ${podpisA}, suma ładunków ${lad(P - Q)}`;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Sól z jonów: ${opis}.`}>
      <style>{STYL_GUZIKA}</style>

      {/* ───── jony ───── */}
      <SvgPart id="kation" anchor={[24, L.yG]}>
        <rect x={10} y={L.yLab - 24} width={280} height={L.ySum - L.yLab - 4} fill="transparent" />
        <Napis x={XK} y={L.yLab} t={podpisKationow(m, nk)} size={23} />
        {drobiny(nk, slK, XK, () => <Kation m={m} />)}
      </SvgPart>
      <SvgPart id="anion" anchor={[576, L.yG]}>
        <rect x={310} y={L.yLab - 24} width={280} height={L.ySum - L.yLab - 4} fill="transparent" />
        <Napis x={XA} y={L.yLab} t={podpisA} size={23} />
        {drobiny(na + noh, slA, XA, (i) => <Anion r={i < na ? r : RESZTA_OH} />)}
      </SvgPart>
      <Napis x={300} y={L.yG + 9} t="+" size={34} weight={700} color={C.dim} />

      {/* ───── bilans ładunków ───── */}
      <SvgPart id="bilans" anchor={[60, L.yTot - 8]}>
        <Napis x={XK} y={L.ySum} t={`${nk} · (+${m.v}) = +${P}`} size={26} weight={700} color={C.plus} />
        {noh > 0 ? (
          <Napis x={XA} y={L.ySum} t={`${na}·(−${r.v}) + ${noh}·(−1) = −${Q}`} size={24} weight={700} color={C.minus} />
        ) : (
          <Napis x={XA} y={L.ySum} t={`${na} · (−${r.v}) = −${Q}`} size={26} weight={700} color={C.minus} />
        )}
        <Napis x={300} y={L.yTot} t={`suma ładunków: +${P} − ${Q} = ${lad(P - Q)}${zero ? " ✓" : ""}`} size={26} weight={700} color={zero ? C.accent : P > Q ? C.plus : C.minus} />
      </SvgPart>

      {/* ───── podpowiedź (same jony) ───── */}
      {!buduj && !pokazKrzyz && !pokazWzor && (
        <Napis x={300} y={L.yHint} t={zero ? "ładunki się znoszą – kryształ jest obojętny" : "suma musi wynieść zero – potrzeba więcej jonów"} size={23} color={C.muted} />
      )}

      {/* ───── reguła krzyża ───── */}
      {pokazKrzyz && (
        <SvgPart id="krzyz" anchor={[110, 366]}>
          <rect x={130} y={298} width={340} height={160} fill="transparent" />
          <Krzyz m={m} r={r} y0={296} />
        </SvgPart>
      )}

      {/* ───── przyciski (układam sam) ───── */}
      {buduj && (
        <g>
          <Guzik x={32} y={300} w={112} h={70} fs={24} label="− kation" opis="Usuń jeden kation" kolor={C.plus} wyl={nk <= 1} onClick={() => nk > 1 && setLicz({ nk: nk - 1, na })} />
          <Guzik x={156} y={300} w={112} h={70} fs={24} label="+ kation" opis="Dodaj jeden kation" kolor={C.plus} wyl={nk >= MAX} onClick={() => nk < MAX && setLicz({ nk: nk + 1, na })} />
          <Guzik x={332} y={300} w={112} h={70} fs={24} label="− anion" opis="Usuń jeden anion" kolor={C.minus} wyl={na <= 1} onClick={() => na > 1 && setLicz({ nk, na: na - 1 })} />
          <Guzik x={456} y={300} w={112} h={70} fs={24} label="+ anion" opis="Dodaj jeden anion" kolor={C.minus} wyl={na + noh >= MAX} onClick={() => na + noh < MAX && setLicz({ nk, na: na + 1 })} />
          <Napis x={300} y={L.yHint} t={zero ? "ładunki się znoszą – oto sól" : "dobieraj jony, aż suma ładunków da zero"} size={23} color={zero ? C.accent : C.muted} weight={zero ? 600 : 500} />
        </g>
      )}

      {/* ───── wzór ───── */}
      {pokazWzor && (
        <SvgPart id="wzor" anchor={[44, L.yWz - 14]}>
          <rect x={80} y={L.yWz - 46} width={440} height={L.yWzN - L.yWz + 56} fill="transparent" />
          {skracanie ? (
            <g pointerEvents="none">
              <Wzor x={190} y={L.yWz} s={sol.wzorPrzedSkroceniem} size={32} anchor="middle" color={C.dim} />
              <line x1={190 - szerokoscWzoru(sol.wzorPrzedSkroceniem, 32) / 2 - 4} y1={L.yWz - 10} x2={190 + szerokoscWzoru(sol.wzorPrzedSkroceniem, 32) / 2 + 4} y2={L.yWz - 10} stroke={C.dim} strokeWidth={2} />
              <Napis x={300} y={L.yWz - 4} t="→" size={34} color={C.muted} />
              <Wzor x={410} y={L.yWz} s={wzor} size={46} anchor="middle" color={C.accent} weight={700} />
            </g>
          ) : (
            <Wzor x={300} y={L.yWz} s={wzor} size={48} anchor="middle" color={C.accent} weight={700} />
          )}
          <Zdanie x={300} y={L.yWzN} czesci={uwagaWzoru} size={23} color={C.muted} />
        </SvgPart>
      )}

      {/* ───── nazwa ───── */}
      {pokazNazwe && (
        <SvgPart id="nazwa" anchor={[44, L.yNaz - 10]}>
          <rect x={80} y={L.yNaz - 32} width={440} height={L.yNazN - L.yNaz + 40} fill="transparent" />
          <Napis x={300} y={L.yNaz} t={nazwaSoli} size={nazwaSoli.length > 28 ? 28 : 32} weight={700} color={C.text} />
          <Napis x={300} y={L.yNazN} t={uwagaNazwy} size={23} color={tylkoZapis(mId, rId) ? C.plus : C.muted} />
        </SvgPart>
      )}
    </SvgStage>
  );
}

/* ───────────────────────── widok: zastosowania ───────────────────────── */

function Zlewka9({ s, m, r }: { s: SolCodzienna; m: Metal; r: Reszta }) {
  const x = 30;
  const y = 414;
  const w = 146;
  const h = 196;
  const sol = ulozSol(m, r);
  const el = atomCentralny(r);
  const jony: ReactElement[] = [];
  const rnd = losowe(s.id.length * 7 + s.id.charCodeAt(0));
  const miejsca: [number, number][] = [];
  for (let rz = 0; rz < 2; rz++) for (let c = 0; c < 3; c++) miejsca.push([x + 30 + c * 44 + (rnd() - 0.5) * 12, y + 96 + rz * 46 + (rnd() - 0.5) * 10]);
  let nK = 0;
  let nA = 0;
  if (s.rozp === "dobrze") {
    const k = Math.max(1, Math.floor(6 / (sol.nk + sol.na)));
    nK = sol.nk * k;
    nA = sol.na * k;
  } else if (s.rozp === "slabo") {
    nK = 1;
    nA = 1;
  }
  // przemieszane: kation, anion, kation…
  const kolej: ("k" | "a")[] = [];
  let a = nK;
  let b = nA;
  while (a > 0 || b > 0) {
    if (a > 0) {
      kolej.push("k");
      a--;
    }
    if (b > 0) {
      kolej.push("a");
      b--;
    }
  }
  kolej.forEach((t, i) => {
    const [px, py] = miejsca[i]!;
    jony.push(t === "k" ? <MalyJon key={i} x={px} y={py} el={m.sym} ladunek={m.v} /> : <MalyJon key={i} x={px} y={py} el={el} ladunek={-r.v} />);
  });
  return (
    <g pointerEvents="none">
      <Zlewka x={x} y={y} w={w} h={h} poziom={0.8} />
      {s.rozp !== "dobrze" && <path d={`M${x + 8},${y + h - 2} Q${x + w / 2},${y + h - (s.rozp === "nie" ? 46 : 30)} ${x + w - 8},${y + h - 2} Z`} fill={C.osad} opacity={0.85} />}
      {jony}
    </g>
  );
}

function Zastosowania() {
  const scene = useScene();
  const srodowisko = !!useSceneValue<boolean>("srodowisko", false);
  const solV = String(useSceneValue("sol", "nacl"));
  const wybrana = SOLE9.find((s) => s.id === scene.active) ?? SOLE9.find((s) => s.id === scene.focus) ?? SOLE9.find((s) => s.id === solV) ?? SOLE9[0]!;
  const m = METALE[wybrana.metal]!;
  const r = RESZTY[wybrana.reszta]!;
  const sw = ulozSol(m, r);
  const linie = srodowisko && wybrana.koszt ? wybrana.koszt : wybrana.cecha;
  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Dziewięć soli z lekcji. Wybrana: ${sw.nazwa}, ${sw.wzor} – ${wybrana.karta}.`}>
      {SOLE9.map((s, i) => {
        const x0 = 12 + (i % 3) * 192;
        const y0 = 8 + Math.floor(i / 3) * 124;
        const sel = s.id === wybrana.id;
        const w = ulozSol(METALE[s.metal]!, RESZTY[s.reszta]!).wzor;
        return (
          <SvgPart key={s.id} id={s.id} anchor={[x0 + 168, y0 + 24]}>
            <rect x={x0 + 4} y={y0 + 4} width={184} height={112} rx={14} fill={sel ? "rgba(200,242,87,0.07)" : C.panel} stroke={sel ? C.accent : C.line} strokeWidth={sel ? 2.4 : 1} />
            <Wzor x={x0 + 96} y={y0 + 56} s={w} size={30} anchor="middle" weight={700} color={sel ? C.accent : C.text} />
            <Napis x={x0 + 96} y={y0 + 95} t={s.karta} size={22} color={sel ? C.text : C.muted} />
            {srodowisko && s.koszt && (
              <g pointerEvents="none">
                <circle cx={x0 + 26} cy={y0 + 26} r={13} fill={C.ink} stroke={C.plus} strokeWidth={2} />
                <Napis x={x0 + 26} y={y0 + 33} t="!" size={20} weight={800} color={C.plus} />
              </g>
            )}
          </SvgPart>
        );
      })}

      <line x1={12} y1={392} x2={588} y2={392} stroke={C.line} strokeWidth={1.2} />
      <Zlewka9 s={wybrana} m={m} r={r} />
      <g pointerEvents="none">
        <Napis x={198} y={432} t={sw.nazwa} size={26} weight={700} color={C.text} anchor="start" />
        {wybrana.zwyczajowa && <Napis x={198} y={465} t={`(${wybrana.zwyczajowa})`} size={22} anchor="start" />}
        <Zdanie x={198} y={502} anchor="start" size={23} color={C.muted} czesci={["jony: ", { w: kation(m), kolor: C.plus }, " i ", { w: anion(r), kolor: C.minus }]} />
        <Napis x={198} y={540} t={ROZP_OPIS[wybrana.rozp]} size={23} color={C.text} anchor="start" />
        <Napis x={198} y={580} t={linie[0]} size={22} color={srodowisko && wybrana.koszt ? C.plus : C.muted} anchor="start" />
        <Napis x={198} y={609} t={linie[1]} size={22} color={srodowisko && wybrana.koszt ? C.plus : C.muted} anchor="start" />
      </g>
    </SvgStage>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function SoleSkladanka() {
  const widok = String(useSceneValue("widok", "skladanka"));
  return widok === "zastosowania" ? <Zastosowania /> : <Skladanka />;
}

