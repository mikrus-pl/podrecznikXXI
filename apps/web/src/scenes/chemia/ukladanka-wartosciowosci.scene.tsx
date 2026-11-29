/**
 * Układanka wartościowości (SVG): atomy z „rękami” (kreskami) w liczbie równej wartościowości, jony z ładunkami
 * i wzory strukturalne cząsteczek z lekcji. Trzy tryby (`tryb`):
 *
 * 1. "rece" – metoda rąk dla dwóch pierwiastków (para z lekcji, np. "C(IV)-O", "Al-O", "H-O"). Uczeń przyciskami
 *    „−” / „+” dobiera liczbę atomów obu pierwiastków; scena łączy ręce po kolei (atom o wyższej wartościowości
 *    w środku, układ jak we wzorze strukturalnym: H–O–H, O=C=O, O=Al–O–Al=O). Wolne ręce świecą akcentem. Gdy żadna
 *    nie zostaje wolna – wzór sumaryczny (z ewentualnym skróceniem C₂O₄ → CO₂) i nazwa (tlenek węgla(IV), tlenek glinu).
 *    Dla metalu (związek jonowy) scena mówi wprost, że kreski to tylko rachunek rąk, nie cząsteczka.
 *    `krzyz: true` – po ułożeniu pokazuje też metodę krzyżową (wartościowości „na krzyż” jako indeksy).
 * 2. "jony" – związek jonowy z kationu i anionu (np. "Al3+" i "O2-"): każdy jon ma tyle żetonów „+” albo „−”, ile
 *    wynosi jego ładunek; żetony łączą się w pary. Suma = 0 → wzór (bez ładunków, najprostszy stosunek) i nazwa.
 *    `odczyt: "FeCl3"` – w drugą stronę: wzór dany, uczeń szuka ładunku kationu (anion ma znany ładunek).
 *    `rzymskie: true` – pod rachunkiem wartościowość jonów (wartość bezwzględna ładunku, liczbą rzymską).
 * 3. "struktura" – wzór strukturalny cząsteczki z lekcji, budowany etapami (przyciski w scenie „wstecz” / „dalej”):
 *    0 – atomy z rękami (wartościowość), 1 – kreski pojedyncze między sąsiadami, 2 – kreski wielokrotne,
 *    3 – kontrola: liczba kresek przy każdym atomie (bez wodorów) i rachunek przy atomie centralnym (1 + 1 + 2 + 2 = 6).
 *
 * UMOWNOŚĆ: wzór strukturalny to płaski schemat połączeń – nie pokazuje kształtu cząsteczki ani długości wiązań.
 * Wartościowości i przykłady są dokładnie takie jak w lekcjach kl. VII (np. HNO₃ w szkolnym modelu z azotem V).
 *
 * Elementy (id → YAML `parts`): "rysunek", "bilans", "wzor", "licznik-a", "licznik-b" (tryb rece);
 *   "jony", "bilans", "wzor", "kationy", "aniony", "ladunek" (tryb jony); "rysunek", "wzor", "opis", "etapy",
 *   "lancuch" (tryb struktura).
 * Stan (`params` / `state` / `controls`):
 *   tryb        – "rece" | "jony" | "struktura"
 *   para        – rece: "A-B", wartościowość zmienną w nawiasie: "C(IV)-O", "S(VI)-O", "Fe(III)-O", "N(III)-H", "H-O", "Al-Cl"
 *   na, nb      – rece: liczba atomów pierwszego i drugiego pierwiastka przy wejściu w krok (1–6; przyciski zmieniają lokalnie)
 *   krzyz       – rece: true – po ułożeniu metoda krzyżowa
 *   kation, anion – jony: "Na+", "Mg2+", "Al3+", "Fe3+", "Cu2+"…; "Cl-", "O2-", "S2-", "N3-"…
 *   kationy, aniony – jony: liczba jonów przy wejściu w krok (1–6)
 *   odczyt      – jony: wzór, z którego odczytujemy jony ("FeCl3", "Al2S3", "CaCl2"); q – ładunek kationu na start (1–3)
 *   rzymskie    – jony: true – wartościowość jonów liczbą rzymską
 *   czasteczka  – struktura: "h2" "cl2" "o2" "n2" "hcl" "h2o" "nh3" "co" "co2" "so2" "h2so4" "hno3" "h2co3" "h3po4"
 *                 "ch3cooh", łańcuchy "ch4" "c2h6" "c3h8" "c4h10" "ch3oh" "c2h5oh" albo "alkan" / "alkohol" z licznikiem
 *                 atomów węgla (n – długość na start; alkan 1–5, alkohol 1–2)
 *   etap        – struktura: etap budowy na start (0–3)
 *   zagadka     – struktura: true – wzór sumaryczny i nazwa zakryte (pytanie w powtórce; odpowiedź w następnym kroku)
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Guzik, STYL_GUZIKA, useRun, useStanKroku } from "../fizyka/rozpad-jadra-wspolne";
import { Licznik } from "./budowa-atomu-i-izotopy-wspolne";
import { Atom, C, FONT, Wzor, clamp, useElementSize, viewWidth } from "./svg-wspolne";
import {
  ALIASY,
  Czasteczka,
  N_ALKAN,
  N_ALKOHOL,
  STRUKTURY,
  type AtomG,
  type WiazanieG,
  czytajJon,
  czytajPare,
  czytajWzor,
  jonDoWzoru,
  kolorNapisu,
  kreskiAtomu,
  lancuch,
  nazwaJonowego,
  nazwaZwiazku,
  nwd,
  rzym,
  szerNapisu,
  szerWzoru,
  ukladRak,
  wzorDwu,
  zeZnakiem,
} from "./ukladanka-wartosciowosci-wspolne";

const H = 460;
const NMAX = 6;
const FS = 15.5;

const calk = (v: unknown, d: number) => {
  const x = Math.round(Number(v));
  return Number.isFinite(x) ? x : d;
};

export default function UkladankaWartosciowosci() {
  const tryb = String(useSceneValue("tryb", "rece"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 640);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Układanka wartościowości">
      <style>{STYL_GUZIKA}</style>
      {tryb === "jony" ? <TrybJony W={W} /> : tryb === "struktura" ? <TrybStruktura W={W} /> : <TrybRece W={W} />}
    </SvgStage>
  );
}

/* ───────────────────────── wspólne kawałki panelu ───────────────────────── */

