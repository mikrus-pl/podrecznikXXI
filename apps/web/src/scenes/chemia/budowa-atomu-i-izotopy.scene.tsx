/**
 * Kreator drobiny: atom, jon i izotop z protonów, neutronów i elektronów (SVG).
 *
 * W środku jądro z policzalnych nukleonów (protony różowe, neutrony szare – jak w scenach fizyki jądrowej), wokół
 * rozmyta chmura elektronowa; niebieskie kropki pokazują tylko LICZBĘ elektronów, nie ich tory. Trzy liczniki
 * z przyciskami „−” i „+” zmieniają liczbę protonów (Z = 1…20), neutronów (N = 0…28) i elektronów (0…Z + 3).
 * Karta obok liczy na żywo: symbol i nazwę pierwiastka, zapis ᴬ_Z E, bilans ładunku (+Z, −e, razem) i rodzaj drobiny
 * (atom obojętny / kation / anion). Pod rysunkiem: czy jądro o takim składzie jest trwałe (tylko to, co pewne),
 * opcjonalnie rząd izotopów pierwiastka i porównanie z drugim jądrem („izotopy” czy „dwa różne pierwiastki”).
 *
 * UMOWNOŚĆ: rysunek nie zachowuje skali – atom jest ok. 100 000 razy większy od jądra (przełącznik `skala` rysuje
 * jądro jako kropkę i podaje, ile razy nawet ona jest za duża – liczone z wymiarów rysunku). Wielkość chmury i położenia
 * kropek są umowne; chmura „ożywa” tylko na chwilę po zmianie stanu, w spoczynku scena stoi.
 *
 * Elementy (id → YAML `parts`): "jadro", "chmura", "proton", "neutron", "elektron" (trzy liczniki), "zapis",
 *   "ladunek", "komunikat", "izotopy".
 * Stan (`params` / `state` / `controls`):
 *   protony, neutrony, elektrony – skład drobiny przy wejściu w krok (zmiany przyciskami są lokalne i wracają do
 *                ustawień kroku przy zmianie kroku; NIE dawaj tych kluczy do `controls` jako suwaków)
 *   wyroznij   – "nic" | "protony" | "neutrony" | "elektrony" – pozostałe cząstki bledną
 *   zapis      – true: pełny zapis ᴬ_Z E i rachunek A = Z + N; false: sam symbol z ładunkiem (lekcje przed liczbą masową)
 *   izotopy    – true: rząd izotopów do kliknięcia, uwagi o izotopach i średnia masa atomowa
 *   porownaj   – "C-14" itp.: drugie jądro do porównania (werdykt: izotopy / różne pierwiastki / to samo jądro)
 *   skala      – true: jądro jako kropka + ile razy atom jest większy od jądra
 *   zablokuj   – "jadro": liczniki protonów i neutronów nie działają (reakcja chemiczna zmienia tylko elektrony)
 *   zagadka    – true: karta z nazwą, zapisem i ładunkiem jest zakryta (pytanie w powtórce; odpowiedź w następnym kroku)
 */
import { useId } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { Kulka, R_KULKI, STYL_GUZIKA, miejsca, promienJadra, useNaEkranie, useRun, useStanKroku } from "../fizyka/rozpad-jadra-wspolne";
import { C, FONT, clamp, fmt, lerp, useElementSize, viewWidth } from "./svg-wspolne";
import {
  Licznik,
  ZapisDrobiny,
  Z_MAX,
  izotopyDoWyboru,
  nazwaDrobiny,
  nuklidZKlucza,
  pierwiastek,
  stanJadra,
  typyRowno,
  zapisTekstem,
  zeZnakiem,
} from "./budowa-atomu-i-izotopy-wspolne";

const H = 440;
const N_MAX = 28;
/** ile razy średnica atomu jest większa od średnicy jądra (rząd wielkości, jak w lekcji) */
const ATOM_DO_JADRA = 100_000;
const CZAS = 1.3;
const ZLOTY = Math.PI * (3 - Math.sqrt(5));

interface Sklad {
  p: number;
  n: number;
  e: number;
}

const calk = (v: unknown, domyslna: number) => {
  const x = Math.round(Number(v));
  return Number.isFinite(x) ? x : domyslna;
};

