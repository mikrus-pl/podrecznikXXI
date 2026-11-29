/**
 * Lokata i podatek (SVG, kl. VII) – lokata roczna i podatek od odsetek, koszt kredytu, podatek PIT z kwotą wolną.
 * Liczby z lekcji; scena niczego nie doradza – tylko liczy to, co podaje oferta.
 *
 * Tryb „lokata” – u góry kapitał i odsetki w prawdziwej skali (odsetki to cienki kawałek na końcu paska).
 *   Lupa powiększa odsetki brutto do całej szerokości: etap 2 – podatek (19% odsetek, fioletowy) odjeżdża do urzędu
 *   skarbowego, zostaje 81% (akcent) – odsetki netto. Kapitał nie traci nic. Etap 4 – kwota do wypłaty.
 *   `miesiace: 6` – „6% w skali roku” za pół roku to 3%. `konto` – miesięczna opłata za konto odejmowana od zysku.
 *   `porownaj` („6;8” – oprocentowanie B; opłata za konto B) – dwie lokaty na wspólnej skali złotych: wyższe
 *   oprocentowanie, a mniej na rękę po podatku i opłatach.
 * Tryb „kredyt” – każda oferta to pasek złożony z wpłat na wspólnej skali złotych: raty (jasne klocki), opłaty
 *   jednorazowe i koszty pożyczki (fioletowe), dopłaty ukryte w racie, np. ochrona (różowe). Niebieska przerywana linia
 *   to cena gotówką (albo pożyczona kwota); to, co wystaje za nią, to całkowity koszt kredytu. `zaplacone` (suwak albo
 *   klik w ratę) – ile rat już wpłacono: widać, po której racie suma przekracza cenę gotówką.
 *   Przykłady (`przyklad`): "smartfon" (2400 zł albo 12 rat po 225 zł), "pozyczka" (4000 zł, prowizja 5%, odsetki
 *   320 zł, 12 równych rat), "laptop" (3000 zł: raty 0% + ochrona 18 zł, prowizja 150 zł + 12 · 260 zł, gotówka −5%),
 *   "abonament" (Plan A: 24 · 35 zł; Plan B: aktywacja 49 zł, 6 miesięcy za 0 zł, 18 · 45 zł).
 * Tryb „pit” – dochód roczny na osi złotych: kwota wolna (30 000 zł, niebieska) bez podatku, nadwyżka do 120 000 zł
 *   z podatkiem 12%, nadwyżka ponad 120 000 zł – 32%. Fioletowy pasek na dole to podatek: jego wysokość to stawka,
 *   więc pole paska odpowiada kwocie podatku. Klik w pasek ustawia dochód. (Uproszczony model z lekcji.)
 * Kolory: pieniądze na rękę / oszczędność – akcent, to, co zabiera urząd albo bank (podatek, prowizja, odsetki
 *   kredytu) – fioletowy, ukryty koszt i nadwyżka ponad cenę gotówką – różowy, cena gotówką / kwota wolna – niebieski.
 *
 * Elementy (id → YAML `parts`):
 *   lokata:  "kapital", "odsetki", "netto", "podatek", "konto", "rachunek"; porównanie: "lokata-a", "lokata-b", "rachunek";
 *   kredyt:  "cena-gotowka", "raty", "oplaty", "koszt", "rachunek";
 *   pit:     "kwota-wolna", "nadwyzka", "prog", "podatek-pit", "rachunek".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("lokata" | "kredyt" | "pit"), etap (postęp; lokata: 0–4, kredyt: bez etapów, pit: 0–2),
 *   lokata: kapital (5000), stopa (% w skali roku, 6), miesiace (12), podatek (19), konto (zł/mies., 0),
 *           porownaj („6;8”), nazwy („A;B”);
 *   kredyt: przyklad ("smartfon" | "pozyczka" | "laptop" | "abonament"), zaplacone (ile rat wpłacono; domyślnie wszystkie),
 *           wiersze (ile ofert pokazać, domyślnie wszystkie);
 *   pit:    dochod (75 000), wolna (30 000), prog (120 000), stawka1 (12), stawka2 (32).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { K, KlamraPozioma, Linia, Napis, PpCss, clamp, kw, mn, num, pct, r2, srodek, zl, type Kaw } from "./punkty-procentowe-wspolne";

const H = 440;

export default function LokataIPodatek() {
  const tryb = String(useSceneValue("tryb", "lokata"));
  if (tryb === "kredyt") return <Kredyt />;
  if (tryb === "pit") return <Pit />;
  return <Lokata />;
}

function Lokata() {
  const por = String(useSceneValue<unknown>("porownaj", "") ?? "").trim();
  return por ? <LokatyDwie por={por} /> : <LokataJedna />;
}

/* ───────────────────────── lokata ───────────────────────── */

interface Wynik {
  r: number;
  brutto: number;
  pod: number;
  netto: number;
  oplata: number;
  zysk: number;
}

function policz(kapital: number, stopa: number, mies: number, podatek: number, konto: number): Wynik {
  const r = (stopa * mies) / 12;
  const brutto = r2((kapital * r) / 100);
  const pod = r2((brutto * podatek) / 100);
  const netto = r2(brutto - pod);
  const oplata = r2(konto * mies);
  return { r, brutto, pod, netto, oplata, zysk: r2(netto - oplata) };
}

const okres = (mies: number) => (mies === 12 ? "po roku" : mies === 6 ? "po pół roku" : mies === 24 ? "po 2 latach" : `po ${mies} mies.`);

function useLokata() {
  const kapital = Math.max(0, num(useSceneValue<unknown>("kapital", 5000), 5000));
  const stopa = clamp(num(useSceneValue<unknown>("stopa", 6), 6), 0, 50);
  const mies = clamp(Math.round(num(useSceneValue<unknown>("miesiace", 12), 12)), 1, 120);
  const podatek = clamp(num(useSceneValue<unknown>("podatek", 19), 19), 0, 100);
  const konto = Math.max(0, num(useSceneValue<unknown>("konto", 0), 0));
  const etap = clamp(Math.round(num(useSceneValue<unknown>("etap", 4), 4)), 0, 4);
  return { kapital, stopa, mies, podatek, konto, etap };
}