function Napis({ x, y, children, size = FS, color = C.muted, weight = 500, anchor = "middle" }: { x: number; y: number; children: string; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT}>
      {children}
    </text>
  );
}

type Czlon = { w: string; size?: number; color?: string } | { t: string; size?: number; color?: string; weight?: number };

/** Wiersz wyśrodkowany w `cx`: wzory (`w`) i napisy (`t`) jeden za drugim. */
function Wiersz({ cx, y, czlony, gap = 12 }: { cx: number; y: number; czlony: Czlon[]; gap?: number }) {
  const szer = czlony.map((c) => ("w" in c ? szerWzoru(c.w, c.size ?? 30) : szerNapisu(c.t, c.size ?? 18)));
  const total = szer.reduce((s, v) => s + v, 0) + gap * (czlony.length - 1);
  let x = cx - total / 2;
  return (
    <g>
      {czlony.map((c, i) => {
        const x0 = x;
        x += szer[i]! + gap;
        return "w" in c ? (
          <Wzor key={i} x={x0} y={y} s={c.w} size={c.size ?? 30} color={c.color ?? C.text} />
        ) : (
          <text key={i} x={x0} y={y} fontSize={c.size ?? 18} fontWeight={c.weight ?? 500} fill={c.color ?? C.muted} fontFamily={FONT}>
            {c.t}
          </text>
        );
      })}
    </g>
  );
}

/** Metoda krzyżowa: wartościowości nad symbolami, kreski „na krzyż” do indeksów dolnych. */
const ODST_KRZYZA = 26;
function Krzyz({ x, y, a, va, b, vb, fs = 28 }: { x: number; y: number; a: string; va: number; b: string; vb: number; fs?: number }) {
  const sub = fs * 0.68;
  const wa = szerWzoru(a, fs);
  const wb = szerWzoru(b, fs);
  const xa = x;
  const xb = x + wa + sub * 0.62 + ODST_KRZYZA;
  const yN = y - fs * 1.2;
  const kol = "rgba(200,242,87,0.8)";
  return (
    <g fontFamily={FONT}>
      <text x={xa + wa / 2} y={yN} textAnchor="middle" fontSize={15} fontWeight={700} fill={kolorNapisu(a)}>
        {rzym(va)}
      </text>
      <text x={xb + wb / 2} y={yN} textAnchor="middle" fontSize={15} fontWeight={700} fill={kolorNapisu(b)}>
        {rzym(vb)}
      </text>
      <line x1={xa + wa / 2 + 6} y1={yN + 4} x2={xb + wb + 2} y2={y - fs * 0.02} stroke={kol} strokeWidth={1.6} strokeLinecap="round" />
      <line x1={xb + wb / 2 - 6} y1={yN + 4} x2={xa + wa + 2} y2={y - fs * 0.02} stroke={kol} strokeWidth={1.6} strokeLinecap="round" />
      <text x={xa} y={y} fontSize={fs} fontWeight={600} fill={C.text}>
        {a}
        <tspan dy={fs * 0.32} fontSize={sub} fill={C.accent}>
          {vb}
        </tspan>
      </text>
      <text x={xb} y={y} fontSize={fs} fontWeight={600} fill={C.text}>
        {b}
        <tspan dy={fs * 0.32} fontSize={sub} fill={C.accent}>
          {va}
        </tspan>
      </text>
    </g>
  );
}
const szerKrzyza = (a: string, b: string, fs = 28) => szerWzoru(a, fs) + fs * 0.68 * 0.62 + ODST_KRZYZA + szerWzoru(b, fs) + fs * 0.68 * 0.62;

