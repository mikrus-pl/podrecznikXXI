// zespół: c8
/**
 * Alkany, alkeny i alkiny – trzy szeregi homologiczne obok siebie (SVG, bez three.js) – chemia kl. VIII,
 * lekcja „Alkeny i alkiny: wiązanie podwójne i potrójne”.
 *
 * Prosty łańcuch n = 2–4 atomów węgla w trzech rodzinach (`rodzina`): alkan (same wiązania pojedyncze), alken
 * (wiązanie podwójne C=C między 1. i 2. atomem węgla) i alkin (wiązanie potrójne C≡C w tym samym miejscu).
 * Zapis (`zapis`): "strukturalny" – płasko, jak w lekcji (od C cztery kreski, od H jedna, kąty 90°),
 * "polstrukturalny" – grupy CH₃, CH₂, CH, C połączone kreskami szkieletu.
 * `porownaj` dorysowuje przerywane kółka tam, gdzie alkan o tej samej liczbie atomów węgla ma jeszcze atomy
 * wodoru: każda dodatkowa kreska między atomami C zabiera po jednym miejscu przy każdym z nich – razem 2 atomy H.
 * Panel: nazwa (końcówka -an / -en / -yn wyróżniona), wzór sumaryczny, półstrukturalny, wzór ogólny z rachunkiem
 * dla wybranego n i porównanie z alkanem. Liczby atomów i wzory są liczone z modelu łańcucha.
 * Umowność (do `caption`): rysunek jest płaski; prawdziwy eten jest płaski z kątami ok. 120°, etyn jest liniowy,
 * a łańcuch alkanu to zygzak w przestrzeni.
 *
 * Elementy (`parts`): "atom-c", "atom-h", "wiazanie-wielokrotne", "puste-miejsca", "nazwa", "wzor-sumaryczny",
 *   "wzor-polstrukturalny", "wzor-ogolny".
 * Stan (`controls` / `state` / `params`):
 *   rodzina ("alken") – "alkan" | "alken" | "alkin",
 *   n (2)             – liczba atomów węgla 2–4,
 *   zapis ("strukturalny") – "strukturalny" | "polstrukturalny",
 *   porownaj (false)  – miejsca po atomach H, których brakuje względem alkanu,
 *   zagadka (false)   – zakrywa nazwę, wzory w panelu i rachunek (uczeń odczytuje je z rysunku).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, clamp, lerp } from "./svg-wspolne";
import { FS, Tekst } from "./stracanie-osadow-wspolne";
import { Tx } from "./wieza-destylacyjna-i-spalanie-wspolne";

type Rodzina = "alkan" | "alken" | "alkin";

const RDZEN = ["", "", "et", "prop", "but"];
const KONCOWKA: Record<Rodzina, string> = { alkan: "an", alken: "en", alkin: "yn" };
const KROT: Record<Rodzina, 1 | 2 | 3> = { alkan: 1, alken: 2, alkin: 3 };
const WIAZANIE: Record<Rodzina, string> = { alkan: "pojedyncze", alken: "podwójne", alkin: "potrójne" };
const ZNAK: Record<number, string> = { 1: "–", 2: "=", 3: "≡" };
const OGOLNY: Record<Rodzina, string> = { alkan: "C_{n}H_{2n+2}", alken: "C_{n}H_{2n}", alkin: "C_{n}H_{2n−2}" };

/** Miejsce na atom H: przy którym węglu, gdzie (dx, dy w kolumnach rysunku) i czy dana rodzina je zajmuje. */
interface MiejsceH {
  c: number;
  dx: number;
  dy: number;
}

/** Wszystkie miejsca na H w alkanie o n atomach C (2n + 2): nad i pod każdym C oraz dwa na końcach łańcucha. */
function miejscaAlkanu(n: number): MiejsceH[] {
  const m: MiejsceH[] = [{ c: 0, dx: -1, dy: 0 }];
  for (let i = 0; i < n; i++) {
    m.push({ c: i, dx: 0, dy: -1 });
    m.push({ c: i, dx: 0, dy: 1 });
  }
  m.push({ c: n - 1, dx: 1, dy: 0 });
  return m;
}

