/**
 * Rozwinięcie okręgu i koła (SVG, kl. VIII): skąd się biorą wzory L = 2πr = πd i P = πr² – i jak liczyć z nimi w praktyce.
 *
 * Tryby (`tryb`):
 *  "toczenie"   – przedmiot (`przedmiot`: moneta | nakretka | talerz | rower; inna wartość – okrąg o średnicy `d`, `jedn`)
 *                 toczy się bez poślizgu po prostej. Kredowa kropka startuje w punkcie styku; po jednym pełnym obrocie
 *                 znów dotyka ziemi, a obwód „odbija się” na prostej jako odcinek długości L = πd. `srednice`: pod prostą
 *                 trzy średnice d i reszta ≈ 0,14 d (π ≈ 3,14). `obrot` (0–360°) – ustawienie bez przycisku; przycisk
 *                 „Tocz” (z pauzą) toczy od 0 do pełnego obrotu.
 *  "wycinek"    – koło o promieniu `r` (`jedn`) i wycinek o kącie `alfa` (przeciągany uchwyt, co 15°): α : 360° jako
 *                 ułamek, koło podzielone kreskami na tyle równych części, ile ma mianownik. `pokaz`: "luk" (długość łuku
 *                 l = α/360° · 2πr), "pole" (pole wycinka α/360° · πr²) albo "oba". `obwod`: obwód wycinka = łuk + 2r.
 *  "rozcinanie" – koło pocięte na `n` = 8, 16, 32, 64 równych wycinków; `uloz` (też przycisk w scenie) przekłada je na
 *                 zmianę w „prawie prostokąt”: górna połowa koła skórką do góry, dolna skórką w dół, ząbki w ząbki.
 *                 Szerokość N · r · sin(180°/N) i wysokość r · cos(180°/N) liczone z modelu – dążą do πr i r.
 *  "pierscien"  – koło o promieniu `R` z wyciętym kołem o promieniu `r` (ten sam środek): πR² − πr². `wytnij` wysuwa
 *                 małe koło na bok, `pulapka` dokłada koło o promieniu R − r: π(R − r)² to nie pole pierścienia.
 *  "rower"      – koło roweru o średnicy `d` (m, domyślnie 0,7) jedzie `n` pełnych obrotów (przycisk „Jedź” z pauzą);
 *                 droga odmierzana na pasku: s = n · L. `trasa` (m) – zadanie odwrotne: n = trasa : L.
 *  "pizza"      – jedna pizza 40 cm kontra dwie po 26 cm w tej samej skali; `miara`: "srednice" (złudna intuicja),
 *                 "pole", "rant" (obwód), "skala" (pizza 20 cm i `k` razy większa: obwód × k, pole × k²).
 *  "bieznia"    – bieżnia z lekcji: dwie proste po 84,4 m, łuki toru 1 o promieniu 36,8 m, tory co 1,2 m (na rysunku
 *                 tory są 3 razy szersze niż w skali); `tor` (1–8): promień i przesunięcie startu 2π · (k − 1) · 1,2 m;
 *                 przycisk „Start” (z pauzą) – biegacze z toru 1 i toru k biegną 400 m tym samym tempem i razem mijają metę.
 *  Każdy tryb: `wynik` (domyślnie true) – false zakrywa wyniki znakiem „?” (pytanie w powtórce, odpowiedź w kolejnym kroku).
 *
 * Elementy (id → YAML `parts`):
 *  toczenie:   "kolo", "srednica", "obwod", "kreda", "srednice", "wynik";
 *  wycinek:    "kolo", "wycinek", "luk", "promien", "uchwyt", "wynik";
 *  rozcinanie: "kawalki", "skorka", "promien", "wynik";
 *  pierscien:  "duze-kolo", "male-kolo", "pierscien", "pulapka", "wynik";
 *  rower:      "kolo-roweru", "droga", "pasek", "wynik";
 *  pizza:      "pizza-a", "pizza-b", "porownanie", "wynik";
 *  bieznia:    "proste", "luki", "tor-k", "starty", "meta", "wynik".
 * Stan (`params` / `state` / `controls`): tryb, wynik; przedmiot, d, jedn, srednice, obrot (toczenie);
 *  r, jedn, alfa, pokaz, obwod (wycinek); n, uloz (rozcinanie); R, r, jedn, wytnij, pulapka (pierscien);
 *  d, n, trasa (rower); miara, k (pizza); tor (bieznia).
 * Przybliżenia jak w lekcjach: π ≈ 3,14 w rachunkach na liczbach (bieżnia – klawisz π, jak w lekcji).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { arcPath, clamp, dirDeg, polar, rad, sectorPath, useSmooth, useSvgDrag, type Pt } from "./kat-obrot-wspolne";
import { smoothstep, useTween } from "./wspolne-2d";
import {
  FS,
  Guzik,
  Linie,
  Naglowek,
  Napis,
  Ramka,
  fix,
  napisGuzika,
  obrotow,
  piText,
  q,
  qDec,
  qMul,
  qText,
  qVal,
  szer,
  usePlay,
  type Linia,
} from "./rozwiniecie-okregu-i-kola-wspolne";

const H = 440;
const M = 16;
const PI314 = 3.14;
const UKRYTE = "?";
/** tło sceny – do „dziur” i przerw między kawałkami */
const TLO = "#08081a";

type SvgRef = { current: SVGSVGElement | null };
interface ModeProps {
  W: number;
  wynik: boolean;
  anim: boolean;
  svg: SvgRef;
}

/** Przycisk w prawym górnym rogu sceny. */
function Przycisk({ W, label, onClick, w = 132 }: { W: number; label: string; onClick: () => void; w?: number }) {
  return <Guzik x={W - M - w} y={10} w={w} h={50} fs={17} label={label} onClick={onClick} />;
}

/* ═════════════════════════════ 1. toczenie ═════════════════════════════ */

const PRZEDMIOTY: Record<string, { nazwa: string; d: number; jedn: string }> = {
  moneta: { nazwa: "Moneta 5 zł", d: 2.4, jedn: "cm" },
  nakretka: { nazwa: "Nakrętka słoika", d: 8, jedn: "cm" },
  talerz: { nazwa: "Talerz", d: 26, jedn: "cm" },
  rower: { nazwa: "Koło roweru", d: 0.7, jedn: "m" },
};
const T_TOCZ = 4; // s – jeden pełny obrót po kliknięciu „Tocz”