function LokataJedna() {
  const scene = useScene();
  const { kapital, stopa, mies, podatek, konto, etap } = useLokata();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;
  const w = policz(kapital, stopa, mies, podatek, konto);

  const m = narrow ? 16 : 30;
  const L = W - 2 * m;
  const total = Math.max(1e-6, kapital + w.brutto);
  const [tK] = useTween([kapital / total], 6, scene.motion > 0);
  const xK = m + L * (tK ?? kapital / total);
  const yK = 58;
  const hK = 44;
  const yL = 150;
  const hL = 50;
  const doNetto = w.brutto > 0 ? w.netto / w.brutto : 1;
  const xN = m + L * doNetto;
  const zjazd = 88;
  const oplW = w.brutto > 0 ? Math.min(L * doNetto, (L * w.oplata) / w.brutto) : 0;
  const fsT = narrow ? 17 : 16;
  const dyL = 29;

  const linie: Kaw[][] = [];
  if (etap === 0) linie.push([{ s: "Kapitał wpłacony na lokatę. Ile dopisze bank?", c: P.muted, b: false }]);
  if (etap >= 1 && mies !== 12)
    linie.push([{ s: `${okres(mies).replace("po ", "za ")}: `, c: P.muted, b: false }, { s: `${pct(stopa)} · ${mies}/12 = ${pct(w.r)}` }, { s: "  (6% to stopa „w skali roku”)".replace("6%", pct(stopa)), c: P.muted, b: false, opc: true }]);
  if (etap >= 1) linie.push([{ s: "odsetki brutto: ", c: P.muted, b: false }, { s: `${pct(w.r)} z ${zl(kapital)} = ` }, { s: zl(w.brutto) }]);
  if (etap >= 2) linie.push([{ s: "podatek: ", c: P.muted, b: false }, { s: `${pct(podatek)} z ${zl(w.brutto)} = ` }, { s: zl(w.pod), c: K.podatek }]);
  if (etap >= 3)
    linie.push([
      { s: "netto: ", c: P.muted, b: false },
      { s: `${zl(w.brutto)} − ${zl(w.pod)} = ` },
      { s: zl(w.netto), c: K.zmiana },
      w.oplata > 0
        ? { s: `;  konto −${zl(w.oplata)} → ${zl(w.zysk)}`, c: K.pulapka }
        : { s: `  (= ${kw(w.brutto)} · ${mn(1 - podatek / 100)})`, c: P.muted, b: false, opc: true },
    ]);
  if (etap >= 4)
    linie.push(
      w.oplata > 0
        ? [{ s: "zysk na rękę: ", c: P.muted, b: false }, { s: zl(w.zysk), c: K.zmiana }]
        : [{ s: `${okres(mies)}: `, c: P.muted, b: false }, { s: `${zl(kapital)} + ${zl(w.netto)} = ` }, { s: zl(kapital + w.netto), c: K.zmiana }],
    );

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Lokata ${zl(kapital)} na ${pct(stopa)}: odsetki ${zl(w.brutto)}, podatek ${zl(w.pod)}, netto ${zl(w.netto)}`}>
      <PpCss />

      {/* kapitał – wraca w całości */}
      <SvgPart id="kapital" anchor={[m + 14, yK + hK / 2]}>
        <Napis t={`kapitał: ${zl(kapital)}`} x={m} y={yK - 12} fs={narrow ? 18 : 18} maxW={xK - m - 10} anchor="start" weight={700} />
        <rect x={m} y={yK} width={Math.max(0, xK - m - 1)} height={hK} rx={5} fill={K.poziom} stroke={P.line} strokeWidth={1.4} />
        <Napis t="wraca w całości – bez podatku" x={(m + xK) / 2 + 12} y={yK + hK / 2 + 6} fs={fsT} maxW={xK - m - 50} c={P.muted} weight={600} />
      </SvgPart>

      {/* odsetki w prawdziwej skali i lupa */}
      <SvgPart id="odsetki" anchor={[W - m - 4, yK - 26]}>
        {etap >= 1 && (
          <g className="pp-fade" pointerEvents="none">
            <Napis t={`+${zl(w.brutto)}`} x={W - m} y={yK - 12} fs={narrow ? 18 : 18} maxW={L / 2} c={P.text} anchor="end" weight={700} />
            {etap >= 2 ? (
              <>
                <rect x={xK + 1} y={yK} width={Math.max(1, (W - m - xK - 1) * doNetto)} height={hK} rx={2} fill={K.zmiana} fillOpacity={0.9} />
                <rect x={xK + 1 + (W - m - xK - 1) * doNetto} y={yK} width={Math.max(0.5, (W - m - xK - 1) * (1 - doNetto))} height={hK} rx={1} fill={K.podatek} />
              </>
            ) : (
              <rect x={xK + 1} y={yK} width={Math.max(1, W - m - xK - 1)} height={hK} rx={2} fill={P.text} fillOpacity={0.62} />
            )}
            <path d={`M${xK},${yK + hK + 2} L${m},${yL - 4} M${W - m},${yK + hK + 2} L${W - m},${yL - 4}`} stroke={P.faint} strokeWidth={1.5} strokeDasharray="4 5" fill="none" />
            <rect x={m} y={yL} width={L} height={hL} rx={6} fill={etap >= 2 ? "none" : "rgba(242,241,248,0.28)"} stroke={P.line} strokeWidth={1.6} strokeDasharray={etap >= 2 ? "6 5" : undefined} />
            {etap === 1 && <Napis t={`odsetki brutto: ${zl(w.brutto)}`} x={W / 2} y={yL + hL / 2 + 7} fs={narrow ? 19 : 20} maxW={L - 20} weight={700} />}
          </g>
        )}
      </SvgPart>

      {/* odsetki netto – na rękę */}
      <SvgPart id="netto" anchor={[m + 14, yL + hL + 16]}>
        {etap >= 2 && (
          <g className="pp-fade" pointerEvents="none">
            <rect x={m} y={yL} width={Math.max(1, xN - m - 1)} height={hL} rx={6} fill={K.zmiana} fillOpacity={0.88} />
            <Napis t={etap >= 3 ? `${pct(100 - podatek)} = ${zl(w.netto)} – na rękę` : `${pct(100 - podatek)} – na rękę`} x={(m + xN) / 2} y={yL + hL / 2 + 7} fs={narrow ? 18 : 20} maxW={xN - m - 14} c={K.ciemny} weight={700} />
          </g>
        )}
      </SvgPart>

      {/* podatek – odjeżdża do urzędu skarbowego */}
      <SvgPart id="podatek" anchor={[W - m - 4, yL + zjazd - 14]}>
        {etap >= 1 && w.pod > 0 && (
          <g className="pp-move" style={{ transform: `translate(0px, ${etap >= 2 ? zjazd : 0}px)` }} opacity={etap >= 2 ? 1 : 0}>
            <rect x={xN + 1} y={yL} width={Math.max(2, W - m - xN - 1)} height={hL} rx={6} fill={K.podatek} />
            <Napis t={`podatek ${pct(podatek)}: ${zl(w.pod)}`} x={xN - 10} y={yL + 20} fs={narrow ? 17 : 18} maxW={xN - m - 10} c={K.podatek} anchor="end" weight={700} />
            <Napis t="→ do urzędu skarbowego" x={xN - 10} y={yL + 42} fs={narrow ? 15 : 16} maxW={xN - m - 10} c={P.muted} anchor="end" weight={500} />
          </g>
        )}
      </SvgPart>

      {/* opłata za konto – zabiera część odsetek netto */}
      {w.oplata > 0 && (
        <SvgPart id="konto" anchor={[xN - oplW / 2, yL - 14]}>
          {etap >= 3 && (
            <g className="pp-fade" pointerEvents="none">
              <rect x={xN - oplW} y={yL + 2} width={Math.max(2, oplW - 2)} height={hL - 4} rx={4} fill={K.pulapka} fillOpacity={0.35} stroke={K.pulapka} strokeWidth={2} strokeDasharray="5 4" />
              <Napis t={`konto: −${zl(w.oplata)}`} x={clamp(xN - oplW / 2, m + 60, W - m - 60)} y={yL - 10} fs={narrow ? 16 : 16} maxW={160} c={K.pulapka} weight={700} />
            </g>
          )}
        </SvgPart>
      )}

      {/* rachunek */}
      <SvgPart id="rachunek" anchor={[W - m - 6, 300]}>
        {linie.map((l, i) => (
          <Linia key={i} parts={l} x={W / 2} y={Math.min(318, 428 - (linie.length - 1) * dyL) + i * dyL} fs={narrow ? 19 : 19} maxW={W - 20} />
        ))}
      </SvgPart>
    </SvgStage>
  );
}

function LokatyDwie({ por }: { por: string }) {
  const { kapital, stopa, mies, podatek, konto, etap } = useLokata();
  const nazwy = String(useSceneValue<unknown>("nazwy", "A;B") ?? "A;B")
    .split(";")
    .map((s) => s.trim());
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;
  const [sB, kB] = por.split(";").map((s) => num(s.trim(), 0));
  const lok = [
    { nazwa: nazwy[0] || "A", stopa, konto, id: "lokata-a" },
    { nazwa: nazwy[1] || "B", stopa: clamp(sB ?? stopa, 0, 50), konto: Math.max(0, kB ?? 0), id: "lokata-b" },
  ].map((l) => ({ ...l, w: policz(kapital, l.stopa, mies, podatek, l.konto) }));
  const maxB = Math.max(1e-6, ...lok.map((l) => l.w.brutto));

  const m = narrow ? 16 : 30;
  const L = W - 2 * m;
  const X = (v: number) => m + (v / maxB) * L;
  const pitch = 108;
  const y0 = 82;
  const hb = 44;

  const linie: Kaw[][] = lok.map((l) => {
    const t: Kaw[] = [{ s: `${l.nazwa}: `, c: P.muted, b: false }];
    if (etap <= 1) t.push({ s: `${pct(l.w.r)} z ${zl(kapital)} = ${zl(l.w.brutto)}` });
    else {
      const zKontem = etap >= 3 && l.w.oplata > 0;
      t.push({ s: `${zl(l.w.brutto)} · ${mn(1 - podatek / 100)} = `, opc: zKontem }, { s: zl(l.w.netto), c: zKontem ? P.text : K.zmiana });
      if (zKontem) t.push({ s: ` − ${mies} · ${zl(l.konto)} = ` }, { s: zl(l.w.zysk), c: K.zmiana });
    }
    return t;
  });
  const [la, lb] = lok as [(typeof lok)[0], (typeof lok)[0]];
  const lepsza = la.w.zysk >= lb.w.zysk ? la : lb;
  const gorsza = lepsza === la ? lb : la;
  if (etap >= 4 && Math.abs(la.w.zysk - lb.w.zysk) > 1e-9)
    linie.push([
      { s: `lokata ${lepsza.nazwa} daje o ` },
      { s: zl(lepsza.w.zysk - gorsza.w.zysk), c: K.zmiana },
      { s: " więcej na rękę" },
    ]);
  if (etap >= 4 && Math.abs(la.w.zysk - lb.w.zysk) > 1e-9 && lepsza.stopa < gorsza.stopa)
    linie.push([{ s: `mimo niższego oprocentowania (${pct(lepsza.stopa)} < ${pct(gorsza.stopa)})`, c: P.muted, b: false }]);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={lok.map((l) => `lokata ${l.nazwa}: zysk ${zl(l.w.zysk)}`).join("; ")}>
      <PpCss />
      <Linia
        parts={[
          { s: `kapitał ${zl(kapital)}, ${okres(mies)}`, c: P.text },
          { s: `  ·  podatek ${pct(podatek)} od odsetek`, c: P.muted, b: false, opc: true },
        ]}
        x={W / 2}
        y={32}
        fs={narrow ? 18 : 19}
        maxW={W - 20}
      />
      {lok.map((l, r) => {
        const y = y0 + r * pitch;
        const xb = X(l.w.brutto);
        const xn = X(l.w.netto);
        const xo = X(Math.max(0, l.w.netto - l.w.oplata));
        const opis = `lokata ${l.nazwa}: ${pct(l.stopa)} w skali roku, konto ${l.konto > 0 ? `${zl(l.konto)}/mies.` : "0 zł"}`;
        const opisKrotki = `${l.nazwa}: ${pct(l.stopa)}, konto ${l.konto > 0 ? `${zl(l.konto)}/mies.` : "0 zł"}`;
        const prawy = etap >= 3 ? `zysk ${zl(l.w.zysk)}` : etap >= 1 ? `brutto ${zl(l.w.brutto)}` : "";
        return (
          <SvgPart key={l.id} id={l.id} anchor={[m + 12, y + 12 + hb / 2]}>
            <Napis t={opis} alt={opisKrotki} minFs={15} x={m} y={y} fs={narrow ? 17 : 17} maxW={L - (prawy ? prawy.length * 9.5 + 14 : 0)} anchor="start" weight={700} />
            {prawy && <Napis t={prawy} x={W - m} y={y} fs={narrow ? 17 : 17} maxW={L / 2} c={etap >= 3 ? K.zmiana : P.text} anchor="end" weight={700} />}
            <rect x={m} y={y + 12} width={L} height={hb} rx={5} fill="none" stroke={P.faint} strokeWidth={1.2} strokeDasharray="4 6" />
            {etap >= 1 && (
              <g className="pp-fade" pointerEvents="none">
                {etap >= 2 ? (
                  <>
                    <rect x={m} y={y + 12} width={Math.max(1, xn - m - 1)} height={hb} rx={5} fill={K.zmiana} fillOpacity={0.88} />
                    <rect x={xn} y={y + 12} width={Math.max(1, xb - xn)} height={hb} rx={4} fill={K.podatek} />
                    {xb - xn > 64 && <Napis t={zl(l.w.pod)} x={(xn + xb) / 2} y={y + 12 + hb / 2 + 6} fs={16} maxW={xb - xn - 8} c={K.ciemny} weight={700} />}
                  </>
                ) : (
                  <rect x={m} y={y + 12} width={Math.max(1, xb - m)} height={hb} rx={5} fill={P.text} fillOpacity={0.3} />
                )}
                {etap >= 3 && l.w.oplata > 0 && (
                  <>
                    <rect x={xo} y={y + 14} width={Math.max(2, xn - xo - 2)} height={hb - 4} rx={4} fill={K.pulapka} fillOpacity={0.4} stroke={K.pulapka} strokeWidth={2} strokeDasharray="5 4" />
                    <Napis t={`konto −${zl(l.w.oplata)}`} x={clamp((xo + xn) / 2, m + 60, W - m - 60)} y={y + 12 + hb + 22} fs={16} maxW={170} c={K.pulapka} weight={700} />
                  </>
                )}
                {etap >= 2 && xo - m > 90 && (
                  <Napis t={`${zl(etap >= 3 ? l.w.zysk : l.w.netto)}`} x={(m + (etap >= 3 ? xo : xn)) / 2} y={y + 12 + hb / 2 + 7} fs={18} maxW={(etap >= 3 ? xo : xn) - m - 10} c={K.ciemny} weight={700} />
                )}
              </g>
            )}
          </SvgPart>
        );
      })}
      <SvgPart id="rachunek" anchor={[W - m - 6, 300]}>
        {linie.map((l, i) => (
          <Linia key={i} parts={l} x={W / 2} y={318 + i * 30} fs={narrow ? 19 : 19} maxW={W - 20} />
        ))}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── kredyt i oferty ───────────────────────── */

interface Wiersz {
  etykieta: string;
  skrot: string;
  /** wiersz kredytu porównywany z ceną gotówką (koszt kredytu, raty wpłacane po kolei) */
  kredyt?: boolean;
  pozyczka?: number;
  koszty?: { nazwa: string; kwota?: number; procent?: number }[];
  gotowka?: number;
  rabat?: number;
  jednorazowo?: number;
  jednNazwa?: string;
  gratis?: number;
  n?: number;
  rata?: number;
  /** rata = suma wiersza o tym numerze podzielona na `n` równych części */
  rataZ?: number;
  dodatek?: number;
  dodatekNazwa?: string;
}
interface Przyklad {
  /** cena gotówką albo pożyczona kwota; `doRef` – „do ceny gotówką”, `odRef` – „niż cena gotówką” */
  ref?: { kwota: number; nazwa: string; doRef: string; odRef: string };
  wiersze: Wiersz[];
}

const PRZYKLADY: Record<string, Przyklad> = {
  smartfon: {
    ref: { kwota: 2400, nazwa: "cena gotówką", doRef: "do ceny gotówką", odRef: "niż cena gotówką" },
    wiersze: [
      { etykieta: "gotówką", skrot: "gotówką", gotowka: 2400 },
      { etykieta: "na raty", skrot: "suma rat", n: 12, rata: 225, kredyt: true },
    ],
  },
  pozyczka: {
    ref: { kwota: 4000, nazwa: "pożyczona kwota", doRef: "do pożyczonej kwoty", odRef: "niż pożyczona kwota" },
    wiersze: [
      { etykieta: "do oddania", skrot: "do oddania", pozyczka: 4000, koszty: [{ nazwa: "prowizja", procent: 5 }, { nazwa: "odsetki", kwota: 320 }] },
      { etykieta: "spłata", skrot: "rata", n: 12, rataZ: 0 },
    ],
  },
  laptop: {
    ref: { kwota: 3000, nazwa: "cena gotówką", doRef: "do ceny gotówką", odRef: "niż cena gotówką" },
    wiersze: [
      { etykieta: "1. „raty 0%”", skrot: "1", n: 12, rata: 250, dodatek: 18, dodatekNazwa: "ochrona" },
      { etykieta: "2. kredyt", skrot: "2", jednorazowo: 150, jednNazwa: "prowizja", n: 12, rata: 260 },
      { etykieta: "3. gotówka", skrot: "3", gotowka: 3000, rabat: 5 },
    ],
  },
  abonament: {
    wiersze: [
      { etykieta: "Plan A", skrot: "Plan A", n: 24, rata: 35 },
      { etykieta: "Plan B", skrot: "Plan B", jednorazowo: 49, jednNazwa: "aktywacja", gratis: 6, n: 18, rata: 45 },
    ],
  },
};

const kosztKwota = (w: Wiersz, k: { kwota?: number; procent?: number }) => (k.procent !== undefined ? r2(((w.pozyczka ?? 0) * k.procent) / 100) : (k.kwota ?? 0));
const gotowkaKwota = (w: Wiersz) => r2((w.gotowka ?? 0) * (1 - (w.rabat ?? 0) / 100));
function sumaStala(w: Wiersz) {
  return (w.pozyczka ?? 0) + (w.koszty ?? []).reduce((a, k) => a + kosztKwota(w, k), 0) + gotowkaKwota(w) + (w.jednorazowo ?? 0);
}

function Kredyt() {
  const scene = useScene();
  const klucz = String(useSceneValue("przyklad", "smartfon"));
  const ex = PRZYKLADY[klucz] ?? PRZYKLADY.smartfon!;
  const ileW = clamp(Math.round(num(useSceneValue<unknown>("wiersze", ex.wiersze.length), ex.wiersze.length)), 1, ex.wiersze.length);
  const zapRaw = Math.round(num(useSceneValue<unknown>("zaplacone", 999), 999));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;

  /* ── wiersze: raty i sumy ── */
  const bazowe = ex.wiersze.map((w) => sumaStala(w) + (w.n ?? 0) * ((w.rata ?? 0) + (w.dodatek ?? 0)));
  const wszystkie = ex.wiersze.map((w, idx) => {
    const n = w.n ?? 0;
    const rata = w.rataZ !== undefined ? (bazowe[w.rataZ] ?? 0) / Math.max(1, n) : (w.rata ?? 0);
    const dodatek = w.dodatek ?? 0;
    const stala = sumaStala(w);
    const total = w.rataZ !== undefined ? (bazowe[w.rataZ] ?? 0) : stala + n * (rata + dodatek);
    const k = clamp(zapRaw, 0, n);
    const zaplacono = stala + k * (rata + dodatek);
    return { w, idx, n, rata, dodatek, stala, total, k, zaplacono, pelne: k >= n };
  });
  const wiersze = wszystkie.slice(0, ileW);
  const ref = ex.ref;
  const maxT = Math.max(...wszystkie.map((r) => r.total), ref?.kwota ?? 0) * 1.03;

  const m = narrow ? 14 : 30;
  const L = W - 2 * m;
  const X = (v: number) => m + (v / maxT) * L;
  const trzy = ex.wiersze.length >= 3;
  const pitch = trzy ? 84 : ref ? 112 : 104;
  const y0 = ref ? 84 : 46;
  const hb = trzy ? 32 : 40;
  const fsLab = narrow ? 16 : 16;
  const wszystkoZaplacone = wiersze.every((r) => r.pelne);
  type R = (typeof wiersze)[0];

  const opis = (r: R, krotko = false) => {
    const w = r.w;
    if (w.pozyczka !== undefined)
      return krotko
        ? `${w.etykieta}: ${kw(w.pozyczka)} + ${(w.koszty ?? []).map((k) => kw(kosztKwota(w, k))).join(" + ")} zł`
        : `${w.etykieta}: ${zl(w.pozyczka)} + ${(w.koszty ?? []).map((k) => `${k.nazwa} ${zl(kosztKwota(w, k))}`).join(" + ")}`;
    if (w.gotowka !== undefined) return w.rabat ? `${w.etykieta}: ${zl(gotowkaKwota(w))} od razu (rabat ${pct(w.rabat)})` : `${w.etykieta}, całość od razu`;
    if (w.rataZ !== undefined) return krotko ? `${w.etykieta}: ${r.n} × ≈ ${zl(r.rata)}` : `${w.etykieta}: ${r.n} równych rat po ≈ ${zl(r.rata)}`;
    const cz: string[] = [];
    if (w.jednorazowo) cz.push(krotko ? zl(w.jednorazowo) : `${w.jednNazwa ?? "opłata"} ${zl(w.jednorazowo)}`);
    if (w.gratis) cz.push(`${w.gratis} × 0 zł`);
    if (r.n) cz.push(r.dodatek ? `${r.n} × (${zl(r.rata)} + ${krotko ? "" : `${w.dodatekNazwa ?? "dopłata"} `}${zl(r.dodatek)})` : `${r.n} × ${zl(r.rata)}`);
    return `${w.etykieta}: ${cz.join(" + ")}`;
  };
  const prawy = (r: R) => (r.pelne ? `= ${zl(r.total)}` : `wpłacono ${zl(r.zaplacono)}`);

  /* ── rachunek ── */
  const linie: Kaw[][] = [];
  const glowny = wiersze.find((r) => r.w.kredyt);
  if (glowny && ref && glowny.n > 0 && !glowny.pelne) {
    if (glowny.k === 0) linie.push([{ s: `${glowny.n} rat po ${zl(glowny.rata + glowny.dodatek)} – nic jeszcze nie wpłacono`, c: P.muted, b: false }]);
    else linie.push([{ s: `po ${glowny.k} ${glowny.k === 1 ? "racie" : "ratach"}: `, c: P.muted, b: false }, { s: `${glowny.k} · ${zl(glowny.rata + glowny.dodatek)} = ${zl(glowny.zaplacono)}` }]);
    linie.push(
      glowny.zaplacono > ref.kwota
        ? [{ s: `to już o ${zl(glowny.zaplacono - ref.kwota)} więcej ${ref.odRef}`, c: K.pulapka }]
        : [{ s: `${ref.doRef} brakuje jeszcze ` , c: P.muted, b: false }, { s: zl(ref.kwota - glowny.zaplacono) }],
    );
  } else {
    for (const r of wiersze) {
      const w = r.w;
      if (w.gotowka !== undefined && !w.rabat) continue; // „gotówką: 2400 zł” – nie ma czego liczyć
      const pre: Kaw = { s: `${/^\d/.test(w.skrot) ? `oferta ${w.skrot}` : w.skrot}: `, c: P.muted, b: false };
      for (const k of w.koszty ?? [])
        if (k.procent !== undefined) linie.push([{ s: `${k.nazwa}: `, c: P.muted, b: false }, { s: `${pct(k.procent)} z ${zl(w.pozyczka ?? 0)} = ` }, { s: zl(kosztKwota(w, k)), c: K.podatek }]);
      if (w.pozyczka !== undefined) {
        const koszty = (w.koszty ?? []).map((k) => kosztKwota(w, k));
        linie.push([{ s: "całkowity koszt kredytu: ", c: P.muted, b: false }, { s: `${koszty.map(kw).join(" + ")} = ` }, { s: zl(koszty.reduce((a, b) => a + b, 0)), c: K.pulapka }]);
      }
      if (w.rataZ !== undefined) {
        linie.push([pre, { s: `${zl(r.total)} : ${r.n} ≈ ` }, { s: zl(r.rata) }]);
        continue;
      }
      const t: string[] = [];
      if (w.pozyczka !== undefined) t.push(kw(w.pozyczka), ...(w.koszty ?? []).map((k) => kw(kosztKwota(w, k))));
      if (w.gotowka !== undefined) t.push(`${kw(w.gotowka)} · ${mn(1 - (w.rabat ?? 0) / 100)}`);
      if (w.jednorazowo) t.push(kw(w.jednorazowo));
      if (w.gratis) t.push(`${w.gratis} · 0`);
      if (r.n) t.push(`${r.n} · ${kw(r.rata + r.dodatek)}`);
      const roz = ref && w.pozyczka === undefined && !w.kredyt ? r.total - ref.kwota : 0;
      linie.push([
        pre,
        { s: `${t.join(" + ")} = ` },
        { s: zl(r.total) },
        ...(Math.abs(roz) > 1e-9 ? [{ s: `  (${roz > 0 ? "+" : "−"}${zl(Math.abs(roz))})`, c: roz > 0 ? K.pulapka : K.zmiana }] : []),
      ]);
    }
    if (ref && glowny && glowny.total > ref.kwota) {
      const koszt = glowny.total - ref.kwota;
      linie.push([{ s: "koszt kredytu: ", c: P.muted, b: false }, { s: `${zl(glowny.total)} − ${zl(ref.kwota)} = ` }, { s: zl(koszt), c: K.pulapka }]);
      linie.push([{ s: `${kw(koszt)} : ${kw(ref.kwota)} = ` }, { s: pct((koszt / ref.kwota) * 100, 2), c: K.pulapka }, { s: " ceny gotówkowej", c: P.muted, b: false }]);
    }
    if (!ref && wiersze.length === 2) {
      const [a, b] = wiersze as [R, R];
      const drozszy = a.total > b.total ? a : b;
      const tanszy = drozszy === a ? b : a;
      if (Math.abs(a.total - b.total) > 1e-9) linie.push([{ s: `${drozszy.w.skrot} jest droższy o ` }, { s: zl(drozszy.total - tanszy.total), c: K.pulapka }]);
    }
  }
  const dolWierszy = y0 + (ex.wiersze.length - 1) * pitch + 10 + hb + (trzy ? 20 : 34);
  const yRachunek = Math.min(H - 16 - (linie.length - 1) * 30, Math.max(dolWierszy + 40, 250));

  const setZap = (i: number) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (i !== zapRaw) scene.setValue("zaplacone", i);
  };
  const minTotal = Math.min(...wiersze.map((r) => r.total));
  /** Bloki stałe wiersza na skali złotych: pożyczka i gotówka (jasne), koszty pożyczki i opłaty jednorazowe (fioletowe). */
  const kawalki = (r: R) => {
    const w = r.w;
    const out: { x1: number; x2: number; t?: string; jasny?: boolean }[] = [];
    let s = 0;
    if (w.pozyczka !== undefined) {
      out.push({ x1: X(0), x2: X(w.pozyczka), jasny: true, t: zl(w.pozyczka) });
      s = w.pozyczka;
      for (const k of w.koszty ?? []) {
        const v = kosztKwota(w, k);
        out.push({ x1: X(s), x2: X(s + v), t: k.nazwa });
        s += v;
      }
    }
    if (w.gotowka !== undefined) {
      out.push({ x1: X(s), x2: X(s + gotowkaKwota(w)), jasny: true, t: zl(gotowkaKwota(w)) });
      s += gotowkaKwota(w);
    }
    if (w.jednorazowo) out.push({ x1: X(s), x2: X(s + w.jednorazowo) });
    return out;
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={wiersze.map((r) => `${opis(r)} ${prawy(r)}`).join("; ")}>
      <PpCss />

      {/* cena gotówką / pożyczona kwota: linia tylko przez paski, żeby nie przecinać podpisów */}
      {ref && (
        <SvgPart id="cena-gotowka" anchor={[clamp(X(ref.kwota), m + 20, W - m - 20) + 18, 30]}>
          <g pointerEvents="none">
            <line x1={X(ref.kwota)} x2={X(ref.kwota)} y1={42} y2={y0 - 18} stroke={K.baza} strokeWidth={2} strokeDasharray="6 5" />
            {wiersze.map((r) => (
              <line key={r.idx} x1={X(ref.kwota)} x2={X(ref.kwota)} y1={y0 + r.idx * pitch + 4} y2={y0 + r.idx * pitch + 10 + hb + 6} stroke={K.baza} strokeWidth={2} strokeDasharray="6 5" />
            ))}
            <Napis t={`${ref.nazwa}: ${zl(ref.kwota)}`} x={srodek(X(ref.kwota), `${ref.nazwa}: ${zl(ref.kwota)}`, 18, m, W - m)} y={34} fs={narrow ? 18 : 18} maxW={W - 2 * m} c={K.baza} weight={700} />
          </g>
        </SvgPart>
      )}

      {/* raty – jasne klocki; klik ustawia, ile rat wpłacono */}
      <SvgPart id="raty" anchor={[m + 12, y0 + 10 + hb / 2]}>
        {wiersze.map((r) => {
          const y = y0 + r.idx * pitch;
          const x0 = X(r.stala);
          const cw = X(r.rata + r.dodatek) - m;
          const praw = prawy(r);
          const prW = praw.length * fsLab * 0.6 + 10;
          return (
            <g key={r.idx}>
              <Napis t={opis(r)} alt={opis(r, true)} minFs={15} x={m} y={y} fs={fsLab} maxW={L - prW} anchor="start" weight={700} />
              <Napis t={praw} x={W - m} y={y} fs={fsLab} maxW={prW} c={r.pelne ? P.text : P.muted} anchor="end" weight={700} />
              {Array.from({ length: r.n }, (_, i) => {
                const on = i < r.k;
                return (
                  <g key={i} style={{ cursor: "pointer" }} onClick={setZap(i + 1)}>
                    <rect x={x0 + i * cw} y={y + 8} width={Math.max(1, cw)} height={hb + 6} fill="transparent" />
                    <rect
                      x={x0 + i * cw + 0.8}
                      y={y + 10}
                      width={Math.max(1, cw - 1.6)}
                      height={hb}
                      rx={2}
                      fill={on ? P.text : "none"}
                      fillOpacity={on ? 0.42 : 0}
                      stroke={on ? K.ciemny : P.faint}
                      strokeWidth={on ? 1 : 1.2}
                      strokeDasharray={on ? undefined : "3 3"}
                    />
                  </g>
                );
              })}
            </g>
          );
        })}
      </SvgPart>

      {/* gotówka i pożyczona kwota – jasne bloki (zwykła wpłata, nie opłata) */}
      <g pointerEvents="none">
        {wiersze.flatMap((r) =>
          kawalki(r)
            .filter((k) => k.jasny)
            .map((k, i) => (
              <g key={`${r.idx}-${i}`}>
                <rect x={k.x1 + 0.8} y={y0 + r.idx * pitch + 10} width={Math.max(1.5, k.x2 - k.x1 - 1.6)} height={hb} rx={2} fill={P.text} fillOpacity={0.42} />
                {k.t && k.x2 - k.x1 > k.t.length * 8.6 + 8 && (
                  <text x={(k.x1 + k.x2) / 2} y={y0 + r.idx * pitch + 10 + hb / 2 + 6} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.text} fontFamily={FONT}>
                    {k.t}
                  </text>
                )}
              </g>
            )),
        )}
      </g>

      {/* opłaty: prowizja, aktywacja, koszty pożyczki, dopłaty w racie */}
      <SvgPart id="oplaty" anchor={[m + 12, y0 - 2]}>
        {wiersze.map((r) => {
          const y = y0 + r.idx * pitch + 10;
          const cw = X(r.rata + r.dodatek) - m;
          const dw = X(r.dodatek) - m;
          return (
            <g key={r.idx} pointerEvents="none">
              {kawalki(r)
                .filter((k) => !k.jasny)
                .map((k, i) => (
                  <g key={i}>
                    <rect x={k.x1 + 0.8} y={y} width={Math.max(1.5, k.x2 - k.x1 - 1.6)} height={hb} rx={2} fill={K.podatek} fillOpacity={0.92} />
                    {k.t && k.x2 - k.x1 > k.t.length * 8.6 + 8 && (
                      <text x={(k.x1 + k.x2) / 2} y={y + hb / 2 + 6} textAnchor="middle" fontSize={15} fontWeight={700} fill={K.ciemny} fontFamily={FONT}>
                        {k.t}
                      </text>
                    )}
                  </g>
                ))}
              {r.dodatek > 0 &&
                Array.from({ length: r.k }, (_, i) => (
                  <rect key={`d${i}`} x={X(r.stala) + (i + 1) * cw - dw - 0.8} y={y} width={Math.max(1.5, dw)} height={hb} rx={1.5} fill={K.pulapka} fillOpacity={0.9} />
                ))}
            </g>
          );
        })}
      </SvgPart>

      {/* koszt: to, co wystaje za cenę gotówką (albo różnica planów) */}
      <SvgPart id="koszt" anchor={[W - m - 10, y0 + 10 + hb + 30]}>
        {wszystkoZaplacone &&
          wiersze.map((r) => {
            const y = y0 + r.idx * pitch + 10 + hb + 8;
            const od = ref ? ref.kwota : minTotal;
            if (r.w.rataZ !== undefined || Math.abs(r.total - od) < 1e-9) return null;
            const wiecej = r.total > od;
            const t = ref
              ? `${wiecej ? "+" : "−"}${zl(Math.abs(r.total - od))}${wiecej ? ` (${pct(((r.total - od) / od) * 100, 1)})` : " taniej"}`
              : `+${zl(r.total - od)}`;
            const c = wiecej ? K.pulapka : K.zmiana;
            return (
              <g key={r.idx} className="pp-fade">
                <KlamraPozioma x1={X(od)} x2={X(r.total)} y={y} dir={1} color={c} />
                {!trzy && <Napis t={t} x={srodek((X(od) + X(r.total)) / 2, t, 16, m, W - m)} y={y + 22} fs={narrow ? 16 : 16} maxW={200} c={c} weight={700} />}
              </g>
            );
          })}
      </SvgPart>

      {/* rachunek */}
      <SvgPart id="rachunek" anchor={[W - m - 6, yRachunek - 24]}>
        {linie.map((l, i) => (
          <Linia key={i} parts={l} x={W / 2} y={yRachunek + i * 30} fs={narrow ? 18 : 19} maxW={W - 20} />
        ))}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── podatek PIT z kwotą wolną ───────────────────────── */

function Pit() {
  const scene = useScene();
  const dochod = clamp(num(useSceneValue<unknown>("dochod", 75000), 75000), 0, 10_000_000);
  const wolna = Math.max(0, num(useSceneValue<unknown>("wolna", 30000), 30000));
  const prog = Math.max(wolna, num(useSceneValue<unknown>("prog", 120000), 120000));
  const s1 = clamp(num(useSceneValue<unknown>("stawka1", 12), 12), 0, 100);
  const s2 = clamp(num(useSceneValue<unknown>("stawka2", 32), 32), 0, 100);
  const etap = clamp(Math.round(num(useSceneValue<unknown>("etap", 2), 2)), 0, 2);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;

  const skala = Math.max(150000, Math.ceil(dochod / 30000) * 30000);
  const [td] = useTween([dochod], 7, scene.motion > 0);
  const d = td ?? dochod;
  const m = narrow ? 18 : 34;
  const L = W - 2 * m;
  const X = (v: number) => m + (Math.min(v, skala) / skala) * L;
  const yB = 96;
  const hB = 100;
  const yOs = yB + hB + 10;

  const nad = Math.max(0, dochod - wolna);
  const cz1 = Math.max(0, Math.min(dochod, prog) - wolna);
  const cz2 = Math.max(0, dochod - prog);
  const t1 = r2((cz1 * s1) / 100);
  const t2 = r2((cz2 * s2) / 100);
  const pod = r2(t1 + t2);

  const ticks: number[] = [];
  for (let t = 0; t <= skala + 1; t += 30000) ticks.push(t);
  const tLab = (t: number) => (t === 0 ? "0" : narrow ? `${kw(t / 1000)}${t + 1 > skala ? " tys." : ""}` : kw(t));

  const linie: Kaw[][] = [];
  if (etap === 0) linie.push([{ s: "Od której części dochodu płaci się podatek?", c: P.muted, b: false }]);
  if (etap >= 1)
    linie.push(
      dochod <= wolna
        ? [{ s: `${zl(dochod)} mieści się w kwocie wolnej – podatek 0 zł`, c: K.baza }]
        : [{ s: "nadwyżka: ", c: P.muted, b: false }, { s: `${zl(dochod)} − ${zl(wolna)} = ` }, { s: zl(nad) }, { s: "  (tylko ona jest opodatkowana)", c: P.muted, b: false, opc: true }],
    );
  if (etap >= 2 && dochod > wolna) {
    if (dochod <= prog) linie.push([{ s: "podatek: ", c: P.muted, b: false }, { s: `${pct(s1)} z ${zl(nad)} = ` }, { s: zl(pod), c: K.podatek }]);
    else {
      linie.push([{ s: `${pct(s1)} z ${zl(cz1)} = ` }, { s: zl(t1), c: K.podatek }, { s: "  (do progu)", c: P.muted, b: false, opc: true }]);
      linie.push([{ s: `${pct(s2)} z ` }, { s: `(${kw(dochod)} − ${kw(prog)}) = ${pct(s2)} z `, opc: true }, { s: `${zl(cz2)} = ` }, { s: zl(t2), c: K.podatek }]);
      linie.push([{ s: "podatek razem: ", c: P.muted, b: false, opc: true }, { s: `${zl(t1)} + ${zl(t2)} = ` }, { s: zl(pod), c: K.podatek }]);
    }
  }

  const ustaw = (e: { clientX: number; currentTarget: Element; stopPropagation: () => void }) => {
    e.stopPropagation();
    const svg = (e.currentTarget as SVGElement).ownerSVGElement;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return;
    const x = new DOMPoint(e.clientX, 0).matrixTransform(ctm.inverse()).x;
    const v = clamp(Math.round((((x - m) / L) * skala) / 5000) * 5000, 0, skala);
    if (v !== dochod) scene.setValue("dochod", v);
  };

  const seg = (a: number, b: number) => ({ x1: X(a), x2: X(b), w: Math.max(0, X(b) - X(a)) });
  const s0 = seg(0, Math.min(d, wolna));
  const sA = seg(wolna, Math.min(d, prog));
  const sB = seg(prog, d);
  const etykieta = (t: string, alt: string, s: { x1: number; w: number }, c: string) =>
    s.w > 30 ? <Napis t={t} alt={alt} minFs={14} x={s.x1 + s.w / 2} y={yB - 12} fs={narrow ? 16 : 16} maxW={s.w - 4} c={c} weight={700} /> : null;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Dochód ${zl(dochod)}, podatek ${zl(pod)}`}>
      <PpCss />
      <Linia parts={[{ s: "dochód w roku: ", c: P.muted, b: false }, { s: zl(dochod) }]} x={W / 2} y={34} fs={narrow ? 21 : 22} maxW={W - 20} />

      {/* oś złotych (klik ustawia dochód) */}
      <g>
        <rect x={m} y={yB - 6} width={L} height={hB + 46} fill="transparent" style={{ cursor: "pointer" }} onClick={ustaw} />
        <line x1={m} x2={W - m + 6} y1={yOs} y2={yOs} stroke={P.line} strokeWidth={1.6} pointerEvents="none" />
        {ticks.map((t) => (
          <g key={t} pointerEvents="none">
            <line x1={X(t)} x2={X(t)} y1={yOs} y2={yOs + 6} stroke={P.line} strokeWidth={1.4} />
 <text x={X(t)} y={yOs + 24} textAnchor={X(t) > W - m - 20 ? "end" : "middle"} fontSize={narrow ? 14 : 14} fill={t === wolna || t === prog ? P.text : P.dim} fontWeight={t === wolna || t === prog ? 700 : 400} fontFamily={FONT}>
              {tLab(t)}
            </text>
          </g>
        ))}
        <rect x={m} y={yB} width={Math.max(1, X(d) - m)} height={hB} rx={4} fill={K.poziom} stroke={P.line} strokeWidth={1.4} pointerEvents="none" />
      </g>

      {/* kwota wolna */}
      <SvgPart id="kwota-wolna" anchor={[m + 14, yB + 16]}>
        {etap >= 1 && s0.w > 0 && (
          <g className="pp-fade" pointerEvents="none">
            <rect x={m} y={yB} width={s0.w} height={hB} rx={4} fill={K.baza} fillOpacity={0.24} stroke={K.baza} strokeWidth={1.6} />
            {etykieta("kwota wolna – 0%", "0%", s0, K.baza)}
          </g>
        )}
      </SvgPart>

      {/* nadwyżka do progu – 12% */}
      <SvgPart id="nadwyzka" anchor={[sA.x1 + Math.max(14, sA.w / 2), yB + 16]}>
        {etap >= 1 && sA.w > 0 && (
          <g className="pp-fade" pointerEvents="none">
            <line x1={X(wolna)} x2={X(wolna)} y1={yB - 2} y2={yOs} stroke={K.baza} strokeWidth={2} strokeDasharray="5 4" />
            {etykieta(`nadwyżka: ${pct(s1)}`, pct(s1), sA, P.text)}
          </g>
        )}
      </SvgPart>

      {/* ponad próg – 32% */}
      <SvgPart id="prog" anchor={[X(prog) + 14, yB + 16]}>
        <g pointerEvents="none">
          <line x1={X(prog)} x2={X(prog)} y1={yB - 2} y2={yOs} stroke={P.muted} strokeWidth={1.6} strokeDasharray="3 5" />
          {etap >= 1 && sB.w > 0 && etykieta(pct(s2), pct(s2), sB, P.text)}
        </g>
      </SvgPart>

      {/* podatek: pasek o wysokości stawki – pole paska ~ kwota podatku */}
      <SvgPart id="podatek-pit" anchor={[Math.min(W - m - 14, sA.x1 + 16), yB + hB - 26]}>
        {etap >= 2 && (
          <g className="pp-fade" pointerEvents="none">
            {sA.w > 0 && <rect x={sA.x1} y={yB + hB - (hB * s1) / 100} width={sA.w} height={(hB * s1) / 100} fill={K.podatek} />}
            {sB.w > 0 && <rect x={sB.x1} y={yB + hB - (hB * s2) / 100} width={sB.w} height={(hB * s2) / 100} fill={K.podatek} />}
            {dochod > wolna && (
              <Napis t={`podatek: ${zl(pod)}`} x={Math.min(W - m, Math.max(m, X(d)))} y={yB + hB + 62} fs={narrow ? 17 : 17} maxW={L} c={K.podatek} anchor={X(d) > W / 2 ? "end" : "start"} weight={700} />
            )}
          </g>
        )}
      </SvgPart>

      <SvgPart id="rachunek" anchor={[W - m - 6, 276]}>
        {linie.map((l, i) => (
          <Linia key={i} parts={l} x={W / 2} y={300 + i * 32} fs={narrow ? 18 : 19} maxW={W - 20} />
        ))}
      </SvgPart>
    </SvgStage>
  );
}

