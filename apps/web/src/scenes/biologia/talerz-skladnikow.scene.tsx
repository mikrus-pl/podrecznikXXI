/**
 * Talerz składników (2D, SVG) – posiłek rozłożony na składniki pokarmowe i ich role.
 *
 *  • `sniadanie` – śniadanie z lekcji „Co jest w jedzeniu?”: kanapka z pełnoziarnistego chleba z twarożkiem, jajkiem
 *    i plastrem papryki (warstwy rozsunięte) oraz szklanka wody. Po prawej siedem grup składników (białka, węglowodany,
 *    tłuszcze, witaminy, składniki mineralne, błonnik, woda) z ikonami ról: budulcowej (cegła), energetycznej
 *    (błyskawica) i regulacyjnej (pokrętło); na dole trzy role. Kliknięcie produktu „rozkłada” go – jego składniki
 *    przylatują na listę i zapalają się role. Kliknięcie składnika albo roli (tryb „Odkrywaj”) pokazuje drogę odwrotną.
 *    Przypisania produkt → składnik wzięte z lekcji (źródła w tabeli, krokach i fiszkach); jedyny dodatek to tłuszcz
 *    w żółtku jajka (lekcja wymienia żółtko jako źródło witaminy D i żelaza, nie podaje tłuszczu wprost).
 *  • `talerz` – Talerz Zdrowego Żywienia (NIZP PZH, lekcja „Mity o jedzeniu i ruchu”): ½ warzywa i owoce (z przewagą
 *    warzyw), ¼ pełnoziarniste produkty zbożowe, ¼ źródła białka, trochę tłuszczów roślinnych i woda. Przełącznik
 *    mitów z lekcji usuwa grupę i pokazuje, czego brakuje: „bez węglowodanów” (energia tylko z tłuszczów),
 *    „bez tłuszczu” (słabe wchłanianie witamin A i D, brak materiału na błony komórkowe), „same soki” (błonnik
 *    zostaje w wyciskarce, w soku prawie nie ma białka ani tłuszczu). Bez kalorii, bez ocen – tylko składniki i role.
 *
 * Elementy (id → YAML `parts`): składniki "bialka", "weglowodany", "tluszcze", "witaminy", "mineralne", "blonnik",
 *   "woda"; role "budulcowa", "energetyczna", "regulacyjna".
 * Produkty (klikane w scenie, wybór w `wybor`): śniadanie "chleb", "twarozek", "jajko", "papryka", "szklanka";
 *   talerz "warzywa-owoce", "zbozowe", "zrodla-bialka", "tluszcze-roslinne", "szklanka" (przy micie „same soki”:
 *   "sok", "wytloczyny").
 * Stan (`controls` / `state` / `params`):
 *   widok ("sniadanie") – "sniadanie" | "talerz",
 *   wybor ("wszystko")  – "wszystko" | id produktu | id roli ("budulcowa", "energetyczna", "regulacyjna"),
 *   mit   ("brak")      – widok `talerz`: "brak" | "bez-weglowodanow" | "bez-tluszczu" | "same-soki".
 */
import { useEffect, useState, type ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp } from "./svg-wspolne";
import { Bead, Drop, Hex, K, Txt, useSince, type Pt } from "./podroz-kesa-wspolne";

type NutId = "bialka" | "weglowodany" | "tluszcze" | "witaminy" | "mineralne" | "blonnik" | "woda";
type RoleId = "budulcowa" | "energetyczna" | "regulacyjna";
type Myth = "brak" | "bez-weglowodanow" | "bez-tluszczu" | "same-soki";

const NUTS: { id: NutId; name: string; color: string }[] = [
  { id: "bialka", name: "białka", color: K.bialka },
  { id: "weglowodany", name: "węglowodany", color: K.wegle },
  { id: "tluszcze", name: "tłuszcze", color: K.tluszcze },
  { id: "witaminy", name: "witaminy", color: K.woda },
  { id: "mineralne", name: "składniki mineralne", color: K.woda },
  { id: "blonnik", name: "błonnik", color: K.blonnik },
  { id: "woda", name: "woda", color: K.woda },
];
const ROLES: { id: RoleId; name: string }[] = [
  { id: "budulcowa", name: "budulcowa" },
  { id: "energetyczna", name: "energetyczna" },
  { id: "regulacyjna", name: "regulacyjna" },
];
/** role składników – z ramki „Trzy główne role składników pokarmowych” */
const NUT_ROLES: Record<NutId, Partial<Record<RoleId, string>>> = {
  bialka: { budulcowa: "głównie", regulacyjna: "część białek" },
  weglowodany: { energetyczna: "paliwo" },
  tluszcze: { energetyczna: "zapas energii", budulcowa: "częściowo" },
  witaminy: { regulacyjna: "regulują" },
  mineralne: { budulcowa: "częściowo", regulacyjna: "regulują" },
  blonnik: {},
  woda: { regulacyjna: "środowisko reakcji" },
};

