/**
 * Trójkąty szczególne: połowa kwadratu (45°–45°–90°) i połowa trójkąta równobocznego (30°–60°–90°) (SVG).
 *
 * Tryby (`tryb`):
 * - "kwadrat": kwadrat o boku a przecinany przekątną. Zostaje trójkąt prostokątny równoramienny o bokach a, a, a√2.
 *   `dane` = "bok" (znasz bok a, szukasz przekątnej) albo "przekatna" (znasz przekątną d, szukasz boku: d : √2).
 * - "rownoboczny": trójkąt równoboczny przecinany wysokością. `zapis` = "polowa" – bok trójkąta to a, połówka ma boki
 *   a, a : 2, (a√3) : 2; `zapis` = "podwojny" – bok trójkąta to 2a, połówka ma boki a, a√3, 2a (a = najkrótszy bok).
 * Suwak `tnij` (0–100) rysuje linię cięcia i rozsuwa połówki. Wszystkie liczby i przybliżenia są liczone z a.
 *
 * Elementy (id → YAML `parts`): "figura" (druga, odsunięta połówka), "polowa" (trójkąt szczególny), "ciecie" (przekątna
 * albo wysokość), "katy", "boki", "rachunek".
 * Stan (`controls`/`state`/`params`):
 *   tryb, a (bok albo najkrótszy bok), d (przekątna, gdy dane = "przekatna"), dane, zapis, tnij (0–100),
 *   pokaz – 0 = cała figura, 1 = cięcie, kąty i pytajnik, 2 = długości i rachunek, 3 = jeszcze pole (domyślnie 3),
 *   max (params: największa wartość a, do skali – domyślnie 12; przy zapisie „podwojny” bok figury to 2 · max), jedn (params: jednostka, domyślnie "cm").
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { easeInOut, useTween } from "./wspolne-2d";
import { useSmooth } from "./katy-wspolne";
import { KP, KatProsty, LukKata, PodpisBoku, Wiersze, clamp, num, sciezka, srodek, type Pt } from "./pitagoras-ukladanka-wspolne";

const H = 440;
const R2 = Math.SQRT2;
const R3 = Math.sqrt(3);
const ROZSUN = 30;

export default function TrojkatySzczegolne() {
  const scene = useScene();
  const motion = scene.motion !== 0;
  const tryb = String(useSceneValue("tryb", "kwadrat"));
  const dane = String(useSceneValue("dane", "bok"));
  const zapis = String(useSceneValue("zapis", "polowa"));
  const jedn = String(useSceneValue("jedn", "cm"));
  const aT = clamp(num(useSceneValue("a", 5), 5), 0.5, 40);
  const dT = clamp(num(useSceneValue("d", 6), 6), 0.5, 60);
  const max = clamp(num(useSceneValue("max", 12), 12), 1, 80);
  const pokaz = num(useSceneValue("pokaz", 3), 3);
  const t = easeInOut(useSmooth(clamp(num(useSceneValue("tnij", 100), 100), 0, 100) / 100, 4, motion));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 860);
  const narrow = W < 560;
  const fs = narrow ? 16 : 15;

  const kwadrat = tryb !== "rownoboczny";
  const zPrzekatnej = kwadrat && dane === "przekatna";
  const podwojny = !kwadrat && zapis === "podwojny";
  // bok całej figury (kwadratu albo trójkąta równobocznego)
  const bokT = kwadrat ? (zPrzekatnej ? dT / R2 : aT) : podwojny ? 2 * aT : aT;
  const [bok = bokT] = useTween([bokT], 8, motion);

  const linia = Math.max(pokaz >= 1 ? 1 : 0, clamp(t / 0.4, 0, 1));
  const rozsun = clamp((t - 0.4) / 0.6, 0, 1);
  const gap = rozsun * ROZSUN;

  const dol = 118;
  const box = { x0: narrow ? 74 : 96, y0: 22, x1: W - (narrow ? 74 : 96) - ROZSUN, y1: H - dol + 6 };
  const bokMax = podwojny ? 2 * max : max;
  // trójkąt równoboczny jest niższy niż szeroki (wysokość ≈ 0,87 boku)
  const u = Math.min((box.x1 - box.x0) / bokMax, (box.y1 - box.y0) / (bokMax * (kwadrat ? 1 : R3 / 2)));
  const s = bok * u;
  const cx = (box.x0 + box.x1) / 2;
  const cy = (box.y0 + box.y1) / 2;
  const j = (v: number, cyfr = 2) => liczba(v, cyfr);
  const zJedn = (tekst: string) => `${tekst} ${jedn}`;

  let polowa: Pt[]; // [kąt prosty, koniec, koniec]
  let druga: Pt[];
  let przesun: Pt;
  let ciecie: [Pt, Pt];
  let wiersze: string[] = [];
  let aria: string;
  const podpisy: { a: Pt; b: Pt; tekst: string; kolor: string; strona: number; odsun?: number }[] = [];
  const luki: { v: Pt; p: Pt; q: Pt; tekst: string }[] = [];

  if (kwadrat) {
    const x0 = cx - s / 2;
    const y1 = cy + s / 2;
    const O = { x: x0, y: y1 };
    const Pr = { x: x0 + s, y: y1 };
    const G = { x: x0, y: y1 - s };
    polowa = [O, Pr, G];
    druga = [{ x: x0 + s, y: y1 - s }, G, Pr];
    przesun = { x: gap / R2, y: -gap / R2 };
    ciecie = [G, Pr];
    const a = bokT;
    const d = a * R2;
    const aSym = zPrzekatnej ? `${j(dT / 2)}√2` : j(aT);
    const dSym = zPrzekatnej ? j(dT) : `${j(aT)}√2`;
    aria = `Kwadrat o boku ${aSym} ${jedn} przecięty przekątną`;
    const bokTekst = zPrzekatnej ? (pokaz >= 2 ? `${aSym} ≈ ${j(a)}` : "a = ?") : `a = ${j(aT)}`;
    podpisy.push({ a: O, b: Pr, tekst: bokTekst, kolor: KP.a, strona: 1 }, { a: G, b: O, tekst: bokTekst, kolor: KP.a, strona: 1 });
    if (pokaz >= 1) podpisy.push({ a: G, b: Pr, tekst: zPrzekatnej ? `d = ${j(dT)}` : pokaz >= 2 ? `${dSym} ≈ ${j(d)}` : "d = ?", kolor: KP.c, strona: -1, odsun: 6 });
    luki.push({ v: Pr, p: O, q: G, tekst: "45°" }, { v: G, p: O, q: Pr, tekst: "45°" });
    if (pokaz >= 2) {
      wiersze = zPrzekatnej
        ? [`a√2 = ${j(dT)},  więc a = ${j(dT)} : √2`, zJedn(`a = ${aSym} ≈ ${j(a)}`)]
        : [`d² = ${j(aT)}² + ${j(aT)}² = ${j(2 * aT * aT)}`, zJedn(`d = √${j(2 * aT * aT)} = ${dSym} ≈ ${j(d)}`)];
      if (pokaz >= 3) wiersze.push(zPrzekatnej ? `P = d² : 2 = ${j(dT * dT)} : 2 = ${j((dT * dT) / 2)} ${jedn}²` : `P = a² = ${j(aT * aT)} ${jedn}²,  tyle samo co d² : 2`);
    }
  } else {
    const h = (s * R3) / 2;
    const x0 = cx - s / 2;
    const y1 = cy + h / 2;
    const L = { x: x0, y: y1 };
    const M = { x: x0 + s / 2, y: y1 };
    const Sz = { x: x0 + s / 2, y: y1 - h };
    polowa = [M, L, Sz];
    druga = [M, { x: x0 + s, y: y1 }, Sz];
    przesun = { x: gap, y: 0 };
    ciecie = [Sz, M];
    const krotki = podwojny ? aT : aT / 2;
    const hSym = `${j(krotki)}√3`;
    const hNum = krotki * R3;
    aria = `Trójkąt równoboczny o boku ${j(bokT)} ${jedn} przecięty wysokością`;
    podpisy.push({ a: L, b: Sz, tekst: podwojny ? `2a = ${j(2 * aT)}` : `a = ${j(aT)}`, kolor: KP.c, strona: -1, odsun: 6 });
    if (pokaz >= 1) {
      podpisy.push(
        { a: L, b: M, tekst: podwojny ? `a = ${j(aT)}` : `a : 2 = ${j(krotki)}`, kolor: KP.a, strona: 1 },
        { a: M, b: Sz, tekst: pokaz >= 2 ? `${hSym} ≈ ${j(hNum)}` : "h = ?", kolor: KP.b, strona: 1, odsun: 2 },
      );
    }
    luki.push({ v: L, p: M, q: Sz, tekst: "60°" }, { v: Sz, p: M, q: L, tekst: "30°" });
    if (pokaz >= 2) {
      const c = podwojny ? 2 * aT : aT;
      wiersze = [`h² = ${j(c)}² − ${j(krotki)}² = ${j(c * c)} − ${j(krotki * krotki)} = ${j(c * c - krotki * krotki)}`, zJedn(`h = √${j(c * c - krotki * krotki)} = ${hSym} ≈ ${j(hNum)}`)];
      if (pokaz >= 3)
        wiersze.push(
          podwojny
            ? `boki: a = ${j(aT)},  a√3 = ${hSym},  2a = ${j(2 * aT)}`
            : `P = ½ · ${j(aT)} · ${hSym} = ${j((aT * krotki) / 2)}√3 ≈ ${j(((aT * krotki) / 2) * R3)} ${jedn}²`,
        );
    }
  }

  const [v, e1, e2] = polowa as [Pt, Pt, Pt];
  const sr = srodek(polowa);
  const koniecCiecia = { x: ciecie[0].x + (ciecie[1].x - ciecie[0].x) * linia, y: ciecie[0].y + (ciecie[1].y - ciecie[0].y) * linia };
  const maleLuki = s < 76;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria}>
      <g fontFamily={FONT}>
        <SvgPart id="figura" anchor={[srodek(druga).x + przesun.x, srodek(druga).y + przesun.y]}>
          <g transform={`translate(${przesun.x.toFixed(2)} ${przesun.y.toFixed(2)})`} opacity={1 - 0.55 * rozsun}>
            <path d={sciezka(druga)} fill="rgba(242,241,248,0.08)" stroke={P.line} strokeWidth={2.5} strokeLinejoin="round" />
          </g>
        </SvgPart>
        <SvgPart id="polowa" anchor={[sr.x, sr.y]}>
          <path d={sciezka(polowa)} fill={pokaz >= 1 ? P.accent : "rgba(242,241,248,0.5)"} fillOpacity={pokaz >= 1 ? 0.14 : 0.16} stroke={P.line} strokeWidth={2.5} strokeLinejoin="round" style={{ transition: "fill .4s" }} />
        </SvgPart>
        <SvgPart id="ciecie" anchor={[(ciecie[0].x + ciecie[1].x) / 2 + 20, (ciecie[0].y + ciecie[1].y) / 2 - 20]}>
          {linia > 0.01 && <line x1={ciecie[0].x} y1={ciecie[0].y} x2={koniecCiecia.x} y2={koniecCiecia.y} stroke={kwadrat ? KP.c : KP.b} strokeWidth={3.5} strokeLinecap="round" strokeDasharray={rozsun > 0.05 ? undefined : "8 7"} />}
        </SvgPart>
        {pokaz >= 1 && (
          <SvgPart id="katy">
            <KatProsty v={v} p={e1} q={e2} r={Math.min(13, s * 0.12)} />
            {luki.map((l, i) => (
              <LukKata key={i} v={l.v} p={l.p} q={l.q} r={maleLuki ? 16 : l.tekst === "30°" ? 40 : 26} kolor={P.text} tekst={maleLuki ? undefined : l.tekst} fs={fs - 1} odsun={l.tekst === "30°" ? 13 : 17} />
            ))}
          </SvgPart>
        )}
        <SvgPart id="boki">
          {podpisy.map((p, i) => (
            <PodpisBoku key={i} a={p.a} b={p.b} tekst={p.tekst} kolor={p.kolor} strona={p.strona} fs={fs} odsun={p.odsun} />
          ))}
        </SvgPart>
        {wiersze.length > 0 && (
          <SvgPart id="rachunek" anchor={[narrow ? 24 : W / 2 - 230, H - dol + 34]}>
            <Wiersze wiersze={wiersze} x={W / 2} y={H - 16 - (wiersze.length - 1) * 26} fs={narrow ? 15.5 : 17} krok={26} kolory={wiersze.map((_, i) => (i === 1 ? P.accent : P.text))} />
          </SvgPart>
        )}
      </g>
    </SvgStage>
  );
}