function Toczenie({ W, wynik, anim }: ModeProps) {
  const scene = useScene();
  const klucz = String(useSceneValue("przedmiot", "moneta"));
  const dP = Number(useSceneValue("d", 10));
  const jP = String(useSceneValue("jedn", "cm"));
  const pr = PRZEDMIOTY[klucz] ?? { nazwa: "Okrąg", d: dP > 0 ? dP : 10, jedn: jP };
  const srednice = Boolean(useSceneValue("srednice", false));
  const obrot = clamp(Number(useSceneValue("obrot", 0)) || 0, 0, 360);
  const obrotS = useSmooth(obrot, 3.2, anim);
  const play = usePlay(`${scene.step}|${klucz}|${pr.d}|${obrot}`, T_TOCZ, anim);
  const deg = play.faza === "idle" ? obrotS : (play.t / T_TOCZ) * 360;

  // układ: cały obrót (2πR) i koło na obu końcach muszą się zmieścić w szerokości kadru
  const R = Math.min(100, (W - 2 * M) / (2 * Math.PI + 2));
  const blok = 2 * R + 8 + 44 + 12 + (4 * 23 + 14);
  const yA = 64 + Math.max(0, (H - 64 - blok) / 2) + 2 * R + 8;
  const x0 = M + R + Math.max(0, (W - 2 * M - R * (2 * Math.PI + 2)) / 2);
  const th = rad(deg);
  const C: Pt = { x: x0 + R * th, y: yA - R };
  const kreda = polar(C, R, -90 - deg);
  const naprzeciw = polar(C, R, 90 - deg);
  // podpis „d”: w połowie górnego promienia średnicy, odsunięty prostopadle o 14 j.
  const ux = (naprzeciw.x - C.x) / R;
  const uy = (naprzeciw.y - C.y) / R;
  const lbl = { x: C.x + ux * R * 0.5 - uy * 14, y: C.y + uy * R * 0.5 + ux * 14 };

  // ślad kropki (cykloida)
  const slad = useMemo(() => {
    const pts: string[] = [];
    for (let f = 0; f <= th + 1e-6; f += 0.06) pts.push(`${(x0 + R * (f - Math.sin(f))).toFixed(1)},${(yA - R * (1 - Math.cos(f))).toFixed(1)}`);
    pts.push(`${kreda.x.toFixed(1)},${kreda.y.toFixed(1)}`);
    return pts.join(" ");
  }, [th, x0, yA, R, kreda.x, kreda.y]);

  const d = pr.d;
  const dig = d < 1 ? 3 : 2;
  const L314 = PI314 * d;
  const uu = (v: number) => `${liczba(v, dig)} ${pr.jedn}`;
  const frac = q(Math.round(deg), 360);
  const pelny = deg >= 359.5;
  const ruch = play.faza === "run" || play.faza === "pause";

  const lines: Linia[] = [];
  if (pelny) lines.push({ t: "1 pełny obrót: droga = obwód L", c: P.accent, b: true });
  else if (deg > 0.5 && ruch) lines.push({ t: `droga ≈ ${uu((L314 * deg) / 360)}`, c: P.accent, b: true });
  else if (deg > 0.5) {
    lines.push({ t: `obrót o ${Math.round(deg)}° = ${qText(frac)} obrotu`, c: P.accent, b: true });
    lines.push({ t: `droga = ${qText(frac)} · L ≈ ${wynik ? uu((L314 * deg) / 360) : UKRYTE}`, c: P.accent });
  } else lines.push({ t: "kropka w punkcie styku z ziemią", c: P.muted });
  lines.push({ t: `L = π · d = ${wynik ? `${piText(qDec(d))} ${pr.jedn} ≈ ${uu(L314)}` : UKRYTE}`, c: P.text });
  if (srednice) lines.push({ t: wynik ? `L : d ≈ ${liczba(L314, dig)} : ${liczba(d, 2)} ≈ 3,14` : `L : d ≈ ${UKRYTE}`, c: P.x });

  const xEnd = x0 + 2 * Math.PI * R;
  const yBar = yA + 14;

  return (
    <g>
      <Naglowek x={M} y={28} tytul={pr.nazwa} pod={`d = ${liczba(d, 2)} ${pr.jedn}`} podKolor={P.x} />
      <Przycisk W={W} label={napisGuzika(play.faza, "Tocz", "Jeszcze raz")} onClick={play.toggle} />

      {/* ziemia */}
      <line x1={M - 6} y1={yA} x2={W - M + 6} y2={yA} stroke={P.line} strokeWidth={2} />
      <line x1={x0} y1={yA - 7} x2={x0} y2={yA + 7} stroke={P.muted} strokeWidth={2} />

      <SvgPart id="kolo" anchor={[C.x - R * 0.55, C.y - R * 0.45]}>
        <circle cx={C.x} cy={C.y} r={R} fill={P.y} fillOpacity={0.16} />
        <circle cx={C.x} cy={C.y} r={R * 0.08} fill={P.muted} />
      </SvgPart>

      <SvgPart id="obwod" anchor={[(x0 + C.x) / 2 + 1, yA - 1]}>
        {/* to, co już się „odbiło” na ziemi */}
        {deg > 0.3 && <line x1={x0} y1={yA} x2={C.x} y2={yA} stroke={P.accent} strokeWidth={5} strokeLinecap="round" />}
        {/* brzeg koła: jeszcze nie odbity – pełny, już odbity – przerywany */}
        <path d={arcPath(C, R, -90, 360 - deg)} fill="none" stroke={P.accent} strokeWidth={4} />
        {deg > 0.3 && <path d={arcPath(C, R, -90 - deg, deg)} fill="none" stroke={P.accent} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="5 5" />}
      </SvgPart>

      <SvgPart id="srednica" anchor={[naprzeciw.x, naprzeciw.y]}>
        <line x1={kreda.x} y1={kreda.y} x2={naprzeciw.x} y2={naprzeciw.y} stroke={P.x} strokeWidth={3} strokeLinecap="round" />
        <Napis x={lbl.x} y={lbl.y + 5} t="d" c={P.x} b />
      </SvgPart>

      <SvgPart id="kreda" anchor={[kreda.x, kreda.y]}>
        {deg > 1 && <polyline points={slad} fill="none" stroke={P.text} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="2 4" />}
        <circle cx={kreda.x} cy={kreda.y} r={6.5} fill={P.text} stroke={TLO} strokeWidth={2} />
      </SvgPart>

      {srednice && (
        <SvgPart id="srednice" anchor={[x0 + R, yBar]}>
          {[0, 1, 2].map((k) => {
            const a = x0 + 2 * R * k;
            const b = a + 2 * R;
            return (
              <g key={k}>
                <line x1={a + 1.5} y1={yBar} x2={b - 1.5} y2={yBar} stroke={P.x} strokeWidth={5} strokeLinecap="butt" />
                <line x1={b} y1={yBar - 6} x2={b} y2={yBar + 6} stroke={P.x} strokeWidth={1.5} />
                <Napis x={(a + b) / 2} y={yBar + 21} t="d" c={P.x} b />
              </g>
            );
          })}
          <line x1={x0} y1={yBar - 6} x2={x0} y2={yBar + 6} stroke={P.x} strokeWidth={1.5} />
          <line x1={x0 + 6 * R + 1.5} y1={yBar} x2={xEnd} y2={yBar} stroke={P.accent} strokeWidth={5} />
          <Napis x={Math.min(W - M, xEnd + R)} y={yBar + 21} t={wynik ? "+ ≈ 0,14 d" : "+ ?"} c={P.accent} anchor="end" fs={FS.small} />
        </SvgPart>
      )}

      <SvgPart id="wynik" anchor={[W - M - 14, yA + 58]}>
        <Ramka x={M} y={yA + 44} w={Math.min(W - 2 * M, 470)} lines={lines} />
      </SvgPart>
    </g>
  );
}

/* ═════════════════════════════ 2. wycinek i łuk ═════════════════════════════ */