interface Product {
  id: string;
  name: string[];
  nuts: Partial<Record<NutId, string>>;
}
const BREAKFAST: Product[] = [
  { id: "papryka", name: ["papryka"], nuts: { witaminy: "C", blonnik: "", woda: "" } },
  { id: "jajko", name: ["jajko"], nuts: { bialka: "", tluszcze: "w żółtku", witaminy: "A, D, B12", mineralne: "żelazo" } },
  { id: "twarozek", name: ["twarożek"], nuts: { bialka: "", mineralne: "wapń", witaminy: "B12" } },
  { id: "chleb", name: ["chleb", "pełnoziarnisty"], nuts: { weglowodany: "złożone – skrobia", blonnik: "", mineralne: "magnez", witaminy: "kwas foliowy" } },
  { id: "szklanka", name: ["woda"], nuts: { woda: "" } },
];
const PLATE: Product[] = [
  { id: "warzywa-owoce", name: ["warzywa i owoce"], nuts: { witaminy: "A, C, kwas foliowy", blonnik: "", woda: "", weglowodany: "cukry proste z owoców", mineralne: "magnez, wapń" } },
  { id: "zbozowe", name: ["produkty zbożowe", "pełnoziarniste"], nuts: { weglowodany: "złożone", blonnik: "", mineralne: "magnez", witaminy: "kwas foliowy" } },
  { id: "zrodla-bialka", name: ["źródła białka"], nuts: { bialka: "", mineralne: "żelazo, wapń", witaminy: "B12, D", tluszcze: "tłuste ryby" } },
  { id: "tluszcze-roslinne", name: ["tłuszcze roślinne"], nuts: { tluszcze: "oliwa, olej, orzechy" } },
  { id: "szklanka", name: ["woda"], nuts: { woda: "" } },
];
const JUICE: Product[] = [
  { id: "sok", name: ["sok – to pijesz"], nuts: { woda: "", weglowodany: "dużo cukrów prostych", witaminy: "część", mineralne: "część" } },
  { id: "wytloczyny", name: ["wytłoczyny"], nuts: { blonnik: "zostaje w wyciskarce" } },
];

/** co mit zabiera (lekcja „Mity o jedzeniu i ruchu”, tabela „Pięć popularnych mitów”) */
const MYTH: Record<Myth, { off: string[]; nutOff: NutId[]; nutHalf: Partial<Record<NutId, string>>; role: Record<RoleId, { ok: 0 | 1 | 2; text: string }> }> = {
  brak: {
    off: [],
    nutOff: [],
    nutHalf: {},
    role: { budulcowa: { ok: 2, text: "jest" }, energetyczna: { ok: 2, text: "jest" }, regulacyjna: { ok: 2, text: "jest" } },
  },
  "bez-weglowodanow": {
    off: ["zbozowe", "owoce"],
    nutOff: ["weglowodany"],
    nutHalf: {},
    role: { budulcowa: { ok: 2, text: "jest" }, energetyczna: { ok: 1, text: "tylko tłuszcze" }, regulacyjna: { ok: 2, text: "jest" } },
  },
  "bez-tluszczu": {
    off: ["tluszcze-roslinne"],
    nutOff: ["tluszcze"],
    nutHalf: { witaminy: "A i D słabo się wchłaniają" },
    role: { budulcowa: { ok: 1, text: "częściowo" }, energetyczna: { ok: 2, text: "jest" }, regulacyjna: { ok: 1, text: "mniej wit. A i D" } },
  },
  "same-soki": {
    off: ["warzywa-owoce", "zbozowe", "zrodla-bialka", "tluszcze-roslinne", "szklanka"],
    nutOff: ["bialka", "tluszcze", "blonnik"],
    nutHalf: { witaminy: "część", mineralne: "część" },
    role: { budulcowa: { ok: 0, text: "brak białka" }, energetyczna: { ok: 1, text: "cukry proste" }, regulacyjna: { ok: 1, text: "częściowo" } },
  },
};

