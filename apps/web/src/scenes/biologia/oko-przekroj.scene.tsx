/**
 * Przekrój oka z biegiem promieni (2D, SVG). Przedmiot (strzałka) stoi przed okiem; z jego czubka i podstawy
 * wychodzą po trzy promienie, które załamują się na rogówce i na soczewce i trafiają na siatkówkę. Scena pokazuje:
 *  - drogę światła: rogówka → źrenica w tęczówce → soczewka → ciało szkliste → siatkówka → nerw wzrokowy,
 *  - obraz odwrócony i pomniejszony (okienka „na siatkówce” i „tak widzisz”),
 *  - akomodację: suwak odległości przesuwa przedmiot, soczewka sama grubieje albo się spłaszcza (mięsień rzęskowy
 *    napina się albo rozluźnia) tak, żeby promienie spotkały się na siatkówce; po wyłączeniu akomodacji soczewka
 *    zostaje płaska i ostrość ucieka za siatkówkę,
 *  - źrenicę i fotoreceptory (panel „swiatlo”): suwak jasności zwęża / rozszerza źrenicę (wiązka promieni robi się
 *    węższa / szersza), a w powiększeniu siatkówki pracują czopki (jasno, barwy) albo pręciki (półmrok, bez barw),
 *  - wady wzroku: gałka za długa (krótkowzroczność), za krótka (dalekowzroczność) albo rogówka bardziej wypukła
 *    w pionie niż w poziomie (astygmatyzm) i okulary rozpraszające / skupiające / cylindryczne.
 *
 * Model optyczny (liczony, nie rysowany „na oko”) – przybliżenie przyosiowe w jednostkach rysunku:
 *   okulary (cienka soczewka, moc P_g) → rogówka (moc P_c, za nią ośrodek o n = 1,336) → soczewka (cienka,
 *   moc P_s zmienna) → siatkówka. Promień (y, s): na cienkiej soczewce s' = s − y·P, na rogówce n·s' = s − y·P_c,
 *   na soczewce w oku n·s' = n·s − y·P_s. Rogówka załamuje ok. 1,7 raza mocniej niż rozluźniona soczewka.
 *   Soczewka dobiera moc tak, żeby ostrość wypadła na siatkówce, ale tylko w zakresie P_min (rozluźniona,
 *   przedmiot 6 m) … P_max (o 12% więcej, niż potrzebuje zdrowe oko dla przedmiotu 25 cm). Moce okularów są
 *   wyliczone tak, żeby daleki przedmiot był ostry w oku z daną wadą przy rozluźnionej soczewce (cylindryczne –
 *   dla przedmiotu ok. 70 cm). Za ostry uznajemy obraz, gdy ostrość wypada najwyżej 4,5 jednostki od siatkówki.
 *   Astygmatyzm: rogówka w przekroju pionowym (narysowanym) załamuje o 12% mocniej niż w poziomym; soczewka
 *   ustawia ostrość dla kierunku poziomego, więc w pionie ostrość wypada przed siatkówką. Okienka rozmywają obraz
 *   osobno w pionie i w poziomie (tarcza z kresek pokazuje, które kierunki są ostre).
 * Umowności: odległości przed okiem są narysowane w dużym skrócie i w skali odwrotnej (1/odległość), tak żeby
 *   wysiłek akomodacji na rysunku odpowiadał prawdziwemu: od 25 cm do 1 m przedmiot przesuwa się wyraźnie,
 *   dalej – już niewiele, bo soczewka i tak jest prawie płaska. Zmiany kształtu soczewki są przerysowane.
 *
 * Elementy (id → YAML `parts`): "rogowka", "teczowka", "zrenica", "soczewka", "miesien-rzeskowy", "cialo-szkliste",
 *   "siatkowka", "plamka-zolta", "plamka-slepa", "nerw-wzrokowy", "przedmiot", "promienie", "okulary",
 *   "obraz" (okienko „na siatkówce”), "mozg" (okienko „tak widzisz”), "czopki", "preciki".
 * Stan (`controls` / `state` / `params`):
 *   odleglosc  (25–600, 300) – odległość przedmiotu od oka w cm,
 *   akomodacja (true)        – false: soczewka zostaje rozluźniona (płaska),
 *   jasnosc    (0–100, 50)   – oświetlenie: 0 prawie ciemno … 100 ostre słońce (źrenica 8 … 2 mm),
 *   wada       ("zdrowe" | "krotkowzrocznosc" | "dalekowzrocznosc" | "astygmatyzm"),
 *   okulary    ("brak" | "rozpraszajace" | "skupiajace" | "cylindryczne"),
 *   promienie  (true)        – rysuj promienie i obraz,
 *   panel      ("ostrosc" | "swiatlo") – co pokazuje dolna część: ostrość obrazu i soczewkę albo źrenicę
 *              i fotoreceptory.
 * Kolor promieni jak w scenach fizyki (`F.light`), przedmiot i ostry obraz – akcent portalu, nieostrość – `F.plus`.
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F } from "../fizyka/svg-wspolne";
import { useTween } from "../matematyka/wspolne-2d";
import { B, FONT, clamp, lerp, mix } from "./svg-wspolne";

/* ───── geometria rysunku ───── */
const W = 700;
const H = 650;
const AX = 190; // oś optyczna
const R = 132; // promień zdrowej gałki
const S = R / 112; // skala szczegółów oka
const XC = 358; // wierzchołek rogówki
const XF = XC + 10 * S; // przód twardówki (rogówka wystaje przed kulę)
const D1 = 52 * S; // rogówka → środek soczewki
const XL = XC + D1;
const XP = XC + 30 * S; // płaszczyzna źrenicy
const DG = 44 * S; // okulary → rogówka
const XG = XC - DG;
const HC = 54 * S; // połowa wysokości rogówki
const SAG = 24 * S; // strzałka rogówki
const HOBJ = 50; // połowa wysokości przedmiotu
const U_FAR = 318; // przedmiot 6 m (jednostki rysunku od rogówki)
const U_NEAR = 193; // przedmiot 25 cm
const D_NEAR = 25; // cm
const D_FAR = 600; // cm
const E_MYOPIA = 0.12; // gałka dłuższa o 12%
const E_HYPER = -0.15; // gałka krótsza o 15%
const K_ASTIG = 0.12; // rogówka w pionie mocniejsza o 12%
const SHARP = 4.5; // tolerancja ostrości (jednostki rysunku)
const FS = 27;