function Wycinek({ W, wynik, anim, svg }: ModeProps) {
  const scene = useScene();
  const r = Number(useSceneValue("r", 12)) || 12;
  const jedn = String(useSceneValue("jedn", "cm"));
  const alfa = clamp(Math.round((Number(useSceneValue("alfa", 120)) || 0) / 15) * 15, 15, 360);
  const pokazRaw = String(useSceneValue("pokaz", "luk"));
  const pokaz = pokazRaw === "pole" || pokazRaw === "oba" ? pokazRaw : "luk";
  const obwod = Boolean(useSceneValue("obwod", false)) && alfa < 360;

  const wide = W >= 640;
  const Rp = wide ? Math.min(150, (H - 100) / 2) : Math.min(104, (H - 64 - 160) / 2, (W - 2 * M - 40) / 2);
  const C: Pt = wide ? { x: M + 34 + Rp, y: 64 + (H - 64) / 2 } : { x: W / 2, y: 70 + Rp };

  const drag = useSvgDrag(svg, (p) => {
    const raw = dirDeg(C, p);
    let v = Math.round(raw / 15) * 15;
    if (v <= 0 || v >= 360) v = alfa > 180 ? 360 : 15;
    if (alfa <= 90 && v >= 270) v = 15;
    if (alfa >= 270 && v <= 90) v = 360;
    if (v !== alfa) scene.setValue("alfa", v);
  });
  const a = useSmooth(alfa, 7, anim && !drag.dragging);

  const frac = q(alfa, 360);
  const fr = qText(frac);
  const rQ = qDec(r);
  const LQ = qMul(q(2), rQ);
  const PQ = qMul(rQ, rQ);
  const lQ = qMul(frac, LQ);
  const pQ = qMul(frac, PQ);
  const ok = (v: number) => liczba(v * PI314, 2);

  const lines: Linia[] = [{ t: alfa === 360 ? "360° : 360° = 1 – całe koło" : `${alfa}° : 360° = ${fr}`, c: P.text, b: true }];
  if (pokaz !== "pole") {
    if (pokaz === "luk") lines.push({ t: `cały okrąg: L = 2π · ${liczba(r)} = ${piText(LQ)} ${jedn}`, c: P.muted });
    lines.push({ t: `łuk: l = ${fr} · ${piText(LQ)} = ${wynik ? `${piText(lQ)} ${jedn} ≈ ${ok(qVal(lQ))} ${jedn}` : UKRYTE}`, c: P.accent });
  }
  if (pokaz !== "luk") {
    if (pokaz === "pole") lines.push({ t: `całe koło: P = π · ${liczba(r)}² = ${piText(PQ)} ${jedn}²`, c: P.muted });
    lines.push({ t: `wycinek: ${fr} · ${piText(PQ)} = ${wynik ? `${piText(pQ)} ${jedn}² ≈ ${ok(qVal(pQ))} ${jedn}²` : UKRYTE}`, c: P.y });
  }
  if (obwod) lines.push({ t: `obwód wycinka: l + 2r = ${wynik ? `(${piText(lQ)} + ${liczba(2 * r)}) ${jedn}` : UKRYTE}`, c: P.text });

  const koniec = polar(C, Rp, a);
  const poczatek = polar(C, Rp, 0);
  const kat = polar(C, Math.max(44, Rp * 0.34), a / 2);
  const dziel = frac.d > 1 && frac.d <= 24 ? frac.d : 0;
  const lukW = pokaz === "pole" ? 3 : 6;
  const panelX = wide ? C.x + Rp + 34 : M;
  const panelY = wide ? 84 : C.y + Rp + 22;

  return (
    <g>
      <Naglowek x={M} y={28} tytul={pokaz === "luk" ? "Łuk – kawałek okręgu" : pokaz === "pole" ? "Wycinek – kawałek koła" : "Łuk i wycinek"} pod={`r = ${liczba(r)} ${jedn}, kąt środkowy ${alfa}°`} />

      <SvgPart id="kolo" anchor={[C.x - Rp * 0.7, C.y + Rp * 0.7]}>
        <circle cx={C.x} cy={C.y} r={Rp} fill={P.y} fillOpacity={0.08} stroke={P.accent} strokeOpacity={0.3} strokeWidth={2} />
        {dziel > 0 &&
          Array.from({ length: dziel }, (_, j) => {
            const e = polar(C, Rp, (360 * j) / dziel);
            return <line key={j} x1={C.x} y1={C.y} x2={e.x} y2={e.y} stroke={P.faint} strokeWidth={1} strokeDasharray="3 4" />;
          })}
      </SvgPart>

      <SvgPart id="wycinek" anchor={[kat.x, kat.y]}>
        <path d={sectorPath(C, Rp, 0, a)} fill={P.y} fillOpacity={pokaz === "luk" ? 0.18 : 0.5} />
        <path d={arcPath(C, 26, 0, a)} fill="none" stroke={P.text} strokeWidth={1.5} />
        <Napis x={kat.x} y={kat.y + 6} t={`${alfa}°`} c={P.text} b />
      </SvgPart>

      <SvgPart id="promien" anchor={[C.x + Rp * 0.5, C.y + 2]}>
        <line x1={C.x} y1={C.y} x2={poczatek.x} y2={poczatek.y} stroke={P.x} strokeWidth={obwod ? 5 : 3} strokeLinecap="round" />
        {a < 359.5 && <line x1={C.x} y1={C.y} x2={koniec.x} y2={koniec.y} stroke={P.x} strokeWidth={obwod ? 5 : 3} strokeLinecap="round" />}
        <Napis x={C.x + Rp / 2} y={C.y + 22} t={`r = ${liczba(r)} ${jedn}`} c={P.x} b />
        <circle cx={C.x} cy={C.y} r={4} fill={P.text} />
      </SvgPart>

      <SvgPart id="luk" anchor={[polar(C, Rp + 2, a * 0.75).x, polar(C, Rp + 2, a * 0.75).y]}>
        <path d={arcPath(C, Rp, 0, a)} fill="none" stroke={P.accent} strokeWidth={lukW} strokeLinecap="round" />
      </SvgPart>

      <SvgPart id="uchwyt" anchor={[koniec.x, koniec.y]}>
        <g {...drag.handlers} role="slider" aria-label="Kąt środkowy" aria-valuemin={15} aria-valuemax={360} aria-valuenow={alfa}>
          <circle cx={koniec.x} cy={koniec.y} r={24} fill="transparent" />
          <circle cx={koniec.x} cy={koniec.y} r={11} fill={P.accent} stroke={TLO} strokeWidth={2.5} />
        </g>
      </SvgPart>

      <SvgPart id="wynik" anchor={[panelX + 10, panelY + 4]}>
        <Ramka x={panelX} y={panelY} w={wide ? W - panelX - M : W - 2 * M} lines={lines} />
      </SvgPart>
    </g>
  );
}

/* ═════════════════════════════ 3. rozcinanie koła ═════════════════════════════ */