/* ───────────── ikony ról ───────────── */
function RoleIcon({ id, x, y, s, color }: { id: RoleId; x: number; y: number; s: number; color: string }) {
  const k = s / 20;
  if (id === "budulcowa")
    return (
      <g transform={`translate(${x} ${y}) scale(${k})`} fill="none" stroke={color} strokeWidth={2.2} pointerEvents="none">
        <rect x={-10} y={-9} width={9} height={7} rx={1} />
        <rect x={1} y={-9} width={9} height={7} rx={1} />
        <rect x={-5} y={1} width={10} height={7} rx={1} />
      </g>
    );
  if (id === "energetyczna")
    return <polygon transform={`translate(${x} ${y}) scale(${k})`} points="3,-11 -7,2 -1,2 -3,11 7,-2 1,-2" fill={color} pointerEvents="none" />;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" pointerEvents="none">
      <circle r={8.5} />
      <line x1={0} y1={0} x2={5} y2={-5} />
      <line x1={-8.5} y1={0} x2={-11} y2={0} />
      <line x1={8.5} y1={0} x2={11} y2={0} />
      <line x1={0} y1={-8.5} x2={0} y2={-11} />
    </g>
  );
}

function NutGlyph({ id, x, y, s = 1, opacity = 1 }: { id: NutId; x: number; y: number; s?: number; opacity?: number }) {
  if (id === "weglowodany") return <Hex x={x} y={y} r={10 * s} opacity={opacity} />;
  if (id === "bialka") return <Bead x={x} y={y} r={8 * s} opacity={opacity} />;
  if (id === "tluszcze") return <Drop x={x} y={y} r={9 * s} opacity={opacity} />;
  if (id === "blonnik")
    return <polyline points={`${x - 11 * s},${y + 4 * s} ${x - 4 * s},${y - 5 * s} ${x + 3 * s},${y + 4 * s} ${x + 10 * s},${y - 5 * s}`} fill="none" stroke={K.blonnik} strokeWidth={4 * s} strokeLinecap="round" strokeLinejoin="round" opacity={opacity} />;
  if (id === "woda") return <path d={`M${x},${y - 11 * s} C${x + 8 * s},${y - 1 * s} ${x + 8 * s},${y + 9 * s} ${x},${y + 9 * s} C${x - 8 * s},${y + 9 * s} ${x - 8 * s},${y - 1 * s} ${x},${y - 11 * s} Z`} fill={K.woda} fillOpacity={0.85} opacity={opacity} />;
  if (id === "mineralne") return <rect x={x - 7 * s} y={y - 7 * s} width={14 * s} height={14 * s} transform={`rotate(45 ${x} ${y})`} fill="none" stroke={K.woda} strokeWidth={3 * s} opacity={opacity} />;
  return (
    <g opacity={opacity}>
      <circle cx={x - 4 * s} cy={y} r={4.5 * s} fill={K.woda} />
      <circle cx={x + 5 * s} cy={y - 3 * s} r={3.5 * s} fill={K.woda} fillOpacity={0.7} />
      <circle cx={x + 4 * s} cy={y + 6 * s} r={3 * s} fill={K.woda} fillOpacity={0.5} />
    </g>
  );
}