const ileTakich = (k: number, jonowy: boolean) =>
  k >= 5 ? `${k} takich samych ${jonowy ? "zestawów" : "cząsteczek"}` : `${k} takie same ${jonowy ? "zestawy" : "cząsteczki"}`;

/* ───────────────────────── tryb 1: metoda rąk ───────────────────────── */

function TrybRece({ W }: { W: number }) {
  const scene = useScene();
  const paraS = String(useSceneValue("para", "H-O"));
  const { a, va, b, vb } = czytajPare(paraS);
  const na0 = clamp(calk(useSceneValue("na", 1), 1), 1, NMAX);
  const nb0 = clamp(calk(useSceneValue("nb", 1), 1), 1, NMAX);
  const krzyz = useSceneValue<unknown>("krzyz", false) === true;
  const [lok, setLok] = useStanKroku(`${scene.step}|${paraS}|${na0}|${nb0}`, () => ({ na: na0, nb: nb0 }));
  const { na, nb } = lok;

  const ramka = { x: 12, y: 10, w: W - 24, h: 218 };
  const u = ukladRak(a.sym, va, na, b.sym, vb, nb, ramka.w / ramka.h);
  const ok = u.wolneA === 0 && u.wolneB === 0;
  const k = nwd(na, nb);
  const pelny = wzorDwu(a.sym, na, b.sym, nb);
  const prosty = wzorDwu(a.sym, na / k, b.sym, nb / k);
  const nazwa = nazwaZwiazku(a, va, b, prosty);
  const jonowy = a.metal;
  const rA = na * va;
  const rB = nb * vb;

  // metoda krzyżowa: wartościowość A → indeks B i odwrotnie, potem skracanie
  const kk = nwd(va, vb);
  const zKrzyza = `${a.sym}${vb}${b.sym}${va}`;
  const poKrzyzu = wzorDwu(a.sym, vb / kk, b.sym, va / kk);

  let uwaga = "";
  if (ok && jonowy) uwaga = "Związek jonowy: to rachunek rąk, nie cząsteczka.";
  else if (ok && a.sym === "P" && b.sym === "O") uwaga = "Prawdziwa cząsteczka to P₄O₁₀ (ten sam stosunek 2 : 5).";

  const lw = (W - 24 - 16) / 2;
  const opis = `${a.nazwa}: ${na} at., ${rA} rąk; ${b.nazwa}: ${nb} at., ${rB} rąk; ${ok ? `wzór ${prosty}${nazwa ? `, ${nazwa}` : ""}` : "zostały wolne ręce"}`;

  return (
    <g aria-label={opis}>
      <SvgPart id="rysunek" anchor={[24, 24]}>
        <rect x={ramka.x} y={ramka.y} width={ramka.w} height={ramka.h} fill="transparent" />
        <Czasteczka atomy={u.atomy} wiazania={u.wiazania} ramka={ramka} />
      </SvgPart>

      <SvgPart id="bilans" anchor={[22, 248]}>
        <rect x={12} y={238} width={W - 24} height={48} fill="transparent" />
        <Napis x={W * 0.27} y={256} color={kolorNapisu(a.sym)} weight={600}>{`ręce ${a.sym}: ${na} · ${va} = ${rA}`}</Napis>
        <Napis x={W / 2} y={257} size={20} color={rA === rB ? C.accent : C.muted} weight={700}>
          {rA === rB ? "=" : "≠"}
        </Napis>
        <Napis x={W * 0.73} y={256} color={kolorNapisu(b.sym)} weight={600}>{`ręce ${b.sym}: ${nb} · ${vb} = ${rB}`}</Napis>
        <Napis x={W / 2} y={280} color={ok ? C.accent : C.text} weight={600}>
          {ok
            ? u.kopie > 1
              ? `Żadna ręka nie jest wolna – to ${ileTakich(u.kopie, jonowy)}.`
              : "Żadna ręka nie została wolna."
            : u.wolneA
              ? `Wolne ręce przy ${a.sym}: ${u.wolneA}`
              : `Wolne ręce przy ${b.sym}: ${u.wolneB}`}
        </Napis>
      </SvgPart>

      <SvgPart id="wzor" anchor={[22, 312]}>
        <rect x={12} y={292} width={W - 24} height={84} fill="transparent" />
        {ok ? (
          krzyz ? (
            (() => {
              const czlony: Czlon[] = [{ t: "→", size: 22 }, { w: zKrzyza }];
              // skracanie przez wspólny dzielnik; jedynek w indeksie nie piszemy (Na₂O₁ → Na₂O)
              if (kk > 1) czlony.push({ t: `÷${kk} →`, size: 18 }, { w: poKrzyzu });
              else if (poKrzyzu !== zKrzyza) czlony.push({ t: "→", size: 22 }, { w: poKrzyzu });
              const szerR = czlony.reduce((s, c) => s + ("w" in c ? szerWzoru(c.w, 30) : szerNapisu(c.t, c.size ?? 18)), 0) + 12 * (czlony.length - 1);
              const sk = szerKrzyza(a.sym, b.sym);
              const x0 = W / 2 - (sk + 14 + szerR) / 2;
              return (
                <g>
                  <Krzyz x={x0} y={336} a={a.sym} va={va} b={b.sym} vb={vb} />
                  <Wiersz cx={x0 + sk + 14 + szerR / 2} y={336} czlony={czlony} />
                </g>
              );
            })()
          ) : (
            <Wiersz cx={W / 2} y={324} czlony={k > 1 ? [{ w: pelny, color: C.muted }, { t: `÷${k} →`, size: 18 }, { w: prosty }] : [{ w: prosty }]} />
          )
        ) : (
          <Napis x={W / 2} y={320} size={14.5} color={C.dim}>
            Dobierz liczby atomów tak, żeby żadna ręka nie została wolna.
          </Napis>
        )}
        {ok && nazwa && (
          <Napis x={W / 2} y={krzyz ? 363 : 355} size={18} color={C.text} weight={600}>
            {nazwa}
          </Napis>
        )}
        {uwaga && (
          <Napis x={W / 2} y={381} size={13.5} color={C.muted}>
            {uwaga}
          </Napis>
        )}
      </SvgPart>

      <SvgPart id="licznik-a" anchor={[24, 394]}>
        <Licznik
          x={12}
          y={404}
          w={lw}
          podpis={`atomy ${a.sym} (${rzym(va)})`}
          kolor={kolorNapisu(a.sym)}
          wartosc={na}
          min={1}
          max={NMAX}
          nazwaCzastki={`atom ${a.dop}`}
          onZmiana={(d) => d && setLok({ na: clamp(na + d, 1, NMAX), nb })}
        />
      </SvgPart>
      <SvgPart id="licznik-b" anchor={[W - 12 - lw + 12, 394]}>
        <Licznik
          x={W - 12 - lw}
          y={404}
          w={lw}
          podpis={`atomy ${b.sym} (${rzym(vb)})`}
          kolor={kolorNapisu(b.sym)}
          wartosc={nb}
          min={1}
          max={NMAX}
          nazwaCzastki={`atom ${b.dop}`}
          onZmiana={(d) => d && setLok({ na, nb: clamp(nb + d, 1, NMAX) })}
        />
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── tryb 2: związki jonowe ───────────────────────── */

function TrybJony({ W }: { W: number }) {
  const scene = useScene();
  const odczytS = String(useSceneValue("odczyt", ""));
  const dany = czytajWzor(odczytS);
  const katS = String(useSceneValue("kation", "Na+"));
  const anS = String(useSceneValue("anion", "Cl-"));
  const k0 = clamp(calk(useSceneValue("kationy", 1), 1), 1, NMAX);
  const a0 = clamp(calk(useSceneValue("aniony", 1), 1), 1, NMAX);
  const q0 = clamp(calk(useSceneValue("q", 1), 1), 1, 3);
  const rzymskie = useSceneValue<unknown>("rzymskie", false) === true;

  const kj = czytajJon(dany ? dany.a.sym : katS);
  const aj = czytajJon(dany ? dany.b.sym : anS);
  const kat = kj.el;
  const an = aj.el;
  const qa = aj.q ?? (an.jon && an.jon < 0 ? an.jon : -1);
  const qkZadany = kj.q ?? (kat.jon && kat.jon > 0 ? kat.jon : 1);

  const [lok, setLok] = useStanKroku(`${scene.step}|${odczytS}|${katS}|${anS}|${k0}|${a0}|${q0}`, () => ({
    nk: dany ? dany.na : k0,
    nan: dany ? dany.nb : a0,
    q: q0,
  }));
  const nk = dany ? dany.na : lok.nk;
  const nan = dany ? dany.nb : lok.nan;
  const qk = dany ? lok.q : qkZadany;
  const suma = nk * qk + nan * qa;
  const ok = suma === 0;
  const k = nwd(nk, nan);
  const pelny = wzorDwu(kat.sym, nk, an.sym, nan);
  const prosty = wzorDwu(kat.sym, nk / k, an.sym, nan / k);
  const nazwa = nazwaJonowego(kat, qk, an);

  /* ── rysunek: kationy u góry, aniony u dołu, żetony ładunku łączą się w pary ── */
  const yK = 48;
  const yA = 196;
  const rzad = (n: number) => {
    const sp = Math.min(84, (W - 24) / n);
    return { sp, x: (i: number) => W / 2 + (i - (n - 1) / 2) * sp };
  };
  const rk = rzad(nk);
  const ra = rzad(nan);
  const r = clamp(Math.min(rk.sp, ra.sp) * 0.3, 14, 22);
  const tr = 9;
  const zetony = (n: number, q: number, rz: { sp: number; x: (i: number) => number }, y: number) => {
    const ts = Math.min(20, (rz.sp - 4) / Math.abs(q));
    const out: { x: number; y: number }[] = [];
    for (let i = 0; i < n; i++) for (let t = 0; t < Math.abs(q); t++) out.push({ x: rz.x(i) + (t - (Math.abs(q) - 1) / 2) * ts, y });
    return out;
  };
  const plus = zetony(nk, qk, rk, yK + r + 18);
  const minus = zetony(nan, qa, ra, yA - r - 18);
  const pary = Math.min(plus.length, minus.length);

  const zeton = (key: string, x: number, y: number, dodatni: boolean, wolny: boolean) => (
    <g key={key}>
      {wolny && <circle cx={x} cy={y} r={tr + 4} fill="none" stroke={C.accent} strokeWidth={1.6} strokeDasharray="3 2.5" />}
      <circle cx={x} cy={y} r={tr} fill={C.ink} stroke={dodatni ? C.plus : C.minus} strokeWidth={1.6} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={dodatni ? C.plus : C.minus} fontFamily={FONT}>
        {dodatni ? "+" : "−"}
      </text>
    </g>
  );

  const rachunek = `${nk} · (${zeZnakiem(qk)}) + ${nan} · (${zeZnakiem(qa)}) = ${zeZnakiem(nk * qk)} ${nan * qa < 0 ? "−" : "+"} ${Math.abs(nan * qa)} = ${zeZnakiem(suma)}`;
  let status: string;
  if (dany) status = ok ? "Suma 0 – tak, ten ładunek pasuje." : "Ładunki się nie zerują – zmień ładunek kationu.";
  else if (ok) status = k > 1 ? `Suma 0, ale wzór podaje najprostszy stosunek ${nk / k} : ${nan / k}.` : "Suma ładunków 0 – związek jest obojętny.";
  else status = suma > 0 ? `Za dużo ładunku dodatniego (${zeZnakiem(suma)}).` : `Za dużo ładunku ujemnego (${zeZnakiem(suma)}).`;

  const lw = (W - 24 - 16) / 2;
  const opis = `${nk} × ${kat.sym} ładunek ${zeZnakiem(qk)}, ${nan} × ${an.sym} ładunek ${zeZnakiem(qa)}, suma ${zeZnakiem(suma)}${ok ? `, wzór ${prosty}` : ""}`;

  return (
    <g aria-label={opis}>
      <SvgPart id="jony" anchor={[24, 24]}>
        <rect x={12} y={10} width={W - 24} height={218} fill="transparent" />
        {Array.from({ length: pary }, (_, i) => (
          <line key={i} x1={plus[i]!.x} y1={plus[i]!.y + tr} x2={minus[i]!.x} y2={minus[i]!.y - tr} stroke="rgba(255,255,255,0.5)" strokeWidth={2} strokeLinecap="round" />
        ))}
        {plus.map((z, i) => zeton(`p${i}`, z.x, z.y, true, i >= pary))}
        {minus.map((z, i) => zeton(`m${i}`, z.x, z.y, false, i >= pary))}
        {Array.from({ length: nk }, (_, i) => (
          <Atom key={`k${i}`} x={rk.x(i)} y={yK} el={kat.sym} r={r} ladunek={qk} />
        ))}
        {Array.from({ length: nan }, (_, i) => (
          <Atom key={`a${i}`} x={ra.x(i)} y={yA} el={an.sym} r={r} ladunek={qa} />
        ))}
      </SvgPart>

      <SvgPart id="bilans" anchor={[22, 248]}>
        <rect x={12} y={238} width={W - 24} height={48} fill="transparent" />
        <Napis x={W / 2} y={256} color={C.text} weight={600}>
          {rachunek}
        </Napis>
        <Napis x={W / 2} y={280} color={ok ? C.accent : C.text} weight={600}>
          {status}
        </Napis>
      </SvgPart>

      <SvgPart id="wzor" anchor={[22, 312]}>
        <rect x={12} y={292} width={W - 24} height={84} fill="transparent" />
        {dany ? (
          <Wiersz
            cx={W / 2}
            y={324}
            czlony={
              ok
                ? [{ w: odczytS }, { t: "→", size: 22 }, { w: jonDoWzoru(kat.sym, qk), size: 26 }, { t: "i", size: 18 }, { w: jonDoWzoru(an.sym, qa), size: 26 }]
                : [{ w: odczytS }, { t: "– jaki ładunek ma kation?", size: 17 }]
            }
          />
        ) : ok ? (
          <Wiersz cx={W / 2} y={324} czlony={k > 1 ? [{ w: pelny, color: C.muted }, { t: `÷${k} →`, size: 18 }, { w: prosty }] : [{ w: prosty }]} />
        ) : (
          <Napis x={W / 2} y={320} size={14.5} color={C.dim}>
            Dobierz liczby jonów tak, żeby suma ładunków wyszła 0.
          </Napis>
        )}
        {ok && nazwa && (
          <Napis x={W / 2} y={354} size={18} color={C.text} weight={600}>
            {nazwa}
          </Napis>
        )}
        <Napis x={W / 2} y={381} size={13.5} color={C.muted}>
          {rzymskie
            ? `wartościowość: ${kat.sym} – ${rzym(Math.abs(qk))}, ${an.sym} – ${rzym(Math.abs(qa))} (ładunek bez znaku)`
            : ok
              ? "Kation piszemy pierwszy; we wzorze nie ma ładunków."
              : ""}
        </Napis>
      </SvgPart>

      {dany ? (
        <SvgPart id="ladunek" anchor={[W / 2 - lw / 2 + 12, 394]}>
          <Licznik
            x={W / 2 - lw / 2}
            y={404}
            w={lw}
            podpis={`ładunek ${kat.sym} (+)`}
            kolor={C.plus}
            wartosc={qk}
            min={1}
            max={3}
            nazwaCzastki="jeden ładunek dodatni"
            onZmiana={(d) => d && setLok({ ...lok, q: clamp(lok.q + d, 1, 3) })}
          />
        </SvgPart>
      ) : (
        <>
          <SvgPart id="kationy" anchor={[24, 394]}>
            <Licznik x={12} y={404} w={lw} podpis={`kationy ${kat.sym}`} kolor={C.plus} wartosc={nk} min={1} max={NMAX} nazwaCzastki={`kation ${kat.dop}`} onZmiana={(d) => d && setLok({ ...lok, nk: clamp(nk + d, 1, NMAX) })} />
          </SvgPart>
          <SvgPart id="aniony" anchor={[W - 12 - lw + 12, 394]}>
            <Licznik x={W - 12 - lw} y={404} w={lw} podpis={`aniony ${an.sym}`} kolor={C.minus} wartosc={nan} min={1} max={NMAX} nazwaCzastki={`anion ${an.dop}`} onZmiana={(d) => d && setLok({ ...lok, nan: clamp(nan + d, 1, NMAX) })} />
          </SvgPart>
        </>
      )}
    </g>
  );
}

/* ───────────────────────── tryb 3: wzory strukturalne ───────────────────────── */

const ETAPY = ["atomy i ich ręce", "kreski pojedyncze", "kreski wielokrotne", "kontrola kresek"];
const CZAS = 0.45;

function TrybStruktura({ W }: { W: number }) {
  const scene = useScene();
  const id = String(useSceneValue("czasteczka", "h2o")).toLowerCase();
  const etap0 = clamp(calk(useSceneValue("etap", 3), 3), 0, 3);
  const n0 = calk(useSceneValue("n", 2), 2);
  const zagadka = useSceneValue<unknown>("zagadka", false) === true;
  const zLicznikiem = id === "alkan" || id === "alkohol";
  const alkohol = id === "alkohol" || (ALIASY[id]?.[1] ?? false);
  const nMax = alkohol ? N_ALKOHOL : N_ALKAN;

  const [lok, setLok] = useStanKroku(`${scene.step}|${id}|${etap0}|${n0}`, () => ({ etap: etap0, n: clamp(n0, 1, nMax) }));
  const etap = lok.etap;
  const s = STRUKTURY[id] ?? (zLicznikiem ? lancuch(lok.n, alkohol) : ALIASY[id] ? lancuch(ALIASY[id]![0], ALIASY[id]![1]) : STRUKTURY.h2o!);

  const t = useRun(`${scene.step}|${id}|${etap}|${lok.n}`, CZAS, scene.motion > 0);
  const pojaw = clamp(t / CZAS, 0, 1);

  const wiazania: WiazanieG[] = s.wiazania.map(([i, j, k]) => ({
    i,
    j,
    k,
    pelne: etap === 0 ? 0 : etap === 1 ? 1 : k,
    noweOd: etap === 1 ? 0 : etap === 2 ? 1 : k,
  }));
  const wart = s.atomy.map((_, i) => kreskiAtomu(i, wiazania));
  const tylkoH = s.atomy.every(([el]) => el === "H");
  const atomy: AtomG[] = s.atomy.map(([el, gx, gy], i) => ({
    el,
    gx,
    gy,
    wolne: 0,
    znaczek: etap === 3 && (el !== "H" || tylkoH) ? wart[i] : null,
    wyroznij: etap === 3 && s.centrum === i,
  }));

  // pierwiastki w kolejności: atom centralny, potem jak w rysunku; wartościowość każdego (w tej cząsteczce)
  const kolej: string[] = [];
  const dodaj = (el: string) => !kolej.includes(el) && kolej.push(el);
  if (s.centrum != null) dodaj(s.atomy[s.centrum]![0]);
  s.atomy.forEach(([el]) => el !== "H" && dodaj(el));
  if (s.atomy.some(([el]) => el === "H")) dodaj("H");
  const wartEl = (el: string) => wart[s.atomy.findIndex(([e]) => e === el)] ?? 0;

  const wolnePrzy = [...new Set(s.atomy.filter((_, i) => kreskiAtomu(i, wiazania, true) < wart[i]!).map(([el]) => el))];
  const ileWiel = (k: number) => s.wiazania.filter((w) => w[2] === k).length;
  const odmiana = (n: number, j: string, m: string, w: string) => (n === 1 ? j : n >= 2 && n <= 4 ? m : w);

  let linia2 = "";
  let linia3 = "";
  if (etap === 0) {
    linia2 = "Każdy atom ma tyle rąk, ile wynosi jego wartościowość:";
    linia3 = kolej.map((el) => `${el} – ${wartEl(el)}`).join(", ");
  } else if (etap === 1) {
    linia2 = "Najpierw pojedyncze kreski między sąsiadami.";
    linia3 = wolnePrzy.length ? `Wolne ręce zostały przy: ${wolnePrzy.join(", ")}` : "Wszystkie ręce zajęte – nic nie trzeba dokładać.";
  } else if (etap === 2) {
    const d2 = ileWiel(2);
    const d3 = ileWiel(3);
    linia2 = d2 || d3 ? "Wolne ręce sąsiadów łączą się w drugą (i trzecią) kreskę." : "Nie ma czego dokładać – same wiązania pojedyncze.";
    const czesci = [d2 ? `${d2} ${odmiana(d2, "wiązanie podwójne", "wiązania podwójne", "wiązań podwójnych")}` : "", d3 ? `${d3} ${odmiana(d3, "wiązanie potrójne", "wiązania potrójne", "wiązań potrójnych")}` : ""].filter(Boolean);
    linia3 = czesci.length ? `W cząsteczce: ${czesci.join(" i ")}.` : "";
  } else {
    if (s.centrum != null) {
      const c = s.centrum;
      const P = s.atomy[c]!;
      // kolejność jak w lekcji: w górę, w dół, w lewo, w prawo
      const kier = (j: number) => {
        const Q = s.atomy[j]!;
        return Q[2] < P[2] ? 0 : Q[2] > P[2] ? 1 : Q[1] < P[1] ? 2 : 3;
      };
      const przy = s.wiazania.filter((w) => w[0] === c || w[1] === c).map((w) => ({ k: w[2], d: kier(w[0] === c ? w[1] : w[0]) }));
      przy.sort((x, y) => x.d - y.d);
      const suma = przy.reduce((acc, w) => acc + w.k, 0);
      linia2 = `Kreski przy ${P[0]}: ${przy.length > 1 ? `${przy.map((w) => w.k).join(" + ")} = ` : ""}${suma} → wartościowość ${rzym(suma)}`;
      linia3 = kolej
        .slice(1)
        .map((el) => `każdy ${el} – ${wartEl(el)}`)
        .join(", ");
    } else {
      linia2 = `Kreski: ${kolej.map((el) => `${el} – ${wartEl(el)}`).join(", ")}`;
      linia3 = kolej.length > 1 ? "Każdy atom ma tyle kresek, ile wynosi jego wartościowość." : `${s.atomy.length} atomy, każdy z ${wartEl(kolej[0]!)} ${odmiana(wartEl(kolej[0]!), "kreską", "kreskami", "kreskami")}.`;
    }
  }

  const ramka = { x: 12, y: 10, w: W - 24, h: 222 };
  const ileC = s.atomy.filter(([el]) => el === "C").length;
  const ileH = s.atomy.filter(([el]) => el === "H").length;
  const opis = `${zagadka ? "cząsteczka do rozpoznania" : `${s.wzor}, ${s.nazwa}`}; etap ${etap + 1} z 4: ${ETAPY[etap]}. ${linia2} ${linia3}`;

  /* ── dół: licznik atomów węgla (łańcuchy) i przyciski etapów ── */
  const lw = Math.min(170, (W - 24) * 0.42);
  const ex0 = zLicznikiem ? 12 + lw + 14 : 12;
  const ex1 = W - 12;
  const bw = 58;
  const by = 392;

  return (
    <g aria-label={opis}>
      <SvgPart id="rysunek" anchor={[24, 24]}>
        <rect x={ramka.x} y={ramka.y} width={ramka.w} height={ramka.h} fill="transparent" />
        <Czasteczka atomy={atomy} wiazania={wiazania} ramka={ramka} pojaw={pojaw} />
      </SvgPart>

      <SvgPart id="wzor" anchor={[22, 252]}>
        <rect x={12} y={240} width={W - 24} height={32} fill="transparent" />
        {zagadka ? (
          <Wiersz cx={W / 2} y={264} czlony={[{ t: "Wzór sumaryczny:", size: 17 }, { t: "?", size: 26, color: C.accent, weight: 700 }]} />
        ) : (
          <Wiersz cx={W / 2} y={264} czlony={[{ w: s.wzor, size: 26 }, { t: `– ${s.nazwa}`, size: 17, color: C.text }]} />
        )}
      </SvgPart>

      <SvgPart id="opis" anchor={[22, 294]}>
        <rect x={12} y={278} width={W - 24} height={70} fill="transparent" />
        <Napis x={W / 2} y={292} color={etap === 3 ? C.accent : C.text} weight={600}>
          {linia2}
        </Napis>
        <Napis x={W / 2} y={314} color={C.muted}>
          {linia3}
        </Napis>
        <Napis x={W / 2} y={336} size={13.5} color={C.dim}>
          {s.uwaga ?? (zLicznikiem && !zagadka ? `${ileC} C i ${ileH} H – każdy kolejny C dokłada grupę –CH₂–` : "")}
        </Napis>
      </SvgPart>

      {zLicznikiem && (
        <SvgPart id="lancuch" anchor={[24, by - 12]}>
          <Licznik x={12} y={by - 8} w={lw} podpis="atomy C" kolor={kolorNapisu("C")} wartosc={lok.n} min={1} max={nMax} nazwaCzastki="atom węgla" onZmiana={(d) => d && setLok({ ...lok, n: clamp(lok.n + d, 1, nMax) })} />
        </SvgPart>
      )}

      <SvgPart id="etapy" anchor={[ex0 + 12, by - 12]}>
        <rect x={ex0} y={by - 6} width={ex1 - ex0} height={56} fill="transparent" />
        <Napis x={zLicznikiem ? (ex0 + ex1) / 2 : W / 2} y={zLicznikiem ? by - 8 : 362} size={zLicznikiem ? 13.5 : 14.5} color={C.muted} weight={600}>
          {zLicznikiem ? `${etap + 1}/4: ${ETAPY[etap]}` : `etap ${etap + 1} z 4: ${ETAPY[etap]}`}
        </Napis>
        <Guzik x={ex0} y={by} w={bw} h={44} label="◀" opis="poprzedni etap" kolor={C.accent} wyl={etap === 0} fs={18} onClick={() => etap > 0 && setLok({ ...lok, etap: etap - 1 })} />
        <g>
          {[0, 1, 2, 3].map((e) => {
            const wolne = ex1 - bw - 34 - (ex0 + bw);
            const krok = Math.min(18, (wolne - 14) / 3);
            const cx = (ex0 + bw + ex1 - bw - 34) / 2 + (e - 1.5) * krok;
            return <circle key={e} cx={cx} cy={by + 22} r={4.5} fill={e <= etap ? C.accent : "none"} stroke={e <= etap ? C.accent : C.dim} strokeWidth={1.5} />;
          })}
        </g>
        <Guzik
          x={ex1 - bw - 34}
          y={by}
          w={bw + 34}
          h={44}
          label={etap === 3 ? "od nowa" : "dalej ▶"}
          opis={etap === 3 ? "zacznij budowę od nowa" : "następny etap"}
          kolor={C.accent}
          fs={16}
          onClick={() => setLok({ ...lok, etap: etap === 3 ? 0 : etap + 1 })}
        />
      </SvgPart>
    </g>
  );
}