function Rozcinanie({ W, wynik, anim }: ModeProps) {
  const scene = useScene();
  const nRaw = Number(useSceneValue("n", 16));
  const N = [8, 16, 32, 64].includes(nRaw) ? nRaw : 16;
  const uloz = Boolean(useSceneValue("uloz", false));
  const [p = 0] = useTween([uloz ? 1 : 0], 2.6, anim);

  const R = Math.min(100, (W - 2 * M - 36) / 3.45);
  const C: Pt = { x: W / 2 + 10, y: 72 + R };
  const half = N / 2;
  const a = Math.PI / N; // połowa kąta jednego kawałka
  const c = 2 * R * Math.sin(a); // cięciwa kawałka
  const h = R * Math.cos(a); // od czubka do cięciwy
  const ext = half * c + c / 2;
  const X = C.x - ext / 2;
  const Ytop = C.y - h / 2;

  const ksztalt = useMemo(() => {
    const x1 = -R * Math.sin(a);
    const y1 = -R * Math.cos(a);
    return {
      cialo: `M 0 0 L ${x1} ${y1} A ${R} ${R} 0 0 1 ${-x1} ${y1} Z`,
      skorka: `M ${x1} ${y1} A ${R} ${R} 0 0 1 ${-x1} ${y1}`,
    };
  }, [R, a]);

  const kawalki = useMemo(
    () =>
      Array.from({ length: N }, (_, i) => {
        const b = (i + 0.5) * (360 / N); // dwusieczna kawałka (stopnie, przeciwnie do wskazówek zegara)
        const gora = i < half;
        const k = gora ? half - 1 - i : i - half;
        const cel: Pt = gora ? { x: X + (k + 1) * c, y: Ytop + h } : { x: X + k * c + c / 2, y: Ytop };
        return { gora, rot0: 90 - b, rot1: gora ? 0 : -180, cel, o: k / half };
      }),
    [N, half, X, Ytop, c, h],
  );

  const ulozone = p > 0.97;
  const kolo = p < 0.03;
  const etykiety = smoothstep((p - 0.85) / 0.15);
  const szerR = N * Math.sin(a);
  const wysR = Math.cos(a);

  const lines: Linia[] =
    p < 0.5
      ? [
          { t: `koło pocięte na ${N} równych wycinków`, c: P.text, b: true },
          { t: "skórki razem: cały obwód L = 2πr", c: P.accent },
          { t: "każde rozcięcie to promień r", c: P.x },
        ]
      : [
          { t: `${N} kawałków na zmianę: prawie prostokąt`, c: P.text, b: true },
          { t: `szerokość ≈ ${wynik ? `${fix(szerR)} · r   (πr ≈ 3,14 · r)` : UKRYTE}`, c: P.accent },
          { t: `wysokość ≈ ${wynik ? `${fix(wysR)} · r` : UKRYTE}`, c: P.x },
          { t: `pole = ${wynik ? "πr · r = πr²" : UKRYTE}`, c: P.y, b: true },
        ];

  // brzeg pierwszego dolnego kawałka – promień r w ułożonym „prostokącie”
  const rA: Pt = { x: X + c / 2, y: Ytop };
  const rB: Pt = { x: X, y: Ytop + h };

  return (
    <g>
      <Naglowek x={M} y={28} tytul={`${N} kawałków`} pod={uloz ? "ułożone na zmianę" : "koło jak pizza"} />
      <Przycisk W={W} w={176} label={uloz ? "Złóż w koło" : "Ułóż w prostokąt"} onClick={() => scene.setValue("uloz", !uloz)} />

      {!kolo && <circle cx={C.x} cy={C.y} r={R} fill="none" stroke={P.faint} strokeWidth={1.5} strokeDasharray="4 6" />}

      <SvgPart id="kawalki" anchor={[ulozone ? X + ext * 0.7 : C.x - R * 0.45, ulozone ? C.y : C.y + R * 0.45]}>
        {kawalki.map((kw, i) => {
          const e = smoothstep(clamp((p - 0.5 * kw.o) / 0.5, 0, 1));
          const x = C.x + (kw.cel.x - C.x) * e;
          const y = C.y + (kw.cel.y - C.y) * e - Math.sin(Math.PI * e) * 14;
          const rot = kw.rot0 + (kw.rot1 - kw.rot0) * e;
          return (
            <path
              key={i}
              d={ksztalt.cialo}
              transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(2)})`}
              fill={P.y}
              fillOpacity={kw.gora ? 0.6 : 0.32}
              stroke={TLO}
              strokeWidth={N > 32 ? 0.6 : 1.2}
              strokeLinejoin="round"
            />
          );
        })}
      </SvgPart>

      <SvgPart id="skorka" anchor={[ulozone ? X + ext * 0.3 : C.x + R * 0.7, ulozone ? Ytop + h - R + 4 : C.y - R * 0.7]}>
        {kawalki.map((kw, i) => {
          const e = smoothstep(clamp((p - 0.5 * kw.o) / 0.5, 0, 1));
          const x = C.x + (kw.cel.x - C.x) * e;
          const y = C.y + (kw.cel.y - C.y) * e - Math.sin(Math.PI * e) * 14;
          const rot = kw.rot0 + (kw.rot1 - kw.rot0) * e;
          return (
            <path
              key={i}
              d={ksztalt.skorka}
              transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(2)})`}
              fill="none"
              stroke={P.accent}
              strokeWidth={3}
              strokeLinecap="round"
            />
          );
        })}
        {etykiety > 0 && (
          <g opacity={etykiety}>
            <Napis x={X + ext / 2 + c / 4} y={Ytop + h - R - 12} t={wynik ? "połowa obwodu: πr" : "połowa obwodu: ?"} c={P.accent} b />
            <Napis x={X + ext / 2 - c / 4} y={Ytop + R + 24} t={wynik ? "druga połowa: πr" : "druga połowa: ?"} c={P.accent} b />
          </g>
        )}
      </SvgPart>

      <SvgPart id="promien" anchor={ulozone ? [(rA.x + rB.x) / 2 - 18, (rA.y + rB.y) / 2] : [C.x + R / 2, C.y - 2]}>
        {kolo && (
          <g>
            <line x1={C.x} y1={C.y} x2={C.x + R} y2={C.y} stroke={P.x} strokeWidth={3.5} strokeLinecap="round" />
            <Napis x={C.x + R / 2} y={C.y - 9} t="r" c={P.x} b />
          </g>
        )}
        {etykiety > 0 && (
          <g opacity={etykiety}>
            <line x1={rA.x} y1={rA.y} x2={rB.x} y2={rB.y} stroke={P.x} strokeWidth={3.5} strokeLinecap="round" />
            <Napis x={(rA.x + rB.x) / 2 - 10} y={(rA.y + rB.y) / 2 + 6} t="r" c={P.x} b anchor="end" />
          </g>
        )}
      </SvgPart>

      <SvgPart id="wynik" anchor={[W - M - 14, C.y + R + 44]}>
        <Ramka x={M} y={C.y + R + 28} w={Math.min(W - 2 * M, 470)} lines={lines} />
      </SvgPart>
    </g>
  );
}

/* ═════════════════════════════ 4. pierścień ═════════════════════════════ */