/* ───────────── rysunki produktów (lewa kolumna) ───────────── */
const BOX: Record<string, { y0: number; y1: number; c: Pt }> = {
  papryka: { y0: 8, y1: 100, c: [130, 46] },
  jajko: { y0: 100, y1: 196, c: [130, 140] },
  twarozek: { y0: 196, y1: 280, c: [130, 226] },
  chleb: { y0: 280, y1: 400, c: [130, 316] },
  szklanka: { y0: 400, y1: 540, c: [130, 456] },
};
function drawBreakfast(id: string): ReactElement {
  if (id === "papryka")
    return (
      <g>
        <ellipse cx={130} cy={46} rx={72} ry={20} fill="none" stroke="#d9574a" strokeWidth={10} />
        <ellipse cx={130} cy={46} rx={56} ry={10} fill="none" stroke="#f08a6a" strokeOpacity={0.35} strokeWidth={4} />
        {[-14, 0, 14].map((d) => (
          <ellipse key={d} cx={130 + d} cy={48} rx={3} ry={2} fill="#f3e3b0" />
        ))}
      </g>
    );
  if (id === "jajko")
    return (
      <g>
        {[92, 168].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={140} rx={34} ry={22} fill="#f4efe4" />
            <circle cx={x} cy={141} r={12} fill="#f0c040" />
          </g>
        ))}
      </g>
    );
  if (id === "twarozek")
    return (
      <g>
        <rect x={52} y={213} width={156} height={26} rx={12} fill="#f1ede2" fillOpacity={0.9} />
        {[70, 96, 124, 150, 178].map((x, i) => (
          <circle key={x} cx={x} cy={213 + (i % 2) * 2} r={7} fill="#f6f3ea" />
        ))}
      </g>
    );
  if (id === "chleb")
    return (
      <g>
        <path d="M52,338 L52,310 C52,286 76,282 92,290 C104,276 156,276 168,290 C184,282 208,286 208,310 L208,338 Z" fill="#9a6a42" stroke="#6e4a2c" strokeWidth={4} strokeLinejoin="round" />
        {[
          [80, 312],
          [104, 324],
          [128, 306],
          [152, 322],
          [176, 310],
          [96, 300],
          [160, 300],
        ].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={3.5} ry={2} fill="#d8b98a" transform={`rotate(${i * 40} ${x} ${y})`} />
        ))}
      </g>
    );
  return (
    <g>
      <path d="M104,416 L156,416 L150,500 L110,500 Z" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.45)" strokeWidth={3} strokeLinejoin="round" />
      <path d="M107,440 L153,440 L150,498 L110,498 Z" fill={K.woda} fillOpacity={0.35} />
    </g>
  );
}
const LABEL_Y: Record<string, number> = { papryka: 92, jajko: 186, twarozek: 270, chleb: 388, szklanka: 528 };