/** Odstęp nukleonów w krążku: małe jądra rysujemy większymi kulkami (z plusem na protonie). */
const odstep = (A: number) => (A <= 4 ? 18 : A <= 14 ? 13.5 : A <= 27 ? 11.5 : 9.8);

/** Umowne miejsce i-tego elektronu w chmurze: kąt i ułamek odległości (stałe – dodanie elektronu nie rusza pozostałych). */
function miejsceElektronu(i: number): { kat: number; ulamek: number } {
  const rnd = seeded(1000 + i * 97);
  return { kat: i * ZLOTY + rnd() * 0.5, ulamek: Math.pow(rnd(), 1.25) };
}

export default function BudowaAtomuIIzotopy() {
  const scene = useScene();
  const gradId = useId().replace(/:/g, "");
  const p0 = clamp(calk(useSceneValue("protony", 6), 6), 1, Z_MAX);
  const n0 = clamp(calk(useSceneValue("neutrony", 6), 6), 0, N_MAX);
  const e0 = clamp(calk(useSceneValue("elektrony", p0), p0), 0, p0 + 3);
  const wyroznij = String(useSceneValue("wyroznij", "nic"));
  const pelnyZapis = useSceneValue<unknown>("zapis", true) !== false;
  const zIzotopami = useSceneValue<unknown>("izotopy", false) === true;
  const porownaj = nuklidZKlucza(useSceneValue("porownaj", ""));
  const skala = useSceneValue<unknown>("skala", false) === true;
  const blokadaJadra = String(useSceneValue("zablokuj", "")) === "jadro";
  const zagadka = useSceneValue<unknown>("zagadka", false) === true;

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 640);
  const naEkranie = useNaEkranie(svgRef);

  // skład zmieniany przyciskami jest lokalny: wraca do ustawień kroku, gdy zmienia się krok albo jego stan
  const [lok, setLok] = useStanKroku<{ s: Sklad; nr: number; msg: string }>(`${scene.step}|${p0}|${n0}|${e0}|${blokadaJadra}`, () => ({
    s: { p: p0, n: n0, e: e0 },
    nr: 0,
    msg: "",
  }));
  const { p: Z, n: N, e } = lok.s;
  const A = Z + N;
  const q = Z - e;
  const el = pierwiastek(Z);
  const stan = stanJadra(Z, N);

  const zmien = (co: keyof Sklad, delta: number, zablokowane = false) => {
    if (delta === 0) {
      setLok({ ...lok, msg: zablokowane ? "W reakcji chemicznej jądro się nie zmienia." : "" });
      return;
    }
    const s = { ...lok.s, [co]: lok.s[co] + delta };
    s.e = Math.min(s.e, s.p + 3); // najwyżej anion 3−
    setLok({ s, nr: lok.nr + 1, msg: "" });
  };

  /* ── układ (jeden dla wszystkich szerokości; W = 400…640) ── */
  const R = 100;
  const cx = Math.round(W * 0.29);
  const cy = 122;
  const d = odstep(A);
  const rj = promienJadra(A, d);
  const Rc = e === 0 ? 0 : Math.max(rj + 30, R * lerp(0.66, 1, Math.sqrt(Math.min(e, 20) / 20)));
  const kx0 = cx + R + 14; // karta po prawej
  const kx1 = W - 12;
  const kcx = (kx0 + kx1) / 2;
  const fs = 15.5;

  /* ── krótkie ożywienie chmury po zmianie stanu ── */
  const t = useRun(`${scene.step}|${Z}|${N}|${e}|${lok.nr}`, CZAS, scene.motion > 0, naEkranie);
  const u = t / CZAS;
  const drganie = Math.sin(Math.PI * u) * (1 - u); // 0 na początku i na końcu

  /* ── nukleony ── */
  const pts = miejsca(A, d);
  const typy = typyRowno(Z, A);
  const opP = wyroznij === "neutrony" || wyroznij === "elektrony" ? 0.3 : 1;
  const opN = wyroznij === "protony" || wyroznij === "elektrony" ? 0.3 : 1;
  const opE = wyroznij === "protony" || wyroznij === "neutrony" ? 0.3 : 1;

  /* ── elektrony ── */
  const rMin = (skala ? 4 : rj) + 9;
  const elektrony = Array.from({ length: e }, (_, i) => {
    const m = miejsceElektronu(i);
    const r = lerp(rMin, Math.max(rMin + 4, Rc - 7), m.ulamek);
    return {
      x: cx + r * Math.cos(m.kat) + drganie * 7 * Math.sin(t * 9 + i * 1.7),
      y: cy + r * Math.sin(m.kat) + drganie * 7 * Math.cos(t * 11 + i * 2.3),
    };
  });

  /* ── komunikaty pod rysunkiem ── */
  type Linia = { s: string; kolor?: string; waga?: number };
  const linie: Linia[] = [];
  if (skala) {
    const zaDuza = Rc > 0 ? Math.round((3 / ((2 * Rc) / ATOM_DO_JADRA)) / 100) * 100 : 0;
    linie.push({ s: "Atom jest ok. 100 000 razy większy od jądra.", kolor: C.text, waga: 600 });
    linie.push({ s: "W tej skali jądra nie byłoby widać." });
    if (zaDuza) linie.push({ s: `Nawet ta kropka jest ok. ${zaDuza} razy za duża.` });
  } else if (!zagadka) {
    stan.opis.forEach((s) => linie.push({ s, kolor: stan.klasa === "trwale" ? C.muted : C.light }));
    if (porownaj) {
      linie.push({ s: `Obok: ${zapisTekstem(porownaj.Z, porownaj.Z + porownaj.N)} – Z = ${porownaj.Z}, N = ${porownaj.N}.` });
      const werdykt =
        porownaj.Z !== Z
          ? `Różne Z (${Z} i ${porownaj.Z}) → dwa różne pierwiastki.`
          : porownaj.N !== N
            ? `To samo Z = ${Z}, różne N (${N} i ${porownaj.N}) → izotopy.`
            : "To samo Z i to samo N → to samo jądro.";
      linie.push({ s: werdykt, kolor: C.accent, waga: 650 });
    } else {
      if (q !== 0 && el.jon === q) linie.push({ s: `Taki jon ${el.nazwa} tworzy najczęściej.`, kolor: C.text });
      else if (zIzotopami && stan.uwaga) linie.push({ s: stan.uwaga, kolor: C.text });
      if (zIzotopami && linie.length < 3) linie.push({ s: `Średnia masa atomowa ${el.dop}: ${fmt(el.masa, el.masa < 10 ? 3 : 2)} u.` });
    }
  }

  /* ── izotopy do kliknięcia ── */
  const izotopy = zIzotopami && !skala && !zagadka ? izotopyDoWyboru(Z) : [];
  const chGap = 6;
  const chW = izotopy.length ? Math.min(74, (W - 24 - chGap * (izotopy.length - 1)) / izotopy.length) : 0;
  const chX0 = (W - (izotopy.length * chW + chGap * (izotopy.length - 1))) / 2;
  const chY = 308;
  const chH = 34;

  /* ── liczniki ── */
  const lGap = 8;
  const lW = (W - 24 - 2 * lGap) / 3;
  const lY = 362;
  const stopka = lok.msg || (blokadaJadra ? "Reakcja chemiczna zmienia tylko elektrony." : "Model umowny – nie zachowuje skali.");

  const kolorDrobiny = q === 0 ? C.text : q > 0 ? C.plus : C.minus;
  const opisAria = zagadka
    ? `Drobina do rozpoznania: ${Z} protonów, ${N} neutronów, ${e} elektronów.`
    : `${el.nazwa}: ${Z} protonów, ${N} neutronów, ${e} elektronów; ładunek ${zeZnakiem(q)}, ${nazwaDrobiny(Z, q)}.`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opisAria}>
      <style>{STYL_GUZIKA}</style>
      <defs>
        <radialGradient id={gradId}>
          <stop offset="0%" stopColor={C.elektron} stopOpacity={0.36} />
          <stop offset="55%" stopColor={C.elektron} stopOpacity={0.17} />
          <stop offset="100%" stopColor={C.elektron} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* chmura elektronowa: rozmyta, gęstsza przy jądrze; kropki = liczba elektronów */}
      <SvgPart id="chmura" anchor={[cx - R * 0.62, cy - R * 0.62]}>
        <circle cx={cx} cy={cy} r={R} fill="transparent" />
        {e > 0 && <circle cx={cx} cy={cy} r={Rc} fill={`url(#${gradId})`} opacity={opE * (1 + 0.3 * drganie)} />}
        <g opacity={opE}>
          {elektrony.map((k, i) => (
            <circle key={i} cx={k.x.toFixed(1)} cy={k.y.toFixed(1)} r={3.6} fill={C.elektron} stroke={C.ink} strokeWidth={0.8} />
          ))}
        </g>
        <text x={cx} y={cy + Math.max(Rc, rj + 6) + 17} textAnchor="middle" fontSize={14} fill={C.muted} fontFamily={FONT}>
          {e === 0 ? "brak elektronów – samo jądro" : "chmura elektronowa"}
        </text>
      </SvgPart>

      {/* jądro */}
      <SvgPart id="jadro" anchor={[cx + Math.max(rj, 14) * 0.9, cy - Math.max(rj, 14) * 0.9]}>
        {skala ? (
          <>
            <circle cx={cx} cy={cy} r={10} fill="transparent" />
            <circle cx={cx} cy={cy} r={1.5} fill={C.proton} />
            <line x1={cx + 4} y1={cy - 4} x2={cx + 22} y2={cy - 22} stroke={C.muted} strokeWidth={1} />
            <text x={cx + 25} y={cy - 24} fontSize={14} fill={C.text} fontFamily={FONT} stroke={C.ink} strokeWidth={3.5} paintOrder="stroke">
              jądro
            </text>
          </>
        ) : (
          <>
            <circle cx={cx} cy={cy} r={rj + 3} fill="transparent" />
            {pts.map((pt, i) => (
              <Kulka key={i} x={cx + pt.x} y={cy + pt.y} r={d * R_KULKI} p={typy[i]!} opacity={typy[i] ? opP : opN} />
            ))}
          </>
        )}
      </SvgPart>

      {/* karta: zapis drobiny, nazwa, rodzaj, bilans ładunku */}
      {zagadka ? (
        <SvgPart id="zapis" anchor={[kx1 - 16, 30]}>
          <rect x={kx0} y={14} width={kx1 - kx0} height={214} rx={14} fill={C.panel} stroke={C.line} />
          <text x={kcx} y={120} textAnchor="middle" fontSize={68} fontWeight={700} fill={C.accent} fontFamily={FONT}>
            ?
          </text>
          <text x={kcx} y={158} textAnchor="middle" fontSize={fs} fill={C.muted} fontFamily={FONT}>
            Co to za drobina?
          </text>
        </SvgPart>
      ) : (
        <>
          <SvgPart id="zapis" anchor={[kx1 - 16, 30]}>
            <rect x={kx0} y={14} width={kx1 - kx0} height={pelnyZapis ? 214 : 192} rx={14} fill={C.panel} stroke={C.line} />
            <ZapisDrobiny cx={kcx} y={66} Z={Z} A={A} q={q} fs={40} pelny={pelnyZapis} />
            <text x={kcx} y={95} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.text} fontFamily={FONT}>
              {el.nazwa}
            </text>
            {pelnyZapis && (
              <text x={kcx} y={218} textAnchor="middle" fontSize={15} fill={C.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                {`A = ${Z} + ${N} = ${A}`}
              </text>
            )}
          </SvgPart>
          <SvgPart id="ladunek" anchor={[kx0 + 16, 150]}>
            <rect x={kx0} y={104} width={kx1 - kx0} height={96} fill="transparent" />
            <text x={kcx} y={119} textAnchor="middle" fontSize={16} fontWeight={700} fill={kolorDrobiny} fontFamily={FONT}>
              {nazwaDrobiny(Z, q)}
            </text>
            <g fontSize={fs} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              <text x={kx0 + 12} y={144} fill={C.proton}>
                protony
              </text>
              <text x={kx1 - 12} y={144} textAnchor="end" fill={C.proton} fontWeight={600}>
                {zeZnakiem(Z)}
              </text>
              <text x={kx0 + 12} y={164} fill={C.elektron}>
                elektrony
              </text>
              <text x={kx1 - 12} y={164} textAnchor="end" fill={C.elektron} fontWeight={600}>
                {zeZnakiem(-e)}
              </text>
              <line x1={kx0 + 12} y1={172} x2={kx1 - 12} y2={172} stroke={C.line} strokeWidth={1.2} />
              <text x={kx0 + 12} y={192} fill={C.text}>
                ładunek
              </text>
              <text x={kx1 - 12} y={192} textAnchor="end" fill={C.accent} fontWeight={700}>
                {zeZnakiem(q)}
              </text>
            </g>
          </SvgPart>
        </>
      )}

      {/* komunikaty: trwałość jądra, izotop, porównanie albo prawdziwa skala */}
      <SvgPart id="komunikat" anchor={[22, 256]}>
        <rect x={12} y={242} width={W - 24} height={58} fill="transparent" />
        {linie.slice(0, 3).map((l, i) => (
          <text key={i} x={W / 2} y={258 + i * 20} textAnchor="middle" fontSize={fs} fontWeight={l.waga ?? 500} fill={l.kolor ?? C.muted} fontFamily={FONT}>
            {l.s}
          </text>
        ))}
      </SvgPart>

      {/* izotopy pierwiastka – kliknięcie zmienia tylko liczbę neutronów */}
      {izotopy.length > 0 && (
        <SvgPart id="izotopy" anchor={[Math.max(22, chX0 - 24), chY + chH / 2]}>
          {izotopy.map((iz, i) => {
            const on = iz.A === A;
            const x = chX0 + i * (chW + chGap);
            const wybierz = () => setLok({ s: { ...lok.s, n: iz.A - Z }, nr: lok.nr + 1, msg: "" });
            return (
              <g
                key={iz.A}
                className="jg-btn"
                role="button"
                tabIndex={0}
                aria-label={`${el.nazwa}-${iz.A}${iz.trwaly ? "" : " (promieniotwórczy)"}`}
                aria-pressed={on}
                onClick={(ev) => {
                  ev.stopPropagation();
                  wybierz();
                }}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    wybierz();
                  }
                }}
              >
                <rect x={x} y={chY} width={chW} height={chH} rx={10} fill={on ? C.accent : C.text} fillOpacity={on ? 0.12 : 0.04} stroke={on ? C.accent : iz.trwaly ? C.line : C.light} strokeWidth={on ? 2 : 1.2} strokeDasharray={iz.trwaly || on ? undefined : "4 3"} />
                <g pointerEvents="none">
                  <text x={x + chW / 2} y={chY + 23} textAnchor="middle" fontSize={16} fontWeight={600} fill={iz.trwaly ? C.text : C.light} fontFamily={FONT}>
                    <tspan fontSize={11.5} dy={-6}>
                      {iz.A}
                    </tspan>
                    <tspan dy={6}>{el.sym}</tspan>
                  </text>
                </g>
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* liczniki cząstek */}
      <SvgPart id="proton" anchor={[12 + 12, lY - 5]}>
        <Licznik x={12} y={lY} w={lW} podpis="protony" kolor={C.proton} wartosc={Z} min={1} max={Z_MAX} blokada={blokadaJadra} nazwaCzastki="proton" onZmiana={(dl) => zmien("p", dl, blokadaJadra)} />
      </SvgPart>
      <SvgPart id="neutron" anchor={[12 + lW + lGap + 12, lY - 5]}>
        <Licznik x={12 + lW + lGap} y={lY} w={lW} podpis="neutrony" kolor={C.neutron} wartosc={N} min={0} max={N_MAX} blokada={blokadaJadra} nazwaCzastki="neutron" onZmiana={(dl) => zmien("n", dl, blokadaJadra)} />
      </SvgPart>
      <SvgPart id="elektron" anchor={[12 + 2 * (lW + lGap) + 12, lY - 5]}>
        <Licznik x={12 + 2 * (lW + lGap)} y={lY} w={lW} podpis="elektrony" kolor={C.elektron} wartosc={e} min={0} max={Z + 3} nazwaCzastki="elektron" onZmiana={(dl) => zmien("e", dl)} />
      </SvgPart>
      <text x={W / 2} y={433} textAnchor="middle" fontSize={14.5} fill={lok.msg ? C.plus : C.dim} fontFamily={FONT}>
        {stopka}
      </text>
    </SvgStage>
  );
}