function Pierscien({ W, wynik, anim }: ModeProps) {
  const R = Number(useSceneValue("R", 5)) || 5;
  const r = clamp(Number(useSceneValue("r", 3)) || 3, 0.5, R - 0.5);
  const jedn = String(useSceneValue("jedn", "m"));
  const wytnij = Boolean(useSceneValue("wytnij", false));
  const pulapka = Boolean(useSceneValue("pulapka", false));
  const [s = 0] = useTween([wytnij ? 1 : 0], 3, anim);

  const kr = r / R;
  const kt = (R - r) / R;
  const km = Math.max(kr, kt);
  const Rp = Math.min(108, (W - 2 * M - 22) / (2 + 2 * km), (H - 64 - 140) / 2);
  const xB = M + Rp + Math.max(0, (W - 2 * M - (2 * Rp + 22 + 2 * km * Rp)) / 2);
  const cy = 72 + Rp;
  const xs = xB + Rp + 22 + km * Rp;
  const rp = kr * Rp;
  const tp = kt * Rp;
  const mx = xB + (xs - xB) * s;
  const my = cy + (cy - Rp + rp - 6 - cy) * s;
  const ty = cy + Rp - tp + 8;

  const RQ = qDec(R);
  const rQ = qDec(r);
  const P1 = qMul(RQ, RQ);
  const P2 = qMul(rQ, rQ);
  const PP = q(P1.n * P2.d - P2.n * P1.d, P1.d * P2.d);
  const dQ = qDec(R - r);
  const PT = qMul(dQ, dQ);
  const pierscienTxt = wynik ? `${piText(PP)} ${jedn}² ≈ ${liczba(qVal(PP) * PI314, 2)} ${jedn}²` : UKRYTE;

  const lines: Linia[] = [
    { t: `duże koło: π · ${liczba(R)}² = ${piText(P1)} ${jedn}²`, c: P.y },
    { t: `małe koło: π · ${liczba(r)}² = ${piText(P2)} ${jedn}²`, c: P.x },
    { t: `pierścień: ${piText(P1)} − ${piText(P2)} = ${pierscienTxt}`, c: P.accent, b: true },
  ];
  if (pulapka) lines.push({ t: `π(${liczba(R)} − ${liczba(r)})² = ${piText(PT)} ${jedn}² – to nie pierścień!`, c: P.warn });

  const pasY = cy - (Rp + rp) / 2;
  const annulus = `M ${xB - Rp} ${cy} a ${Rp} ${Rp} 0 1 0 ${2 * Rp} 0 a ${Rp} ${Rp} 0 1 0 ${-2 * Rp} 0 Z M ${xB - rp} ${cy} a ${rp} ${rp} 0 1 0 ${2 * rp} 0 a ${rp} ${rp} 0 1 0 ${-2 * rp} 0 Z`;

  return (
    <g>
      <Naglowek x={M} y={28} tytul="Pierścień kołowy" pod={`R = ${liczba(R)} ${jedn}, r = ${liczba(r)} ${jedn} (ten sam środek)`} />

      <SvgPart id="duze-kolo" anchor={[xB - Rp * 0.72, cy - Rp * 0.62]}>
        <circle cx={xB} cy={cy} r={Rp} fill={P.y} fillOpacity={0.14} stroke={P.y} strokeWidth={2} />
        <line x1={xB} y1={cy} x2={xB - Rp} y2={cy} stroke={P.x} strokeWidth={3} strokeLinecap="round" />
        <Napis x={xB - (Rp + rp) / 2} y={cy - 9} t={`R = ${liczba(R)}`} c={P.x} b fs={FS.small} />
      </SvgPart>

      <SvgPart id="pierscien" anchor={[xB + Rp * 0.62, cy + Rp * 0.62]}>
        <path d={annulus} fillRule="evenodd" fill={P.y} fillOpacity={0.12 + 0.38 * s} />
        {s > 0.02 && <circle cx={xB} cy={cy} r={rp} fill={TLO} fillOpacity={s} stroke={P.x} strokeOpacity={0.6} strokeWidth={1.5} strokeDasharray="5 5" />}
        <Napis x={xB} y={pasY + 6} t={s > 0.5 ? (wynik ? piText(PP) : UKRYTE) : piText(P1)} c={s > 0.5 ? P.accent : P.y} b />
      </SvgPart>

      <SvgPart id="male-kolo" anchor={[mx - rp * 0.7, my + rp * 0.7]}>
        <circle cx={mx} cy={my} r={rp} fill={P.x} fillOpacity={0.3} stroke={P.x} strokeWidth={2} />
        <line x1={mx} y1={my} x2={mx + rp} y2={my} stroke={P.x} strokeWidth={3} strokeLinecap="round" />
        <Napis x={mx + rp / 2} y={my - 8} t={`r = ${liczba(r)}`} c={P.x} b fs={FS.small} />
        <Napis x={mx} y={my + 26} t={piText(P2)} c={P.text} b />
      </SvgPart>

      {pulapka && (
        <SvgPart id="pulapka" anchor={[xs + tp * 0.75, ty - tp * 0.75]}>
          <circle cx={xs} cy={ty} r={tp} fill={P.warn} fillOpacity={0.16} stroke={P.warn} strokeWidth={2} strokeDasharray="6 5" />
          <line x1={xs} y1={ty} x2={xs + tp} y2={ty} stroke={P.warn} strokeWidth={2.5} />
          <Napis x={xs + tp / 2} y={ty - 8} t={`R − r = ${liczba(R - r)}`} c={P.warn} b fs={FS.small} />
          <Napis x={xs} y={ty + 22} t={piText(PT)} c={P.warn} b />
        </SvgPart>
      )}

      <SvgPart id="wynik" anchor={[W - M - 14, cy + Rp + 40]}>
        <Ramka x={M} y={cy + Rp + 24} w={Math.min(W - 2 * M, 470)} lines={lines} />
      </SvgPart>
    </g>
  );
}

/* ═════════════════════════════ 5. rower ═════════════════════════════ */

function Rower({ W, wynik, anim }: ModeProps) {
  const scene = useScene();
  const d = Number(useSceneValue("d", 0.7)) || 0.7;
  const nP = Math.max(1, Math.round(Number(useSceneValue("n", 1)) || 1));
  const trasa = Number(useSceneValue("trasa", 0)) || 0;
  const L314 = PI314 * d;
  const n = trasa > 0 ? trasa / L314 : nP;
  const dur = clamp(n * 1.25, 2.5, 8);
  const play = usePlay(`${scene.step}|${n}|${d}`, dur, anim);
  const tau = play.faza === "idle" ? 0 : (play.t / dur) * n;
  const szybko = play.faza === "run" && n / dur > 2.2;

  const Rw = 56;
  const yRoad = 214;
  const xW = M + Rw + 26;
  const yW = yRoad - Rw;
  const Lpx = 2 * Math.PI * Rw;
  const kat = -90 - tau * 360;
  const kreda = polar({ x: xW, y: yW }, Rw, kat);

  const kMin = Math.max(0, Math.floor(tau - (xW + 80) / Lpx));
  const kMax = Math.min(Math.floor(n + 1e-9), Math.ceil(tau + (W - xW + 80) / Lpx));
  const znaczniki: number[] = [];
  for (let k = kMin; k <= kMax; k++) znaczniki.push(k);
  const metaX = xW + (n - tau) * Lpx;

  const xBar0 = M;
  const wBar = W - 2 * M;
  const yBar = 300;
  const drogaTeraz = tau * L314;
  const dig = 3;

  const lines: Linia[] = [{ t: `1 obrót: L ≈ 3,14 · ${liczba(d, 2)} = ${liczba(L314, dig)} m`, c: P.accent }];
  if (trasa > 0) {
    lines.push({ t: `trasa ${liczba(trasa)} m: n = ${liczba(trasa)} : ${liczba(L314, dig)}`, c: P.text });
    lines.push({ t: wynik ? `n ≈ ${fix(n)} – około ${Math.round(n)} obrotów` : `n ≈ ${UKRYTE}`, c: P.text, b: true });
  } else {
    lines.push({ t: `${nP} ${obrotow(nP)}: s = ${nP} · ${liczba(L314, dig)} = ${wynik ? `${liczba(nP * L314, dig)} m` : UKRYTE}`, c: P.text, b: true });
  }

  const licznik =
    play.faza === "idle"
      ? "obroty: 0"
      : play.faza === "done"
        ? `${trasa > 0 ? `≈ ${Math.round(n)}` : n} ${obrotow(trasa > 0 ? Math.round(n) : n)}`
        : `obroty: ${liczba(Math.floor(tau * 10) / 10, 1)} · droga ≈ ${liczba(drogaTeraz, 1)} m`;

  return (
    <g>
      <Naglowek x={M} y={28} tytul="Koło roweru" pod={`d = ${liczba(d * 100)} cm = ${liczba(d, 2)} m`} podKolor={P.x} />
      <Przycisk W={W} label={napisGuzika(play.faza, "Jedź", "Jeszcze raz")} onClick={play.toggle} />

      <SvgPart id="droga" anchor={[Math.min(W - M - 20, xW + Lpx * 0.6), yRoad + 1]}>
        <line x1={0} y1={yRoad} x2={W} y2={yRoad} stroke={P.line} strokeWidth={2} />
        <line x1={0} y1={yRoad + 6} x2={W} y2={yRoad + 6} stroke={P.faint} strokeWidth={2} strokeDasharray="14 12" strokeDashoffset={(tau * Lpx) % 26} />
        {tau > 0 && <line x1={Math.max(0, xW - tau * Lpx)} y1={yRoad} x2={xW} y2={yRoad} stroke={P.accent} strokeWidth={4} />}
        {znaczniki.map((k) => {
          const x = xW + (k - tau) * Lpx;
          const t1 = k === 0 ? "start" : `${k} ${obrotow(k)}`;
          const t2 = k === 0 ? "0 m" : `${liczba(k * L314, dig)} m`;
          const pol = szer(t1.length > t2.length ? t1 : t2, FS.small) / 2;
          // podpis tylko wtedy, gdy mieści się w kadrze (przy brzegu zostaje sama kreska)
          const widac = x - pol >= 2 && x + pol <= W - 2;
          return (
            <g key={k}>
              <line x1={x} y1={yRoad - 9} x2={x} y2={yRoad + 9} stroke={k === 0 ? P.muted : P.accent} strokeWidth={2.5} />
              {widac && <Napis x={x} y={yRoad + 30} t={t1} c={k === 0 ? P.muted : P.accent} b fs={FS.small} />}
              {widac && <Napis x={x} y={yRoad + 50} t={t2} c={P.muted} fs={FS.small} />}
            </g>
          );
        })}
        {trasa > 0 && metaX < W + 60 && (
          <g>
            <line x1={metaX} y1={yRoad - 14} x2={metaX} y2={yRoad + 9} stroke={P.text} strokeWidth={3} />
            <Napis x={metaX} y={yRoad - 20} t={`meta ${liczba(trasa)} m`} c={P.text} b fs={FS.small} />
          </g>
        )}
      </SvgPart>

      <SvgPart id="kolo-roweru" anchor={[xW + Rw * 0.75, yW - Rw * 0.75]}>
        <line x1={xW} y1={yW} x2={xW - 20} y2={yW - Rw - 28} stroke={P.muted} strokeWidth={4} strokeLinecap="round" />
        <line x1={xW - 20} y1={yW - Rw - 28} x2={xW - 44} y2={yW - Rw - 32} stroke={P.muted} strokeWidth={4} strokeLinecap="round" />
        <circle cx={xW} cy={yW} r={Rw - 9} fill="none" stroke={P.faint} strokeWidth={2} />
        {!szybko &&
          Array.from({ length: 12 }, (_, j) => {
            const e = polar({ x: xW, y: yW }, Rw - 9, kat + j * 30);
            return <line key={j} x1={xW} y1={yW} x2={e.x} y2={e.y} stroke={P.faint} strokeWidth={1.2} />;
          })}
        <circle cx={xW} cy={yW} r={Rw} fill="none" stroke={P.accent} strokeWidth={7} />
        <circle cx={xW} cy={yW} r={6} fill={P.line} />
        {!szybko && <circle cx={kreda.x} cy={kreda.y} r={5.5} fill={P.text} stroke={TLO} strokeWidth={2} />}
      </SvgPart>

      <SvgPart id="pasek" anchor={[xBar0 + wBar * 0.5, yBar - 2]}>
        <Napis x={xBar0} y={yBar - 12} t={licznik} c={P.text} anchor="start" b />
        <rect x={xBar0} y={yBar} width={wBar} height={12} rx={6} fill={P.faint} fillOpacity={0.5} />
        <rect x={xBar0} y={yBar} width={(wBar * Math.min(tau, n)) / n} height={12} rx={6} fill={P.accent} />
        {n <= 24 &&
          Array.from({ length: Math.max(0, Math.ceil(n) - 1) }, (_, j) => {
            const x = xBar0 + (wBar * (j + 1)) / n;
            return <line key={j} x1={x} y1={yBar - 3} x2={x} y2={yBar + 15} stroke={TLO} strokeWidth={2} />;
          })}
        <Napis x={xBar0} y={yBar + 32} t="0 m" c={P.muted} anchor="start" fs={FS.small} />
        <Napis
          x={xBar0 + wBar}
          y={yBar + 32}
          t={trasa > 0 ? `${liczba(trasa)} m` : wynik ? `${liczba(nP * L314, dig)} m` : `${UKRYTE} m`}
          c={P.muted}
          anchor="end"
          fs={FS.small}
        />
      </SvgPart>

      <SvgPart id="wynik" anchor={[W - M - 14, yBar + 56]}>
        <Ramka x={M} y={yBar + 42} w={Math.min(W - 2 * M, 470)} lines={lines} />
      </SvgPart>
    </g>
  );
}