export default function TalerzSkladnikow() {
  const scene = useScene();
  const view = useSceneValue<string>("widok", "sniadanie") === "talerz" ? "talerz" : "sniadanie";
  const wyborRaw = useSceneValue<string>("wybor", "wszystko");
  const mitRaw = useSceneValue<string>("mit", "brak");
  const myth: Myth = view === "talerz" && (["bez-weglowodanow", "bez-tluszczu", "same-soki"] as const).includes(mitRaw as never) ? (mitRaw as Myth) : "brak";
  const M = MYTH[myth];
  const anim = scene.motion > 0;
  const products = view === "sniadanie" ? BREAKFAST : myth === "same-soki" ? JUICE : PLATE;

  // wybór: element kliknięty w trybie „Odkrywaj” > produkt kliknięty w scenie > `wybor` z kroku/kontrolki
  const [pick, setPick] = useState<string | null>(null);
  useEffect(() => setPick(null), [scene.step, wyborRaw, myth, view]);
  useEffect(() => {
    if (scene.active) setPick(null);
  }, [scene.active]);
  const sel = scene.active ?? pick ?? wyborRaw;
  const selProduct = products.find((p) => p.id === sel) ?? null;
  const selNut = NUTS.find((n) => n.id === sel)?.id ?? null;
  const selRole = ROLES.find((r) => r.id === sel)?.id ?? null;

  const avail = (p: Product) => !M.off.includes(p.id);
  const present = (n: NutId) => !M.nutOff.includes(n) && products.some((p) => avail(p) && p.nuts[n] !== undefined);

  // które składniki, produkty i role świecą
  const litNut = new Set<NutId>();
  const litProd = new Set<string>();
  const litRole = new Set<RoleId>();
  if (selProduct) {
    for (const n of Object.keys(selProduct.nuts) as NutId[]) if (avail(selProduct) && !M.nutOff.includes(n)) litNut.add(n);
    if (myth === "same-soki" && selProduct.id === "wytloczyny") litNut.add("blonnik");
    litProd.add(selProduct.id);
    for (const n of litNut) for (const r of Object.keys(NUT_ROLES[n]) as RoleId[]) litRole.add(r);
  } else if (selNut) {
    if (present(selNut) || (myth === "same-soki" && selNut === "blonnik")) litNut.add(selNut);
    for (const p of products) if (p.nuts[selNut] !== undefined && avail(p)) litProd.add(p.id);
    for (const r of Object.keys(NUT_ROLES[selNut]) as RoleId[]) litRole.add(r);
  } else if (selRole) {
    litRole.add(selRole);
    for (const n of NUTS) if (NUT_ROLES[n.id][selRole] && present(n.id)) litNut.add(n.id);
    for (const p of products) if (avail(p) && [...litNut].some((n) => p.nuts[n] !== undefined)) litProd.add(p.id);
  } else {
    for (const n of NUTS) if (present(n.id)) litNut.add(n.id);
    for (const p of products) if (avail(p)) litProd.add(p.id);
    for (const r of ROLES) if (M.role[r.id].ok > 0) litRole.add(r.id);
  }

  /* ───── animacja: składniki „przylatują” z produktu na listę ───── */
  const key = `${view}|${myth}|${sel}`;
  const { t } = useSince(key, 2.2, anim);
  const flying = anim && t < 2.2;

  /* ───── układ ───── */
  const fs = 25;
  const fsS = 23;
  const RX0 = 258;
  const RX1 = 632;
  const RH = 74;
  const RY0 = 8;
  const rowY = (i: number) => RY0 + i * RH;
  const glyphAt = (n: NutId): Pt => [RX0 + 20, rowY(NUTS.findIndex((x) => x.id === n)) + 30];
  const ROLE_X = [568, 592, 616];
  const badgeY = view === "sniadanie" ? 556 : 546;
  const badgeH = view === "sniadanie" ? 74 : 104;
  const badgeX = (i: number) => 8 + i * 210;

  /* ───── lewa kolumna: produkty ───── */
  const plateC: Pt = [128, 142];
  const PR = 104;
  const sector = (a0: number, a1: number, r: number) => {
    const p0: Pt = [plateC[0] + r * Math.cos((a0 * Math.PI) / 180), plateC[1] + r * Math.sin((a0 * Math.PI) / 180)];
    const p1: Pt = [plateC[0] + r * Math.cos((a1 * Math.PI) / 180), plateC[1] + r * Math.sin((a1 * Math.PI) / 180)];
    return `M${plateC[0]},${plateC[1]} L${p0[0].toFixed(1)},${p0[1].toFixed(1)} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)} Z`;
  };
  const polar = (a: number, r: number): Pt => [plateC[0] + r * Math.cos((a * Math.PI) / 180), plateC[1] + r * Math.sin((a * Math.PI) / 180)];
  const PLATE_SECT: { id: string; part: string; a0: number; a1: number; color: string }[] = [
    { id: "warzywa-owoce", part: "warzywa", a0: -90, a1: 30, color: "#5f9a5c" },
    { id: "warzywa-owoce", part: "owoce", a0: 30, a1: 90, color: "#c46a5c" },
    { id: "zbozowe", part: "zbozowe", a0: 90, a1: 180, color: "#c29a62" },
    { id: "zrodla-bialka", part: "zrodla-bialka", a0: 180, a1: 270, color: "#a7727e" },
  ];
  const LEGEND_Y: Record<string, number> = { "warzywa-owoce": 284, zbozowe: 326, "zrodla-bialka": 392, "tluszcze-roslinne": 436, szklanka: 480, sok: 290, wytloczyny: 338 };
  const prodCenter = (id: string): Pt => {
    if (view === "sniadanie") return BOX[id]?.c ?? [130, 270];
    if (myth === "same-soki") return id === "sok" ? [76, 150] : [186, 186];
    if (id === "warzywa-owoce") return polar(0, 58);
    if (id === "zbozowe") return polar(135, 58);
    if (id === "zrodla-bialka") return polar(225, 58);
    return [40, (LEGEND_Y[id] ?? 300) - 8];
  };

  const pickProduct = (id: string) => {
    if (scene.active) scene.setActive(null);
    setPick((p) => (p === id || (p === null && wyborRaw === id) ? "wszystko" : id));
  };
  const button = (id: string, label: string, x: number, y: number, w: number, h: number, on: boolean, child?: ReactElement) => (
    <g
      key={`b-${id}-${y}`}
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={on}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        pickProduct(id);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pickProduct(id);
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={16} fill={on ? "rgba(200,242,87,0.06)" : "transparent"} stroke={on ? B.accent : "transparent"} strokeOpacity={0.7} strokeWidth={2} strokeDasharray={selProduct?.id === id ? undefined : "6 5"} />
      {child}
    </g>
  );

  let left: ReactElement;
  if (view === "sniadanie") {
    left = (
      <g>
        {BREAKFAST.map((p) => {
          const b = BOX[p.id]!;
          const on = litProd.has(p.id) && sel !== "wszystko";
          return button(
            p.id,
            p.name.join(" "),
            10,
            b.y0,
            240,
            b.y1 - b.y0 - 6,
            on,
            <g opacity={sel === "wszystko" || litProd.has(p.id) ? 1 : 0.4}>
              {drawBreakfast(p.id)}
              {p.name.map((s, k) => (
                <Txt key={k} x={130} y={LABEL_Y[p.id]! + k * 24 - (p.name.length - 1) * 24} s={s} size={fsS} anchor="middle" color={on ? B.accent : B.text} weight={on ? 700 : 500} />
              ))}
            </g>,
          );
        })}
      </g>
    );
  } else if (myth === "same-soki") {
    left = (
      <g>
        <circle cx={plateC[0]} cy={plateC[1]} r={PR + 8} fill="none" stroke={B.line} strokeWidth={2} strokeDasharray="6 6" />
        {button(
          "sok",
          "sok",
          14,
          40,
          120,
          210,
          litProd.has("sok") && sel !== "wszystko",
          <g>
            <path d="M44,74 L108,74 L100,218 L52,218 Z" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.45)" strokeWidth={3} strokeLinejoin="round" />
            <path d="M47,104 L105,104 L100,216 L52,216 Z" fill="#e9a25a" fillOpacity={0.55} />
            <Txt x={76} y={246} s="sok" size={fsS} anchor="middle" color={B.text} weight={600} />
          </g>,
        )}
        {button(
          "wytloczyny",
          "wytłoczyny",
          138,
          120,
          108,
          130,
          litProd.has("wytloczyny") && sel !== "wszystko",
          <g>
            <path d="M146,166 L234,166 L226,214 L154,214 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.4)" strokeWidth={3} strokeLinejoin="round" />
            {[0, 1, 2, 3].map((i) => (
              <polyline key={i} points={`${156 + i * 18},${200 - (i % 2) * 10} ${164 + i * 18},${186} ${172 + i * 18},${202 - (i % 2) * 8}`} fill="none" stroke={K.blonnik} strokeWidth={4} strokeLinecap="round" />
            ))}
            <Txt x={190} y={246} s="wytłoczyny" size={fsS} anchor="middle" color={B.text} weight={600} />
          </g>,
        )}
        <Txt x={20} y={300} s="Z wyciskarki:" size={fsS} color={B.muted} />
        <Txt x={20} y={330} s="sok wypijasz," size={fsS} color={B.text} />
        <Txt x={20} y={360} s="błonnik zostaje" size={fsS} color={B.text} />
        <Txt x={20} y={390} s="w wytłoczynach." size={fsS} color={B.text} />
      </g>
    );
  } else {
    const sectorEl = PLATE_SECT.map((s) => {
      const off = M.off.includes(s.id) || M.off.includes(s.part);
      const on = litProd.has(s.id) && sel !== "wszystko";
      return (
        <g key={s.part} opacity={off ? 0.22 : sel === "wszystko" || litProd.has(s.id) ? 1 : 0.45}>
          <path d={sector(s.a0, s.a1, PR)} fill={s.color} fillOpacity={0.75} stroke="#0d0c18" strokeWidth={3} />
          {on && <path d={sector(s.a0, s.a1, PR)} fill="none" stroke={B.accent} strokeWidth={3} />}
        </g>
      );
    });
    const crosses = PLATE_SECT.filter((s) => M.off.includes(s.id) || M.off.includes(s.part)).map((s) => {
      const [cx, cy] = polar((s.a0 + s.a1) / 2, 60);
      return (
        <g key={`x${s.part}`} stroke={B.text} strokeWidth={4} strokeLinecap="round" opacity={0.85}>
          <line x1={cx - 14} y1={cy - 14} x2={cx + 14} y2={cy + 14} />
          <line x1={cx + 14} y1={cy - 14} x2={cx - 14} y2={cy + 14} />
        </g>
      );
    });
    left = (
      <g>
        <circle cx={plateC[0]} cy={plateC[1]} r={PR + 8} fill="#17152a" stroke={B.line} strokeWidth={2} />
        {sectorEl}
        {/* klikanie w wycinki talerza */}
        {PLATE_SECT.map((s) => (
          <path
            key={`h${s.part}`}
            d={sector(s.a0, s.a1, PR)}
            fill="transparent"
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              pickProduct(s.id);
            }}
          />
        ))}
        {crosses}
        <Txt x={polar(-20, 60)[0]} y={polar(-20, 60)[1] + 10} s="½" size={32} anchor="middle" color={B.text} weight={700} />
        <Txt x={polar(135, 62)[0]} y={polar(135, 62)[1] + 10} s="¼" size={30} anchor="middle" color={B.text} weight={700} />
        <Txt x={polar(225, 62)[0]} y={polar(225, 62)[1] + 10} s="¼" size={30} anchor="middle" color={B.text} weight={700} />
        {PLATE.map((p) => {
          const y = LEGEND_Y[p.id]!;
          const off = M.off.includes(p.id);
          const on = litProd.has(p.id) && sel !== "wszystko";
          const sw =
            p.id === "warzywa-owoce" ? (
              <>
                <rect x={20} y={y - 18} width={12} height={20} rx={3} fill="#5f9a5c" />
                <rect x={32} y={y - 18} width={8} height={20} rx={3} fill="#c46a5c" />
              </>
            ) : p.id === "zbozowe" ? (
              <rect x={20} y={y - 18} width={20} height={20} rx={4} fill="#c29a62" />
            ) : p.id === "zrodla-bialka" ? (
              <rect x={20} y={y - 18} width={20} height={20} rx={4} fill="#a7727e" />
            ) : p.id === "tluszcze-roslinne" ? (
              <Drop x={30} y={y - 8} r={9} color="#d9c26a" />
            ) : (
              <path d={`M22,${y - 20} L38,${y - 20} L36,${y + 2} L24,${y + 2} Z`} fill={K.woda} fillOpacity={0.45} stroke="rgba(255,255,255,0.5)" strokeWidth={1.5} />
            );
          const two = p.name.length > 1;
          return button(
            p.id,
            p.name.join(" "),
            10,
            y - 32,
            240,
            two ? 64 : 42,
            on,
            <g opacity={off ? 0.3 : sel === "wszystko" || litProd.has(p.id) ? 1 : 0.45}>
              {sw}
              <Txt x={52} y={y} s={p.name[0]!} size={22} color={on ? B.accent : B.text} weight={on ? 700 : 500} />
              {two && <Txt x={52} y={y + 24} s={p.name[1]!} size={21} color={on ? B.accent : B.muted} />}
              {off && <line x1={50} y1={y - 7} x2={52 + p.name[0]!.length * 11.5} y2={y - 7} stroke={B.text} strokeWidth={2.5} />}
              {off && two && <line x1={50} y1={y + 17} x2={52 + p.name[1]!.length * 11} y2={y + 17} stroke={B.text} strokeWidth={2.5} />}
            </g>,
          );
        })}
        <Txt x={20} y={528} s="wzór: NIZP PZH" size={20} color={B.dim} />
      </g>
    );
  }

  /* ───── prawa kolumna: składniki ───── */
  const detail = (n: NutId): string => {
    if (selProduct) return selProduct.nuts[n] ?? "";
    if (selRole) return NUT_ROLES[n][selRole] ?? "";
    if (view === "talerz") {
      if (M.nutOff.includes(n))
        return myth === "same-soki"
          ? n === "blonnik"
            ? "zostaje w wyciskarce"
            : "w soku prawie brak"
          : n === "weglowodany"
            ? "brak głównego paliwa"
            : n === "tluszcze"
              ? "brak – a budują błony"
              : "wyrzucone z talerza";
      if (M.nutHalf[n]) return M.nutHalf[n]!;
    }
    if (n === "blonnik") return "nie trawimy – praca jelit";
    return "";
  };
  const rows = NUTS.map((n, i) => {
    const y = rowY(i);
    const on = litNut.has(n.id);
    const missing = view === "talerz" && M.nutOff.includes(n.id);
    const half = view === "talerz" && !!M.nutHalf[n.id];
    const d = detail(n.id);
    return (
      <g key={n.id}>
        <SvgPart id={n.id} anchor={[RX1 - 6, y + 14]}>
          <rect x={RX0} y={y} width={RX1 - RX0} height={RH - 6} rx={14} fill="transparent" />
        </SvgPart>
        <g pointerEvents="none" opacity={on ? 1 : missing ? 0.55 : 0.38}>
          <rect x={RX0} y={y} width={RX1 - RX0} height={RH - 6} rx={14} fill={on ? "rgba(255,255,255,0.06)" : B.panel} stroke={on && sel === n.id ? B.accent : missing ? B.muted : B.line} strokeDasharray={missing ? "6 5" : undefined} strokeWidth={on && sel === n.id ? 2 : 1} />
          <NutGlyph id={n.id} x={RX0 + 20} y={y + 30} />
          <Txt x={RX0 + 42} y={y + 30} s={n.name} size={fs} color={on ? n.color : B.text} weight={on ? 700 : 500} />
          {d && <Txt x={RX0 + 42} y={y + 57} s={d} size={fsS - 1} color={missing ? B.text : half ? B.sun : B.muted} />}
          {missing && (
            <g stroke={B.text} strokeWidth={3} strokeLinecap="round">
              <line x1={RX1 - 30} y1={y + 18} x2={RX1 - 12} y2={y + 36} />
              <line x1={RX1 - 12} y1={y + 18} x2={RX1 - 30} y2={y + 36} />
            </g>
          )}
          {!missing &&
            ROLES.map((r, k) =>
              NUT_ROLES[n.id][r.id] ? <RoleIcon key={r.id} id={r.id} x={ROLE_X[k]!} y={y + 26} s={18} color={on && litRole.has(r.id) ? B.accent : B.muted} /> : null,
            )}
        </g>
      </g>
    );
  });

  /* ───── role ───── */
  const badges = ROLES.map((r, i) => {
    const x = badgeX(i);
    const st = view === "talerz" ? M.role[r.id] : null;
    const on = litRole.has(r.id);
    const lvl = st?.ok ?? 2;
    return (
      <g key={r.id}>
        <SvgPart id={r.id} anchor={[x + 196, badgeY + 8]}>
          <rect x={x} y={badgeY} width={204} height={badgeH} rx={16} fill="transparent" />
        </SvgPart>
        <g pointerEvents="none" opacity={on ? 1 : lvl === 0 ? 0.75 : 0.4}>
          <rect x={x} y={badgeY} width={204} height={badgeH} rx={16} fill={on ? "rgba(200,242,87,0.08)" : B.panel} stroke={on ? B.accent : lvl === 0 ? B.muted : B.line} strokeWidth={on ? 2 : 1} strokeDasharray={lvl === 0 ? "6 5" : undefined} />
          <RoleIcon id={r.id} x={x + 20} y={badgeY + 34} s={20} color={on ? B.accent : B.muted} />
          <Txt x={x + 36} y={badgeY + 42} s={r.name} size={22} color={on ? B.accent : B.text} weight={700} />
          {st && <Txt x={x + 14} y={badgeY + 82} s={st.text} size={22} color={lvl === 2 ? B.muted : lvl === 1 ? B.sun : B.text} weight={lvl === 2 ? 400 : 700} />}
        </g>
      </g>
    );
  });

  /* ───── lot składników ───── */
  const flights: ReactElement[] = [];
  if (flying) {
    const pairs: { from: Pt; to: Pt; n: NutId }[] = [];
    if (selProduct) for (const n of litNut) pairs.push({ from: prodCenter(selProduct.id), to: glyphAt(n), n });
    else if (selNut) for (const p of litProd) pairs.push({ from: prodCenter(p), to: glyphAt(selNut), n: selNut });
    else if (selRole) {
      const k = ROLES.findIndex((r) => r.id === selRole);
      for (const n of litNut) pairs.push({ from: glyphAt(n), to: [badgeX(k) + 20, badgeY + 34], n });
    }
    pairs.forEach((q, i) => {
      const delay = i * 0.12;
      const u = clamp((t - delay) / 0.9, 0, 1);
      if (u <= 0) return;
      const e = smooth(u);
      const x = lerp(q.from[0], q.to[0], e);
      const y = lerp(q.from[1], q.to[1], e) - Math.sin(e * Math.PI) * 30;
      const op = u < 1 ? 1 : clamp(1 - (t - delay - 0.9) / 0.4, 0, 1);
      if (op <= 0) return;
      flights.push(<NutGlyph key={`f${i}`} id={q.n} x={x} y={y} s={1.1} opacity={op} />);
    });
  }

  const title = view === "sniadanie" ? "Śniadanie rozłożone na składniki pokarmowe i ich role." : `Talerz Zdrowego Żywienia${myth === "brak" ? "" : `, mit: ${myth}`}.`;
  return (
    <SvgStage viewBox="0 0 640 660" role="img" aria-label={title}>
      {left}
      {rows}
      {badges}
      <g pointerEvents="none">{flights}</g>
    </SvgStage>
  );
}