/** Czy w danej rodzinie miejsce jest zajęte. Wiązanie wielokrotne leży między 1. i 2. atomem C (C0–C1). */
function zajete(r: Rodzina, h: MiejsceH): boolean {
  if (h.c > 1 || h.dy === 0) return true;
  if (r === "alken") return h.dy === -1; // przy C0 i C1 zostaje tylko H nad węglem
  if (r === "alkin") return false; // przy C0 i C1 nie ma ani górnego, ani dolnego H
  return true;
}

/** Wzór półstrukturalny: grupy CHₓ połączone kreskami szkieletu. */
function polstrukturalny(n: number, r: Rodzina): string {
  const ileH = Array.from({ length: n }, () => 0);
  miejscaAlkanu(n).forEach((h) => {
    if (zajete(r, h)) ileH[h.c]! += 1;
  });
  return ileH
    .map((k, i) => {
      const grupa = k === 0 ? "C" : k === 1 ? "CH" : `CH_{${k}}`;
      return i === 0 ? grupa : `${ZNAK[i === 1 ? KROT[r] : 1]}${grupa}`;
    })
    .join("");
}

/** Przesunięcia i krycie trzech kresek wiązania C0–C1 dla (płynnej) krotności k ∈ [1, 3]. */
function kreskiWiazania(k: number): { o: number; a: number }[] {
  if (k <= 2) {
    const t = clamp(k - 1, 0, 1);
    return [
      { o: -7 * t, a: 1 },
      { o: 7 * t, a: t },
      { o: 0, a: 0 },
    ];
  }
  const t = clamp(k - 2, 0, 1);
  return [
    { o: lerp(-7, -11, t), a: 1 },
    { o: lerp(7, 11, t), a: 1 },
    { o: 0, a: t },
  ];
}