/* ═════════════════════════════ 6. pizza ═════════════════════════════ */

function PizzaKrazek({ x, y, rr, napis, miara }: { x: number; y: number; rr: number; napis: string; miara: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={rr} fill={P.y} fillOpacity={miara === "pole" ? 0.5 : 0.2} />
      <circle cx={x} cy={y} r={rr} fill="none" stroke={P.accent} strokeWidth={miara === "rant" ? 6 : 2} strokeOpacity={miara === "rant" ? 1 : 0.7} />
      <line x1={x - rr} y1={y} x2={x + rr} y2={y} stroke={P.x} strokeWidth={miara === "srednice" ? 3.5 : 1.5} strokeOpacity={miara === "srednice" ? 1 : 0.6} />
      <Napis x={x} y={y - 9} t={napis} c={P.x} b />
    </g>
  );
}

/** Pasek porównania: segmenty o podanych długościach (jednostki), w skali `px` na jednostkę. */
function Pasek({ x, y, seg, px, kolor }: { x: number; y: number; seg: number[]; px: number; kolor: string }) {
  let acc = 0;
  return (
    <g>
      {seg.map((v, i) => {
        const x0 = x + acc * px;
        acc += v;
        return <rect key={i} x={x0 + (i ? 1.5 : 0)} y={y} width={Math.max(1, v * px - (i ? 1.5 : 0))} height={12} rx={3} fill={kolor} fillOpacity={i % 2 ? 0.6 : 0.95} />;
      })}
    </g>
  );
}

function PizzaPorownanie({ W, wynik }: ModeProps) {
  const miaraRaw = String(useSceneValue("miara", "pole"));
  const miara = miaraRaw === "srednice" || miaraRaw === "rant" ? miaraRaw : "pole";
  const s = Math.min((W - 2 * M - 28) / 92, 4.2);
  const ox = (W - (92 * s + 28)) / 2;
  const xA = ox + 20 * s;
  const xB1 = ox + 40 * s + 18 + 13 * s;
  const xB2 = xB1 + 26 * s + 10;
  const cy = 92 + 20 * s;

  const dane =
    miara === "srednice"
      ? { a: [40], b: [26, 26], kolor: P.x, ta: "A: 40 cm", tb: "B: 26 + 26 = 52 cm" }
      : miara === "rant"
        ? { a: [40], b: [26, 26], kolor: P.accent, ta: `A: π · 40 = 40π ≈ ${liczba(40 * PI314, 2)} cm`, tb: `B: 2 · π · 26 = 52π ≈ ${liczba(52 * PI314, 2)} cm` }
        : {
            a: [400],
            b: [169, 169],
            kolor: P.y,
            ta: `A: π · 20² = 400π ≈ ${liczba(400 * PI314, 1)} cm²`,
            tb: `B: 2 · π · 13² = 338π ≈ ${liczba(338 * PI314, 1)} cm²`,
          };
  const sA = dane.a.reduce((x, y) => x + y, 0);
  const sB = dane.b.reduce((x, y) => x + y, 0);
  const wBar = W - 2 * M;
  const px = wBar / Math.max(sA, sB);
  const yRows = cy + 20 * s + 30;

  const wniosek: Linia[] =
    miara === "srednice"
      ? [
          { t: "średnice: B „wygląda” na więcej…", c: P.muted },
          { t: "…ale ilość ciasta mierzy pole, nie średnica!", c: P.warn },
        ]
      : miara === "rant"
        ? [{ t: wynik ? "A ma mniej suchego rantu: 40π < 52π" : "Gdzie jest więcej rantu? ?", c: P.accent, b: true }]
        : [
            {
              t: wynik ? `A ma o 62π ≈ ${Math.round(62 * PI314)} cm² więcej (ponad ${Math.floor((62 / 338) * 100)}%)` : "Która opcja ma więcej ciasta? ?",
              c: P.accent,
              b: true,
            },
          ];

  return (
    <g>
      <Naglowek x={M} y={28} tytul="Pizza: A czy B?" pod="ta sama cena, ciasto tej samej grubości" />
      <SvgPart id="pizza-a" anchor={[xA - 20 * s * 0.7, cy - 20 * s * 0.7]}>
        <Napis x={xA} y={cy - 20 * s - 10} t="A: 1 × 40 cm" c={P.text} b />
        <PizzaKrazek x={xA} y={cy} rr={20 * s} napis="40 cm" miara={miara} />
      </SvgPart>
      <SvgPart id="pizza-b" anchor={[xB2 + 13 * s * 0.7, cy - 13 * s * 0.7]}>
        <Napis x={(xB1 + xB2) / 2} y={cy - 20 * s - 10} t="B: 2 × 26 cm" c={P.text} b />
        <PizzaKrazek x={xB1} y={cy} rr={13 * s} napis="26 cm" miara={miara} />
        <PizzaKrazek x={xB2} y={cy} rr={13 * s} napis="26 cm" miara={miara} />
      </SvgPart>
      <SvgPart id="porownanie" anchor={[M + sA * px, yRows + 14]}>
        <Napis x={M} y={yRows} t={dane.ta} c={P.text} anchor="start" />
        <Pasek x={M} y={yRows + 8} seg={dane.a} px={px} kolor={dane.kolor} />
        <Napis x={M} y={yRows + 46} t={dane.tb} c={P.text} anchor="start" />
        <Pasek x={M} y={yRows + 54} seg={dane.b} px={px} kolor={dane.kolor} />
      </SvgPart>
      <SvgPart id="wynik" anchor={[W - M - 10, yRows + 92]}>
        <Linie x={M} y={yRows + 96} lines={wniosek} />
      </SvgPart>
    </g>
  );
}