/* ───── model optyczny ───── */
const N = 1.336;
const L0 = 2 * R + 10 * S; // rogówka → siatkówka w zdrowym oku
const P_C = N / (0.85 * L0); // rogówka: ok. 1,7 × moc rozluźnionej soczewki
const eyeLen = (e: number) => 2 * R * (1 + e) + 10 * S;
/** skala odwrotna: 1/u na rysunku rośnie tak jak 1/d naprawdę (wysiłek akomodacji proporcjonalny) */
const K_INV = (1 / U_NEAR - 1 / U_FAR) / (1 / D_NEAR - 1 / D_FAR);
const uOf = (dCm: number) => 1 / (1 / U_FAR + K_INV * (1 / dCm - 1 / D_FAR));

interface Traced {
  yg: number;
  yc: number;
  yl: number;
  s: number;
}
/** promień z punktu (−u, yo) o nachyleniu s0; rogówka (moc pc) w x = 0 */
function trace(u: number, yo: number, s0: number, pg: number, pl: number, pc: number): Traced {
  const yg = yo + s0 * (u - DG);
  const s1 = s0 - yg * pg;
  const yc = yg + s1 * DG;
  const s2 = (s1 - yc * pc) / N;
  const yl = yc + s2 * D1;
  const s = s2 - (yl * pl) / N;
  return { yg, yc, yl, s };
}
/** moc soczewki, przy której punkt na osi w odległości u daje ostrość na siatkówce oka o długości len */
function needPl(u: number, len: number, pg: number, pc: number) {
  const r = trace(u, 0, 0.05, pg, 0, pc);
  return N * (r.s / r.yl + 1 / (len - D1));
}
/** gdzie (licząc od rogówki) skupia się wiązka z punktu na osi */
function focusX(u: number, pg: number, pl: number, pc: number) {
  const r = trace(u, 0, 0.05, pg, pl, pc);
  return D1 - r.yl / r.s;
}
function bisect(f: (m: number) => number) {
  let lo = -0.02;
  let hi = 0.02;
  for (let i = 0; i < 60; i++) {
    const m = (lo + hi) / 2;
    if (f(m) > 0) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}
const P_MIN = needPl(U_FAR, L0, 0, P_C);
const P_MAX = 1.12 * needPl(U_NEAR, L0, 0, P_C);
/** moc okularów, które przy rozluźnionej soczewce ustawiają daleki przedmiot na siatkówce oka o wydłużeniu e */
const glassesFor = (e: number) => bisect((m) => focusX(U_FAR, m, P_MIN, P_C) - eyeLen(e));
const PG_MINUS = glassesFor(E_MYOPIA);
const PG_PLUS = glassesFor(E_HYPER);
/** soczewka cylindryczna: działa tylko w pionie, znosi nadmiar mocy rogówki (dobrana dla przedmiotu ok. 70 cm) */
const PG_CYL = (() => {
  const u = uOf(70);
  const pl = needPl(u, L0, 0, P_C);
  return bisect((m) => focusX(u, m, pl, P_C * (1 + K_ASTIG)) - L0);
})();

const C_SCLERA = "#dcd9ea";
const C_CORNEA = "#9fd8ea";
const C_IRIS = "#5e9bd6";
const C_LENS = "#cfe9f7";
const C_RETINA = "#e39a6b";
const C_NERVE = "#e6d28a";
const C_MUSCLE = "#c9858f";
const C_CONE = B.pink;
const C_ROD = B.violet;
const C_SPIKE = "#ecc35a";
const INK = "#0d0c18";

const smooth01 = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};
const p = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;