export default function AlkenyIAlkiny() {
  const scene = useScene();
  const rIn = String(useSceneValue("rodzina", "alken"));
  const nIn = Number(useSceneValue("n", 2));
  const zapisIn = String(useSceneValue("zapis", "strukturalny"));
  const porownaj = !!useSceneValue("porownaj", false);
  const zagadka = !!useSceneValue("zagadka", false);
  const rodzina: Rodzina = rIn === "alkan" || rIn === "alkin" ? rIn : "alken";
  const n = clamp(Math.round(nIn) || 2, 2, 4);
  const pol = zapisIn === "polstrukturalny";
  const anim = scene.motion > 0;

  const miejsca = miejscaAlkanu(n);
  const cel = [...miejsca.map((h) => (zajete(rodzina, h) ? 1 : 0)), KROT[rodzina], pol ? 1 : 0];
  const tw = useTween(cel, 7, anim);
  const hOp = miejsca.map((_, i) => tw[i] ?? cel[i]!);
  const krot = tw[miejsca.length] ?? KROT[rodzina];
  const kPol = tw[miejsca.length + 1] ?? (pol ? 1 : 0);

  // ── liczby z modelu ──
  const nH = miejsca.filter((h) => zajete(rodzina, h)).length;
  const brak = 2 * n + 2 - nH;
  const nazwaR = RDZEN[n]!;
  const nazwaK = KONCOWKA[rodzina];
  const sum = `C_{${n}}H_{${nH}}`;
  const polWz = polstrukturalny(n, rodzina);
  const alkan = `${RDZEN[n]}an`;
  const rachunek = rodzina === "alkan" ? `2 · ${n} + 2 = ${nH}` : rodzina === "alken" ? `2 · ${n} = ${nH}` : `2 · ${n} − 2 = ${nH}`;

  // ── rysunek ──
  const KX = 92; // odstęp kolumn
  const KY = 74; // odstęp wierszy
  const FSL = 36; // litery wzoru
  const x0 = 300 - ((n - 1) * KX) / 2;
  const y0 = 158;
  const px = (c: number, dx: number) => x0 + (c + dx) * KX;
  const py = (dy: number) => y0 + dy * KY;
  const PRZ = 19; // kreska nie wchodzi na literę

  const kreska = (xa: number, ya: number, xb: number, yb: number, o: number, a: number, key: string | number, kolor: string = C.muted) => {
    const L = Math.hypot(xb - xa, yb - ya) || 1;
    const ux = (xb - xa) / L;
    const uy = (yb - ya) / L;
    return (
      <line
        key={key}
        x1={xa + ux * PRZ - uy * o}
        y1={ya + uy * PRZ + ux * o}
        x2={xb - ux * PRZ - uy * o}
        y2={yb - uy * PRZ + ux * o}
        stroke={kolor}
        strokeWidth={3}
        strokeLinecap="round"
        opacity={a}
      />
    );
  };
  const litera = (x: number, y: number, el: string, key: string | number, op = 1, kolor: string = C.text) => (
    <text key={key} x={x} y={y} dy="0.36em" textAnchor="middle" fontSize={FSL} fontWeight={el === "C" ? 750 : 600} fill={kolor} fontFamily={FONT} opacity={op}>
      {el}
    </text>
  );

  const kreski = kreskiWiazania(krot);
  const opStr = 1 - kPol;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`${nazwaR}${nazwaK}: ${pol ? "wzór półstrukturalny" : "wzór strukturalny"}`}>
      <rect x={14} y={10} width={572} height={292} rx={16} fill={C.panel} stroke={C.line} />
      <Tekst x={30} y={40} size={FS.small} color={C.muted}>
        {pol ? "wzór półstrukturalny" : "wzór strukturalny"}
      </Tekst>
      <Tekst x={570} y={40} size={FS.small} color={rodzina === "alkan" ? C.muted : C.accent} anchor="end">
        {rodzina === "alkan" ? "nasycony" : "nienasycony"}
      </Tekst>

      {opStr > 0.01 && (
        <g opacity={opStr}>
          {/* szkielet: wiązania C–C (bez wiązania C0–C1) i atomy C */}
          <SvgPart id="atom-c" anchor={[px(n - 1, 0) + 26, py(0) + 34]}>
            {Array.from({ length: n - 2 }, (_, i) => kreska(px(i + 1, 0), py(0), px(i + 2, 0), py(0), 0, 1, `cc${i}`))}
            {Array.from({ length: n }, (_, i) => litera(px(i, 0), py(0), "C", `c${i}`))}
          </SvgPart>
          <SvgPart id="wiazanie-wielokrotne" anchor={[(px(0, 0) + px(1, 0)) / 2, py(0) - 40]}>
            <rect x={px(0, 0) + 18} y={py(0) - 22} width={KX - 36} height={44} fill="transparent" />
            {kreski.map((k, i) => kreska(px(0, 0), py(0), px(1, 0), py(0), k.o, k.a, `w${i}`, rodzina === "alkan" ? C.muted : C.accent))}
          </SvgPart>
          <SvgPart id="atom-h" anchor={[px(0, -1) - 4, py(0) - 40]}>
            {miejsca.map((h, i) => {
              const op = hOp[i]!;
              if (op < 0.01) return null;
              const x = px(h.c, h.dx);
              const y = py(h.dy);
              return (
                <g key={i} opacity={op}>
                  {kreska(px(h.c, 0), py(0), x, y, 0, 1, "k")}
                  {litera(x, y, "H", "l")}
                </g>
              );
            })}
          </SvgPart>
          {porownaj && rodzina !== "alkan" && (
            <SvgPart id="puste-miejsca" anchor={[px(1, 0) + 30, py(1) + 4]}>
              {miejsca.map((h, i) => {
                const op = (1 - hOp[i]!) * 0.9;
                if (op < 0.01) return null;
                const x = px(h.c, h.dx);
                const y = py(h.dy);
                return (
                  <g key={i} opacity={op}>
                    <circle cx={x} cy={y} r={21} fill="none" stroke={C.plus} strokeWidth={2} strokeDasharray="5 5" />
                    {litera(x, y, "H", "l", 0.35, C.plus)}
                  </g>
                );
              })}
              <Tekst x={30} y={72} size={FS.small} color={C.plus}>
                {`−${brak} H względem ${alkan}u`}
              </Tekst>
            </SvgPart>
          )}
        </g>
      )}
      {kPol > 0.01 && (
        <g opacity={kPol}>
          <SvgPart id="wzor-polstrukturalny" anchor={[548, 120]}>
            <rect x={40} y={110} width={520} height={100} fill="transparent" />
            <Tx x={300} y={174} s={polWz} size={42} weight={700} anchor="middle" />
          </SvgPart>
        </g>
      )}
      {n === 4 && rodzina !== "alkan" && (
        <Tekst x={300} y={288} size={FS.small} color={C.muted} anchor="middle">
          {`wiązanie przy 1. atomie C – pełna nazwa: but-1-${nazwaK}`}
        </Tekst>
      )}

      {/* ── panel ── */}
      <SvgPart id="nazwa" anchor={[40, 330]}>
        <rect x={24} y={322} width={300} height={52} fill="transparent" />
        <text x={30} y={360} fontSize={38} fontWeight={750} fill={C.text} fontFamily={FONT}>
          {zagadka ? (
            "?"
          ) : (
            <>
              <tspan>{nazwaR}</tspan>
              <tspan fill={C.accent}>{nazwaK}</tspan>
            </>
          )}
        </text>
      </SvgPart>
      <SvgPart id="wzor-sumaryczny" anchor={[560, 330]}>
        <rect x={340} y={322} width={240} height={52} fill="transparent" />
        {zagadka ? <Tekst x={570} y={360} size={34} anchor="end" weight={700}>?</Tekst> : <Tx x={570} y={360} s={sum} size={38} weight={750} anchor="end" />}
      </SvgPart>
      {!pol && (
        <g>
          <Tekst x={30} y={410} size={FS.small} color={C.muted}>
            półstrukturalny:
          </Tekst>
          {zagadka ? <Tekst x={210} y={410}>?</Tekst> : <Tx x={210} y={410} s={polWz} size={26} weight={650} />}
        </g>
      )}
      <SvgPart id="wzor-ogolny" anchor={[560, 440]}>
        <rect x={24} y={428} width={556} height={86} fill="transparent" />
        <Tekst x={30} y={460} size={FS.small} color={C.muted}>
          {rodzina === "alkan" ? "alkany:" : rodzina === "alken" ? "alkeny:" : "alkiny:"}
        </Tekst>
        <Tx x={130} y={460} s={OGOLNY[rodzina]} size={28} weight={700} color={C.accent} />
        <Tx x={300} y={460} s={zagadka ? `n = ${n} → ? atomów H` : `n = ${n} → ${rachunek}`} size={FS.txt} />
        <Tekst x={30} y={500} size={FS.txt}>
          {`między 1. i 2. atomem C: wiązanie ${WIAZANIE[rodzina]}`}
        </Tekst>
      </SvgPart>
      <Tekst x={30} y={548} size={FS.txt} color={rodzina === "alkan" ? C.muted : C.text}>
        {rodzina === "alkan"
          ? "same wiązania pojedyncze – nie da się dołączyć więcej H"
          : `każda dodatkowa kreska C–C to 2 atomy H mniej`}
      </Tekst>
      <Tekst x={30} y={582} size={FS.small} color={C.muted}>
        {rodzina === "alkan" ? "szereg: każdy kolejny alkan ma o jedną grupę CH₂ więcej" : `${alkan}: ${2 * n + 2} H, ${nazwaR}${nazwaK}: ${zagadka ? "?" : nH} H`}
      </Tekst>
    </SvgStage>
  );
}