function PizzaSkala({ W, wynik }: ModeProps) {
  const k = clamp(Math.round(Number(useSceneValue("k", 2)) || 2), 1, 4);
  const s = Math.min((W - 2 * M - 24) / (20 + 20 * k), (H - 64 - 200) / (20 * k));
  const ox = (W - (20 * s + 24 + 20 * k * s)) / 2;
  const cy = 76 + 10 * k * s;
  const x1 = ox + 10 * s;
  const x2 = ox + 20 * s + 24 + 10 * k * s;
  const wBar = W - 2 * M;
  const y0 = cy + 10 * k * s + 30;
  const kk = k * k;

  return (
    <g>
      <Naglowek x={M} y={28} tytul={`Pizza 20 cm i ${20 * k} cm`} pod={`średnica (i promień) ${k} razy większa`} />
      <SvgPart id="pizza-a" anchor={[x1, cy - 10 * s - 6]}>
        <PizzaKrazek x={x1} y={cy} rr={10 * s} napis="20 cm" miara="pole" />
      </SvgPart>
      <SvgPart id="pizza-b" anchor={[x2 + 10 * k * s * 0.7, cy - 10 * k * s * 0.7]}>
        <PizzaKrazek x={x2} y={cy} rr={10 * k * s} napis={`${20 * k} cm`} miara="pole" />
      </SvgPart>
      <SvgPart id="porownanie" anchor={[M + wBar, y0 + 20]}>
        <Napis x={M} y={y0} t={`obwód: 20π cm → ${20 * k}π cm   (× ${k})`} c={P.accent} anchor="start" b />
        <Pasek x={M} y={y0 + 8} seg={[1]} px={wBar / k} kolor={P.accent} />
        <Pasek x={M} y={y0 + 24} seg={Array.from({ length: k }, () => 1)} px={wBar / k} kolor={P.accent} />
        <Napis x={M} y={y0 + 62} t={`pole: 100π cm² → ${wynik ? `${100 * kk}π cm²   (× ${kk})` : UKRYTE}`} c={P.y} anchor="start" b />
        <Pasek x={M} y={y0 + 70} seg={[1]} px={wBar / kk} kolor={P.y} />
        {wynik && <Pasek x={M} y={y0 + 86} seg={Array.from({ length: kk }, () => 1)} px={wBar / kk} kolor={P.y} />}
      </SvgPart>
      <SvgPart id="wynik" anchor={[W - M - 10, y0 + 118]}>
        <Linie x={M} y={y0 + 124} lines={[{ t: wynik ? `promień × ${k} → obwód × ${k}, pole × ${k}² = ${kk}` : `promień × ${k} → pole × ${UKRYTE}`, c: P.text, b: true }]} />
      </SvgPart>
    </g>
  );
}

/* ═════════════════════════════ 7. bieżnia ═════════════════════════════ */

const B_PROSTA = 84.4;
const B_R1 = 36.8;
const B_SZER = 1.2;
const B_TORY = 8;
const B_EX = 3; // na rysunku tory są 3 razy szersze niż w skali
const B_BIEG = 6; // s – animacja biegu 400 m