function Txt({
  x,
  y,
  children,
  anchor = "start",
  size = FS,
  color = B.muted,
  weight = 400,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  color?: string;
  weight?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={color} fontWeight={weight} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

/** strzałka-przedmiot (albo jej obraz): od (x, y0) do (x, y1) */
function ArrowShape({ x, y0, y1, color, width = 5 }: { x: number; y0: number; y1: number; color: string; width?: number }) {
  const dir = Math.sign(y1 - y0) || -1;
  const hd = Math.min(16, Math.abs(y1 - y0) * 0.4);
  return (
    <g>
      <line x1={x} y1={y0} x2={x} y2={y1 - dir * hd * 0.6} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path d={`M${p(x, y1)} L${p(x - hd * 0.62, y1 - dir * hd)} L${p(x + hd * 0.62, y1 - dir * hd)} Z`} fill={color} />
    </g>
  );
}

/** tarcza z kresek (jak u okulisty): przy astygmatyzmie część kierunków jest ostra, część rozmyta */
function Dial({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g>
      {[0, 45, 90, 135].map((d) => {
        const a = (d * Math.PI) / 180;
        return <line key={d} x1={x - r * Math.cos(a)} y1={y - r * Math.sin(a)} x2={x + r * Math.cos(a)} y2={y + r * Math.sin(a)} stroke={color} strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  );
}

export default function OkoPrzekroj() {
  const scene = useScene();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const dCm = clamp(Number(useSceneValue<unknown>("odleglosc", 300)) || D_NEAR, D_NEAR, D_FAR);
  const jas = clamp(Number(useSceneValue<unknown>("jasnosc", 50)) || 0, 0, 100);
  const akom = useSceneValue<unknown>("akomodacja", true) !== false;
  const wada = String(useSceneValue<unknown>("wada", "zdrowe"));
  const okulary = String(useSceneValue<unknown>("okulary", "brak"));
  const showRays = useSceneValue<unknown>("promienie", true) !== false;
  const panel = String(useSceneValue<unknown>("panel", "ostrosc"));

  const eT = wada === "krotkowzrocznosc" ? E_MYOPIA : wada === "dalekowzrocznosc" ? E_HYPER : 0;
  const kT = wada === "astygmatyzm" ? K_ASTIG : 0;
  const pgST = okulary === "rozpraszajace" ? PG_MINUS : okulary === "skupiajace" ? PG_PLUS : 0;
  const pgCT = okulary === "cylindryczne" ? PG_CYL : 0;
  const uT = uOf(dCm);
  const [u, j, e, pgSRaw, pgCRaw, ak, kA] = useTween([uT, jas, eT, pgST * 1e4, pgCT * 1e4, akom ? 1 : 0, kT], 7, scene.motion > 0) as [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ];
  const pgH = pgSRaw / 1e4; // okulary w kierunku poziomym (tylko część sferyczna)
  const pgV = pgH + pgCRaw / 1e4; // w kierunku pionowym (narysowanym) – także cylinder
  const pcV = P_C * (1 + kA); // rogówka w przekroju pionowym

  /* ───── oko: kształt ───── */
  const len = eyeLen(e);
  const rx = R * (1 + e);
  const cx = XF + rx;
  const xRet = XC + len; // biegun tylny (plamka żółta)
  const yS = (x: number) => R * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
  const xJ = cx - rx * Math.sqrt(1 - (HC / R) ** 2); // styk rogówki z twardówką
  const ell = (deg: number, inset = 0): [number, number] => {
    const a = (deg * Math.PI) / 180;
    return [cx + (rx - inset) * Math.cos(a), AX + (R - inset) * Math.sin(a)];
  };

  /* ───── soczewka: moc i kształt (ostrość ustawiana dla kierunku poziomego) ───── */
  const need = needPl(u, len, pgH, P_C);
  const pl = lerp(P_MIN, clamp(need, P_MIN, P_MAX), ak);
  const acc = clamp((pl - P_MIN) / (P_MAX - P_MIN), 0, 1); // 0 płaska … 1 najbardziej wypukła
  const hl = (44 - 6 * acc) * S;
  const tf = (9 + 8 * acc) * S;
  const tb = (13 + 10 * acc) * S;

  /* ───── źrenica ───── */
  const pupilMm = 8 - (6 * j) / 100;
  const a = pupilMm * 3.5 * S; // promień otworu na rysunku

  /* ───── ostrość w obu kierunkach ───── */
  const deltaV = focusX(u, pgV, pl, pcV) - len; // < 0 przed siatkówką, > 0 za siatkówką
  const deltaH = focusX(u, pgH, pl, P_C) - len;
  const sharpV = Math.abs(deltaV) < SHARP;
  const sharpH = Math.abs(deltaH) < SHARP;
  const sharp = sharpV && sharpH;
  /** połowa plamki rozmycia na siatkówce dla punktu na osi (promienie skrajne przez źrenicę) */
  const spread = (pg: number, pc: number) => {
    const ys = [-0.8 * a, 0.8 * a].map((yp) => {
      const r0 = trace(u, 0, 0, pg, pl, pc);
      const r1 = trace(u, 0, 1, pg, pl, pc);
      const at = (r: Traced) => r.yc + ((r.yl - r.yc) * (XP - XC)) / D1;
      const s0 = (yp - at(r0)) / (at(r1) - at(r0));
      const r = trace(u, 0, s0, pg, pl, pc);
      return r.yl + r.s * (len - D1);
    });
    return Math.abs(ys[0]! - ys[1]!) / 2;
  };
  const blurV = spread(pgV, pcV);
  const blurH = spread(pgH, P_C);

  /* ───── promienie (przekrój pionowy) ───── */
  const glassesOn = Math.abs(pgV) > 1e-5 || Math.abs(pgH) > 1e-5;
  // astygmatyzm: rogówka w tym przekroju bardziej wypukła – wierzchołek wysuwa się do przodu (parabola jak na rysunku)
  const vX = XC - 2.5 * kA * SAG;
  const cornX = (y: number) => vX + (xJ - vX) * Math.min(1, (y / HC) ** 2);
  /** przecięcie promienia za soczewką z siatkówką (wewnętrzna elipsa) */
  const hitRetina = (yl: number, s: number): [number, number] => {
    const A = rx - 5;
    const Bq = R - 5;
    const x0 = XL - cx;
    const qa = 1 / (A * A) + (s * s) / (Bq * Bq);
    const qb = (2 * x0) / (A * A) + (2 * yl * s) / (Bq * Bq);
    const qc = (x0 * x0) / (A * A) + (yl * yl) / (Bq * Bq) - 1;
    const t = (-qb + Math.sqrt(Math.max(0, qb * qb - 4 * qa * qc))) / (2 * qa);
    return [XL + t, AX + yl + s * t];
  };
  /** nachylenie startowe promienia z punktu (−u, yo), który ma przejść przez źrenicę na wysokości yp */
  const slopeFor = (yo: number, yp: number) => {
    const at = (s0: number) => {
      const r = trace(u, yo, s0, pgV, pl, pcV);
      return r.yc + ((r.yl - r.yc) * (XP - XC)) / D1;
    };
    const y0 = at(0);
    const y1 = at(1);
    return (yp - y0) / (y1 - y0);
  };
  interface Ray {
    pts: string;
    tail: string | null;
    hit: [number, number];
  }
  const bundle = (yo: number) => {
    const rays: Ray[] = [];
    const tr = [-0.8 * a, 0, 0.8 * a].map((yp) => trace(u, yo, slopeFor(yo, yp), pgV, pl, pcV));
    // punkt ostrości tej wiązki: przecięcie promieni skrajnych
    const fxB = XL - (tr[0]!.yl - tr[2]!.yl) / (tr[0]!.s - tr[2]!.s);
    const fyB = AX + tr[0]!.yl + tr[0]!.s * (fxB - XL);
    for (const r of tr) {
      const hit = hitRetina(r.yl, r.s);
      const pts: string[] = [p(XC - u, AX + yo)];
      if (glassesOn) pts.push(p(XG, AX + r.yg));
      pts.push(p(cornX(r.yc), AX + r.yc), p(XL, AX + r.yl));
      if (fxB < hit[0] - 1) pts.push(p(fxB, fyB));
      pts.push(p(hit[0], hit[1]));
      // przedłużenie za siatkówkę (przerywane) – najwyżej 56 jednostek, żeby nie wychodziło poza rysunek
      const k = Math.min(1, 56 / Math.max(1e-6, fxB - hit[0]));
      const tailEnd = p(hit[0] + (fxB - hit[0]) * k, hit[1] + (fyB - hit[1]) * k);
      rays.push({ pts: pts.join(" "), tail: fxB > hit[0] + 1.5 ? `${p(hit[0], hit[1])} ${tailEnd}` : null, hit });
    }
    return { rays, focus: [fxB, fyB] as [number, number], chief: rays[1]!.hit };
  };
  // przedmiot: czubek nad osią (yo = −HOBJ), podstawa pod osią
  const tip = bundle(-HOBJ);
  const base = bundle(HOBJ);
  const imgH = Math.abs(tip.chief[1] - base.chief[1]); // wysokość obrazu na siatkówce
  const mag = imgH / (2 * HOBJ);

  /* ───── kształty ───── */
  const retina = (from: number, to: number) => {
    const out: string[] = [];
    for (let d = from; d <= to + 1e-6; d += 4) out.push(p(...ell(d, 5)));
    return out.join(" ");
  };
  const DISC = 28; // plamka ślepa: kąt od bieguna tylnego (w dół)
  const disc = ell(DISC, 4);
  const nerveEnd: [number, number] = [Math.min(W - 10, disc[0] + 40), disc[1] + 52];
  const mY = (74 - 8 * acc) * S; // mięsień rzęskowy: odległość od osi
  const lensPath = `M${p(XL, AX - hl)} Q${p(XL - 2 * tf, AX)} ${p(XL, AX + hl)} Q${p(XL + 2 * tb, AX)} ${p(XL, AX - hl)} Z`;
  const glassH = 78 * S;
  const gB = clamp(Math.abs(pgV) / Math.abs(PG_PLUS), 0, 1.2) * 9 * S; // wybrzuszenie / wcięcie szkła
  const gT = 9 * S;
  const glassPath =
    pgV > 0
      ? `M${p(XG, AX - glassH)} Q${p(XG - 2 * gB - gT, AX)} ${p(XG, AX + glassH)} Q${p(XG + 2 * gB + gT, AX)} ${p(XG, AX - glassH)} Z`
      : `M${p(XG - gT, AX - glassH)} L${p(XG + gT, AX - glassH)} Q${p(XG + gT - 1.6 * gB, AX)} ${p(XG + gT, AX + glassH)} L${p(XG - gT, AX + glassH)} Q${p(XG - gT + 1.6 * gB, AX)} ${p(XG - gT, AX - glassH)} Z`;

  const xo = XC - u;
  const dTxt = `${Math.round(dCm / 5) * 5} cm`;
  const dTxtM = dCm >= 100 ? `${(Math.round(dCm / 10) / 10).toLocaleString("pl-PL")} m` : dTxt;

  /* ───── słowa ───── */
  const lensWord = acc < 0.12 ? "płaska" : acc < 0.45 ? "lekko wypukła" : acc < 0.85 ? "wypukła" : "mocno wypukła";
  const muscleWord = acc < 0.12 ? "rozluźniony" : acc < 0.55 ? "lekko napięty" : acc < 0.97 ? "napięty" : "napięty do granic";
  const where = (d: number, ok: boolean) => (ok ? "na siatkówce" : d < 0 ? "przed siatkówką" : "za siatkówką");
  const verdict = sharp
    ? { a: "Obraz ostry –", b: "promienie spotykają się na siatkówce.", c: "", col: B.accent }
    : sharpV !== sharpH || Math.sign(deltaV) !== Math.sign(deltaH)
      ? { a: "Obraz zniekształcony –", b: `pionowo ostrość wypada ${where(deltaV, sharpV)},`, c: `a poziomo – ${where(deltaH, sharpH)}.`, col: F.plus }
      : deltaV < 0
        ? { a: "Obraz nieostry –", b: "promienie spotykają się przed siatkówką.", c: "", col: F.plus }
        : { a: "Obraz nieostry –", b: "promienie spotkałyby się za siatkówką.", c: "", col: F.plus };
  const eyeWord =
    wada === "krotkowzrocznosc"
      ? "oko krótkowzroczne: gałka za długa"
      : wada === "dalekowzrocznosc"
        ? "oko dalekowzroczne: gałka za krótka"
        : wada === "astygmatyzm"
          ? "astygmatyzm: rogówka bardziej wypukła w pionie"
          : "";
  const glassWord =
    okulary === "rozpraszajace"
      ? "okulary: soczewki rozpraszające"
      : okulary === "skupiajace"
        ? "okulary: soczewki skupiające"
        : okulary === "cylindryczne"
          ? "okulary: soczewki cylindryczne"
          : "";
  const astigView = wada === "astygmatyzm" || okulary === "cylindryczne";

  const cone = smooth01((j - 20) / 35);
  const rod = 1 - smooth01((j - 45) / 35);
  const lightWord = j < 15 ? "prawie ciemno" : j < 40 ? "półmrok" : j < 72 ? "jasny pokój" : "ostre słońce";
  const coneWord = cone >= 0.6 ? "pracują – barwy i szczegóły" : cone >= 0.2 ? "pracują słabo – barwy bledną" : "za mało światła – nie pracują";
  const rodWord = rod >= 0.6 ? "pracują – kształty bez barw" : rod >= 0.2 ? "pracują coraz słabiej" : "w jasnym świetle odpoczywają";
  const pupilTxt = `${(Math.round(pupilMm * 2) / 2).toLocaleString("pl-PL")} mm`;

  /* ───── okienka (rozmycie osobno w poziomie i w pionie) ───── */
  const sdX = clamp(blurH * 2.2, 0, 12);
  const sdY = clamp(blurV * 2.2, 0, 12);
  const blurred = sdX > 0.3 || sdY > 0.3;
  const BOX_Y = 392;
  const BOX_H = 130;
  const BOX_CY = BOX_Y + BOX_H / 2;
  const boxContent = (bx: number, inverted: boolean) => {
    const half = clamp(mag * 80, 14, 52);
    const mx = astigView ? bx + 58 : bx + 95;
    return (
      <g filter={blurred ? `url(#blur-${uid})` : undefined}>
        <ArrowShape x={mx} y0={inverted ? BOX_CY - half : BOX_CY + half} y1={inverted ? BOX_CY + half : BOX_CY - half} color={B.accent} width={6} />
        {astigView && <Dial x={bx + 134} y={BOX_CY} r={34} color={B.accent} />}
      </g>
    );
  };
  // koszulki: barwa zależy od pracy czopków, jasność od światła
  const shirt = (c: string) => {
    const g = mix("#3b3a48", "#8d8c9c", clamp(rod * 0.6 + j / 160, 0, 1));
    const lit = mix("#000000", c, clamp(0.35 + j / 110, 0, 1));
    return mix(g, lit, cone);
  };

  const rayW = 2.2;
  const label = `Przekrój oka. Przedmiot ${dTxt} od oka. Soczewka ${lensWord}, mięsień rzęskowy ${muscleWord}. ${verdict.a} ${verdict.b} ${verdict.c} Źrenica ${pupilTxt}.${eyeWord ? ` ${eyeWord}.` : ""}${glassWord ? ` ${glassWord}.` : ""}`;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <defs>
        <filter id={`blur-${uid}`} x="-60%" y="-40%" width="220%" height="180%">
          <feGaussianBlur stdDeviation={`${sdX.toFixed(2)} ${sdY.toFixed(2)}`} />
        </filter>
      </defs>

      {/* opis oka i okularów */}
      <g pointerEvents="none">
        {eyeWord && (
          <Txt x={16} y={32} size={24} color={B.text}>
            {eyeWord}
          </Txt>
        )}
        {glassWord && (
          <Txt x={16} y={eyeWord ? 62 : 32} size={24} color={B.muted}>
            {glassWord}
          </Txt>
        )}
      </g>

      {/* oś optyczna */}
      <line x1={8} x2={xRet + 4} y1={AX} y2={AX} stroke={B.line} strokeWidth={1.5} strokeDasharray="6 8" pointerEvents="none" />

      {/* ───── ciało szkliste (wnętrze gałki) ───── */}
      <SvgPart id="cialo-szkliste" anchor={[cx + 14, AX - 70]}>
        <ellipse cx={cx} cy={AX} rx={rx - 3} ry={R - 3} fill="rgba(160,210,235,0.07)" />
      </SvgPart>

      {/* ───── twardówka (osłona) ───── */}
      <path
        d={`M${p(xJ, AX - HC)} A${rx.toFixed(1)},${R} 0 1 1 ${p(xJ, AX + HC)}`}
        fill="none"
        stroke={C_SCLERA}
        strokeWidth={6}
        strokeLinecap="round"
        opacity={0.85}
        pointerEvents="none"
      />

      {/* ───── nerw wzrokowy ───── */}
      <SvgPart id="nerw-wzrokowy" anchor={[nerveEnd[0] - 30, nerveEnd[1] + 16]}>
        <line x1={disc[0]} y1={disc[1]} x2={nerveEnd[0]} y2={nerveEnd[1]} stroke={C_NERVE} strokeWidth={22} strokeLinecap="butt" opacity={0.85} />
        <line x1={disc[0]} y1={disc[1]} x2={nerveEnd[0]} y2={nerveEnd[1]} stroke={INK} strokeWidth={1.5} strokeDasharray="3 7" opacity={0.5} />
      </SvgPart>

      {/* ───── siatkówka ───── */}
      <SvgPart id="siatkowka" anchor={ell(-58, 26)}>
        <polyline points={retina(-124, DISC - 6)} fill="none" stroke={C_RETINA} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={retina(DISC + 6, 124)} fill="none" stroke={C_RETINA} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </SvgPart>
      <SvgPart id="plamka-slepa" anchor={ell(DISC + 26, 30)}>
        <circle cx={disc[0]} cy={disc[1]} r={11} fill={C_NERVE} stroke={INK} strokeWidth={1.5} />
      </SvgPart>
      <SvgPart id="plamka-zolta" anchor={[xRet - 34, AX - 34]}>
        <circle cx={xRet - 5} cy={AX} r={8} fill={B.sun} stroke={INK} strokeWidth={1.5} />
      </SvgPart>

      {/* ───── mięsień rzęskowy i więzadełka ───── */}
      <SvgPart id="miesien-rzeskowy" anchor={[XL + 34, AX + mY + 30]}>
        {[-1, 1].map((sg) => (
          <g key={sg}>
            <line x1={XL + 6} y1={AX + sg * (mY + 9)} x2={XL + 6} y2={AX + sg * (yS(XL + 6) - 2)} stroke={C_MUSCLE} strokeWidth={6} opacity={0.6} />
            <path
              d={`M${p(XL + 4, AX + sg * (mY - 12))} Q${p(XL + 4 - 9 * acc, AX + sg * ((mY - 12 + hl) / 2))} ${p(XL + 1, AX + sg * hl)}`}
              fill="none"
              stroke={C_SCLERA}
              strokeWidth={1.8}
              opacity={0.7}
            />
            <ellipse cx={XL + 6} cy={AX + sg * mY} rx={13} ry={14} fill={mix("#8a6a78", C_MUSCLE, 0.4 + 0.6 * acc)} stroke={INK} strokeWidth={1.2} />
          </g>
        ))}
      </SvgPart>

      {/* ───── tęczówka i źrenica ───── */}
      <SvgPart id="teczowka" anchor={[XP - 6, AX - 100]}>
        {[-1, 1].map((sg) => (
          <line key={sg} x1={XP} y1={AX + sg * a} x2={XP + 3} y2={AX + sg * (yS(XP + 3) - 3)} stroke={C_IRIS} strokeWidth={9} strokeLinecap="round" />
        ))}
      </SvgPart>
      <SvgPart id="zrenica" anchor={[XP - 24, AX + 70]}>
        <line x1={XP} y1={AX - a} x2={XP} y2={AX + a} stroke={B.text} strokeWidth={1.5} strokeDasharray="3 5" opacity={0.6} />
        <rect x={XP - 10} y={AX - a} width={20} height={2 * a} fill="transparent" />
      </SvgPart>

      {/* ───── soczewka ───── */}
      <SvgPart id="soczewka" anchor={[XL + 30, AX - 36]}>
        <path d={lensPath} fill={C_LENS} fillOpacity={0.32} stroke={C_LENS} strokeWidth={2.5} strokeLinejoin="round" />
      </SvgPart>

      {/* ───── rogówka ───── */}
      <SvgPart id="rogowka" anchor={[XC - 22, AX + 106]}>
        <path d={`M${p(xJ, AX - HC)} Q${p(2 * vX - xJ, AX)} ${p(xJ, AX + HC)}`} fill="rgba(159,216,234,0.10)" stroke={C_CORNEA} strokeWidth={5} strokeLinecap="round" />
      </SvgPart>

      {/* ───── okulary ───── */}
      {glassesOn && (
        <SvgPart id="okulary" anchor={[XG, AX - glassH - 24]}>
          <path d={glassPath} fill="rgba(207,233,247,0.22)" stroke={C_LENS} strokeWidth={2.5} strokeLinejoin="round" />
        </SvgPart>
      )}

      {/* ───── promienie ───── */}
      {showRays && (
        <SvgPart id="promienie" anchor={[Math.max(40, xo + (XG - xo) * 0.5), AX - 86]}>
          {[base, tip].map((b, bi) => (
            <g key={bi} opacity={bi === 0 ? 0.5 : 1}>
              {b.rays.map((r, i) => (
                <g key={i}>
                  <polyline points={r.pts} fill="none" stroke={F.light} strokeWidth={rayW} strokeLinejoin="round" strokeLinecap="round" />
                  {r.tail && <polyline points={r.tail} fill="none" stroke={F.light} strokeWidth={1.6} strokeDasharray="4 6" opacity={0.7} />}
                </g>
              ))}
            </g>
          ))}
          {/* punkty, w których zbiegają się wiązki */}
          {[base, tip].map((b, bi) =>
            b.focus[0] < xRet + 58 ? <circle key={bi} cx={b.focus[0]} cy={b.focus[1]} r={5} fill={sharpV ? B.accent : F.plus} stroke={INK} strokeWidth={1.5} /> : null,
          )}
          {/* obraz na siatkówce: odwrócona strzałka (tym grubsza i bledsza, im mniej ostry) */}
          <g opacity={1 / (1 + blurV / 5)}>
            <line x1={base.chief[0] - 10} y1={base.chief[1]} x2={tip.chief[0] - 10} y2={tip.chief[1]} stroke={B.accent} strokeWidth={4 + blurV * 1.2} strokeLinecap="round" />
            <circle cx={tip.chief[0] - 10} cy={tip.chief[1]} r={5 + blurV * 0.6} fill={B.accent} />
          </g>
        </SvgPart>
      )}

      {/* ───── przedmiot ───── */}
      <SvgPart id="przedmiot" anchor={[clamp(xo, 30, W), AX - HOBJ - 30]}>
        <ArrowShape x={xo} y0={AX + HOBJ} y1={AX - HOBJ} color={B.accent} />
        <Txt x={clamp(xo, 40, W)} y={AX + HOBJ + 34} anchor="middle" color={B.text} weight={600}>
          {dTxtM}
        </Txt>
      </SvgPart>

      {/* ═════ dolna część ═════ */}
      {panel !== "swiatlo" ? (
        <>
          <SvgPart id="obraz" anchor={[196, BOX_Y + 22]}>
            <Txt x={20} y={BOX_Y - 14}>
              na siatkówce
            </Txt>
            <rect x={20} y={BOX_Y} width={190} height={BOX_H} rx={16} fill={B.panel} stroke={B.line} />
            {showRays && boxContent(20, true)}
          </SvgPart>
          <SvgPart id="mozg" anchor={[404, BOX_Y + 22]}>
            <Txt x={228} y={BOX_Y - 14}>
              tak widzisz
            </Txt>
            <rect x={228} y={BOX_Y} width={190} height={BOX_H} rx={16} fill={B.panel} stroke={B.line} />
            {showRays && boxContent(228, false)}
          </SvgPart>
          <g pointerEvents="none">
            <Txt x={440} y={BOX_Y - 14}>
              soczewka
            </Txt>
            <Txt x={440} y={BOX_Y + 22} color={B.text} weight={700}>
              {lensWord}
            </Txt>
            <Txt x={440} y={BOX_Y + 70}>
              mięsień rzęskowy
            </Txt>
            <rect x={440} y={BOX_Y + 84} width={240} height={14} rx={7} fill={B.line} />
            <rect x={440} y={BOX_Y + 84} width={Math.max(14, 240 * acc)} height={14} rx={7} fill={C_MUSCLE} />
            <Txt x={440} y={BOX_Y + 128} color={B.text} weight={700}>
              {muscleWord}
            </Txt>
          </g>
          {showRays && (
            <g pointerEvents="none">
              <Txt x={20} y={572} color={verdict.col} weight={700}>
                {verdict.a}
              </Txt>
              <Txt x={20} y={606} color={B.text}>
                {verdict.b}
              </Txt>
              {verdict.c && (
                <Txt x={20} y={640} color={B.text}>
                  {verdict.c}
                </Txt>
              )}
            </g>
          )}
        </>
      ) : (
        <>
          {/* oko z przodu: tęczówka i źrenica */}
          <SvgPart id="teczowka">
            <Txt x={20} y={BOX_Y - 14}>
              oko z przodu
            </Txt>
            <path d={`M20,${BOX_CY} Q110,${BOX_CY - 84} 200,${BOX_CY} Q110,${BOX_CY + 84} 20,${BOX_CY} Z`} fill="#e9e7f2" stroke={B.line} strokeWidth={2} />
            <circle cx={110} cy={BOX_CY} r={46} fill={C_IRIS} stroke={INK} strokeWidth={1.5} />
            {Array.from({ length: 16 }, (_, i) => {
              const an = (i / 16) * Math.PI * 2;
              return (
                <line
                  key={i}
                  x1={110 + Math.cos(an) * (pupilMm * 4.6 + 3)}
                  y1={BOX_CY + Math.sin(an) * (pupilMm * 4.6 + 3)}
                  x2={110 + Math.cos(an) * 43}
                  y2={BOX_CY + Math.sin(an) * 43}
                  stroke={INK}
                  strokeWidth={1.2}
                  opacity={0.35}
                />
              );
            })}
          </SvgPart>
          <SvgPart id="zrenica">
            <circle cx={110} cy={BOX_CY} r={pupilMm * 4.6} fill={INK} />
            <circle cx={110 - pupilMm * 1.4} cy={BOX_CY - pupilMm * 1.4} r={Math.max(2, pupilMm * 0.6)} fill="#ffffff" opacity={0.5} />
          </SvgPart>

          {/* powiększenie siatkówki: pręciki (długie, wąskie) i czopki (krótsze, stożkowate) */}
          <g pointerEvents="none">
            <Txt x={228} y={BOX_Y - 14}>
              siatkówka z bliska
            </Txt>
            <rect x={228} y={BOX_Y} width={236} height={BOX_H} rx={16} fill={B.panel} stroke={B.line} />
            <line x1={240} x2={452} y1={BOX_Y + 108} y2={BOX_Y + 108} stroke={C_RETINA} strokeWidth={5} strokeLinecap="round" />
          </g>
          <SvgPart id="preciki" anchor={[248, BOX_Y + 18]}>
            {[0, 1, 3, 4, 6, 7, 9, 10].map((i) => {
              const x = 250 + i * 19.4;
              return (
                <g key={i}>
                  <rect x={x - 5} y={BOX_Y + 16} width={10} height={88} rx={5} fill={mix("#3a3550", C_ROD, 0.25 + 0.75 * rod)} stroke={INK} strokeWidth={1} />
                  {rod > 0.5 && <circle cx={x} cy={BOX_Y + 119} r={3.5} fill={C_SPIKE} />}
                </g>
              );
            })}
          </SvgPart>
          <SvgPart id="czopki" anchor={[446, BOX_Y + 18]}>
            {[2, 5, 8].map((i) => {
              const x = 250 + i * 19.4;
              const t = BOX_Y + 38;
              const m = BOX_Y + 72;
              const b = BOX_Y + 104;
              return (
                <g key={i}>
                  <path d={`M${p(x, t)} L${p(x + 8, m)} L${p(x + 8, b)} L${p(x - 8, b)} L${p(x - 8, m)} Z`} fill={mix("#3a3550", C_CONE, 0.25 + 0.75 * cone)} stroke={INK} strokeWidth={1} strokeLinejoin="round" />
                  {cone > 0.5 && <circle cx={x} cy={BOX_Y + 119} r={3.5} fill={C_SPIKE} />}
                </g>
              );
            })}
          </SvgPart>

          {/* tak widzisz: trzy koszulki */}
          <SvgPart id="mozg" anchor={[662, BOX_Y + 22]}>
            <Txt x={482} y={BOX_Y - 14}>
              tak widzisz
            </Txt>
            <rect x={482} y={BOX_Y} width={198} height={BOX_H} rx={16} fill={mix("#07060d", "#2a2940", j / 100)} stroke={B.line} />
            {["#e2504c", "#3fae5a", "#3f7fe0"].map((c, i) => {
              const sx = 520 + i * 61;
              const y0 = BOX_CY - 30;
              return (
                <path
                  key={c}
                  d={`M${sx - 14},${y0} L${sx - 26},${y0 + 10} L${sx - 19},${y0 + 24} L${sx - 13},${y0 + 19} L${sx - 13},${y0 + 60} L${sx + 13},${y0 + 60} L${sx + 13},${y0 + 19} L${sx + 19},${y0 + 24} L${sx + 26},${y0 + 10} L${sx + 14},${y0} Q${sx},${y0 + 10} ${sx - 14},${y0} Z`}
                  fill={shirt(c)}
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth={1}
                  strokeLinejoin="round"
                />
              );
            })}
          </SvgPart>

          <g pointerEvents="none">
            <Txt x={20} y={572} color={B.text} weight={700}>
              {`${lightWord} · źrenica ${pupilTxt}`}
            </Txt>
            <rect x={20} y={588} width={14} height={20} rx={3} fill={C_CONE} />
            <Txt x={44} y={606} color={B.text}>
              {`czopki: ${coneWord}`}
            </Txt>
            <rect x={23} y={622} width={8} height={22} rx={4} fill={C_ROD} />
            <Txt x={44} y={640} color={B.text}>
              {`pręciki: ${rodWord}`}
            </Txt>
          </g>
        </>
      )}
    </SvgStage>
  );
}