function Bieznia({ W, wynik, anim }: ModeProps) {
  const scene = useScene();
  const tor = clamp(Math.round(Number(useSceneValue("tor", 2)) || 2), 1, B_TORY);
  const play = usePlay(`${scene.step}|${tor}`, B_BIEG, anim);
  const u = play.faza === "idle" ? 0 : play.t / B_BIEG;

  const rt = (k: number) => B_R1 + (k - 1) * B_SZER; // promień toru (model z lekcji)
  const rd = (k: number) => B_R1 + (k - 1) * B_SZER * B_EX; // promień na rysunku
  const pas = (B_SZER * B_EX) / 2;
  const outer = rd(B_TORY) + pas;
  const inner = rd(1) - pas;
  const s = Math.min((W - 2 * M) / (B_PROSTA + 2 * outer), (H - 64 - 150) / (2 * outer));
  const cx = W / 2;
  const cy = 70 + outer * s;
  const hx = (B_PROSTA / 2) * s;

  const stadion = (rr: number) => {
    const p = rr * s;
    return `M ${cx + hx} ${cy + p} A ${p} ${p} 0 0 0 ${cx + hx} ${cy - p} L ${cx - hx} ${cy - p} A ${p} ${p} 0 0 0 ${cx - hx} ${cy + p} Z`;
  };
  const scr = (X: number, Y: number): Pt => ({ x: cx + X * s, y: cy - Y * s });

  /** Punkt toru k po przebiegnięciu `dist` metrów od mety (przeciwnie do wskazówek zegara, jak na stadionie). */
  const naTorze = (k: number, dist: number): Pt => {
    const rT = rt(k);
    const rD = rd(k);
    const luk = Math.PI * rT;
    const okr = 2 * B_PROSTA + 2 * luk;
    let x = ((dist % okr) + okr) % okr;
    if (x < luk) {
      const a = rad(-90 + (x / luk) * 180);
      return scr(B_PROSTA / 2 + rD * Math.cos(a), rD * Math.sin(a));
    }
    x -= luk;
    if (x < B_PROSTA) return scr(B_PROSTA / 2 - x, rD);
    x -= B_PROSTA;
    if (x < luk) {
      const a = rad(90 + (x / luk) * 180);
      return scr(-B_PROSTA / 2 + rD * Math.cos(a), rD * Math.sin(a));
    }
    x -= luk;
    return scr(-B_PROSTA / 2 + x, -rD);
  };

  const delta = (k: number) => 2 * Math.PI * (k - 1) * B_SZER;
  const bieg = 2 * B_PROSTA + 2 * Math.PI * B_R1; // 400 m (dokładnie 400,02 m)
  const r1 = rd(1) * s;
  const dk = delta(tor);

  const lines: Linia[] = [{ t: `tor 1: 2 · 84,4 + 2π · 36,8 ≈ ${liczba(bieg, 0)} m`, c: P.x }];
  if (tor > 1) {
    lines.push({ t: `tor ${tor}: promień 36,8 + ${liczba((tor - 1) * B_SZER, 1)} = ${liczba(rt(tor), 1)} m`, c: P.muted });
    lines.push({ t: `różnica: 2π · ${liczba((tor - 1) * B_SZER, 1)} = ${wynik ? `${piText(qDec(2 * (tor - 1) * B_SZER))} ≈ ${liczba(dk, 2)} m` : UKRYTE}`, c: P.accent, b: true });
    lines.push({ t: `start toru ${tor}: ${wynik ? `o ${liczba(dk, 2)} m do przodu` : UKRYTE}`, c: P.text });
  } else lines.push({ t: "wybierz tor 2–8, żeby porównać", c: P.muted });

  const biegacz1 = naTorze(1, u * bieg);
  const biegaczK = naTorze(tor, dk + u * bieg);

  return (
    <g>
      <Naglowek x={M} y={28} tytul="Bieżnia 400 m" pod={tor > 1 ? `tor 1 i tor ${tor}` : "tor 1"} />
      <Przycisk W={W} label={napisGuzika(play.faza, "Start", "Jeszcze raz")} onClick={play.toggle} />

      {/* murawa i tartan */}
      <path d={stadion(inner)} fill={P.grid} />
      <path d={`${stadion(outer)} ${stadion(inner)}`} fillRule="evenodd" fill={P.faint} fillOpacity={0.28} />
      {Array.from({ length: B_TORY + 1 }, (_, j) => (
        <path key={j} d={stadion(inner + j * B_SZER * B_EX)} fill="none" stroke={P.faint} strokeWidth={1} />
      ))}

      <SvgPart id="proste" anchor={[cx, cy - r1]}>
        <line x1={cx - hx} y1={cy - r1} x2={cx + hx} y2={cy - r1} stroke={P.x} strokeWidth={3.5} />
        <line x1={cx - hx} y1={cy + r1} x2={cx + hx} y2={cy + r1} stroke={P.x} strokeWidth={3.5} />
        <Napis x={cx} y={cy - r1 + 22} t="84,4 m" c={P.x} b fs={FS.small} />
      </SvgPart>

      <SvgPart id="luki" anchor={[cx - hx - r1, cy]}>
        <path d={`M ${cx + hx} ${cy + r1} A ${r1} ${r1} 0 0 0 ${cx + hx} ${cy - r1}`} fill="none" stroke={P.accent} strokeWidth={3.5} />
        <path d={`M ${cx - hx} ${cy - r1} A ${r1} ${r1} 0 0 0 ${cx - hx} ${cy + r1}`} fill="none" stroke={P.accent} strokeWidth={3.5} />
        <line x1={cx - hx} y1={cy} x2={cx - hx - r1} y2={cy} stroke={P.x} strokeWidth={2} strokeDasharray="4 4" />
        <circle cx={cx - hx} cy={cy} r={3} fill={P.x} />
        <Napis x={cx - hx - r1 / 2 + 14} y={cy - 9} t="r = 36,8 m" c={P.x} b fs={FS.small} />
      </SvgPart>

      {tor > 1 && (
        <SvgPart id="tor-k" anchor={[cx - hx * 0.5, cy + rd(tor) * s]}>
          <path d={stadion(rd(tor))} fill="none" stroke={P.text} strokeWidth={2.5} strokeOpacity={0.9} />
        </SvgPart>
      )}

      <SvgPart id="starty" anchor={[naTorze(B_TORY, delta(B_TORY)).x + 12, naTorze(B_TORY, delta(B_TORY)).y]}>
        {Array.from({ length: B_TORY - 1 }, (_, j) => {
          const k = j + 2;
          const luk = Math.PI * rt(k);
          const a = rad(-90 + (delta(k) / luk) * 180);
          const p0 = scr(B_PROSTA / 2 + (rd(k) - pas) * Math.cos(a), (rd(k) - pas) * Math.sin(a));
          const p1 = scr(B_PROSTA / 2 + (rd(k) + pas) * Math.cos(a), (rd(k) + pas) * Math.sin(a));
          const ten = k === tor;
          return <line key={k} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={ten ? P.text : P.muted} strokeWidth={ten ? 3.5 : 1.6} strokeOpacity={ten ? 1 : 0.7} />;
        })}
      </SvgPart>

      <SvgPart id="meta" anchor={[cx + hx, cy + outer * s + 4]}>
        <line x1={cx + hx} y1={cy + inner * s} x2={cx + hx} y2={cy + outer * s} stroke={P.text} strokeWidth={4} />
        <Napis x={cx + hx} y={cy + outer * s + 18} t="meta i start toru 1" c={P.muted} fs={FS.small} />
      </SvgPart>

      {play.faza !== "idle" && (
        <g pointerEvents="none">
          <circle cx={biegacz1.x} cy={biegacz1.y} r={6.5} fill={P.x} stroke={TLO} strokeWidth={2} />
          {tor > 1 && <circle cx={biegaczK.x} cy={biegaczK.y} r={6.5} fill={P.text} stroke={TLO} strokeWidth={2} />}
        </g>
      )}

      <SvgPart id="wynik" anchor={[W - M - 14, cy + outer * s + 44]}>
        <Ramka x={M} y={cy + outer * s + 28} w={Math.min(W - 2 * M, 470)} lines={lines} />
      </SvgPart>
    </g>
  );
}

/* ═════════════════════════════ scena ═════════════════════════════ */

const TRYBY = ["toczenie", "wycinek", "rozcinanie", "pierscien", "rower", "pizza", "bieznia"] as const;
const OPIS: Record<(typeof TRYBY)[number], string> = {
  toczenie: "Koło toczy się po prostej: jeden pełny obrót odmierza obwód L = π · d, trochę ponad trzy średnice.",
  wycinek: "Wycinek koła o kącie środkowym α: łuk i pole to α/360° całego okręgu i całego koła.",
  rozcinanie: "Koło pocięte na wycinki i ułożone na zmianę w prawie prostokąt o bokach πr i r: pole πr².",
  pierscien: "Pierścień kołowy: pole dużego koła minus pole małego koła.",
  rower: "Koło roweru: każdy pełny obrót to droga równa obwodowi koła, po n obrotach s = n · L.",
  pizza: "Porównanie pizz: pole rośnie jak kwadrat promienia.",
  bieznia: "Bieżnia: dwie proste i dwa półokręgi; zewnętrzny tor jest dłuższy o 2π razy przesunięcie promienia.",
};

export default function RozwiniecieOkreguIKola() {
  const scene = useScene();
  const raw = String(useSceneValue("tryb", "toczenie"));
  const tryb = TRYBY.find((t) => t === raw) ?? "toczenie";
  const miara = String(useSceneValue("miara", "pole"));
  const wynik = Boolean(useSceneValue("wynik", true));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const props: ModeProps = { W, wynik, anim: scene.motion > 0, svg: svgRef };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={OPIS[tryb]} style={{ fontFamily: FONT }}>
      {tryb === "toczenie" && <Toczenie {...props} />}
      {tryb === "wycinek" && <Wycinek {...props} />}
      {tryb === "rozcinanie" && <Rozcinanie {...props} />}
      {tryb === "pierscien" && <Pierscien {...props} />}
      {tryb === "rower" && <Rower {...props} />}
      {tryb === "pizza" && (miara === "skala" ? <PizzaSkala {...props} /> : <PizzaPorownanie {...props} />)}
      {tryb === "bieznia" && <Bieznia {...props} />}
    </SvgStage>
  );
}
