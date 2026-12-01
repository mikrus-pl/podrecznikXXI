/**
 * Rozszczepienie światła w pryzmacie (SVG, bez three.js).
 * zespół: f8
 *
 * Wąska wiązka światła pada na szklany pryzmat (trójkąt równoboczny), a za nim stoi biały ekran.
 * Każdą barwę śledzimy osobno, dokładnie z prawa załamania (Snelliusa) na każdej ściance – kąty nie są
 * rysowane „na oko”. Szkło to ciężki flint (współczynnik załamania z wzoru Cauchy'ego n = A + B/λ²,
 * A = 1,739, B = 0,01595 µm²: dla czerwieni 700 nm n ≈ 1,77, dla fioletu 400 nm n ≈ 1,84) – rozszczepia mocno,
 * dlatego tęcza na ekranie jest szeroka. Wiązka pada pod takim kątem, żeby barwy środka widma przechodziły przez
 * szkło równolegle do podstawy pryzmatu (najmniejsze odchylenie).
 * Światło białe = 31 barw od 400 do 700 nm, rysowanych z mieszaniem addytywnym (nałożone barwy dają biel).
 * Laser czerwony (650 nm) i zielony (532 nm) – jedna barwa, więc jeden promień i jedna plamka: nie ma czego
 * rozdzielać. Drugi pryzmat (odwrócony, tuż za pierwszym) zawraca barwy: wychodzą prawie równoległe i znów
 * nakładają się w białą plamkę – pryzmat nie barwi światła, tylko rozdziela to, co już w nim było.
 *
 * Elementy (id → YAML `parts`): "zrodlo", "wiazka", "pryzmat", "barwy", "ekran", "drugi-pryzmat".
 * Stan (`controls` / `state` / `params`):
 *   zrodlo  "biale" | "czerwony" | "zielony" (domyślnie "biale")
 *   drugi   bool – drugi, odwrócony pryzmat (domyślnie false)
 *   nazwy   bool – nazwy barw przy ekranie (domyślnie true)
 */
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { F, FONT, clamp, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const A_C = 1.73897;
const B_C = 0.015945; // µm²
const nSzkla = (nm: number) => A_C + B_C / (nm / 1000) ** 2;
const SR = 550; // barwa środka widma – do niej dobieramy kąt padania

type V = { x: number; y: number };
const v = (x: number, y: number): V => ({ x, y });
const add = (a: V, b: V) => v(a.x + b.x, a.y + b.y);
const sub = (a: V, b: V) => v(a.x - b.x, a.y - b.y);
const mul = (a: V, k: number) => v(a.x * k, a.y * k);
const dot = (a: V, b: V) => a.x * b.x + a.y * b.y;
const unit = (a: V) => {
  const l = Math.hypot(a.x, a.y) || 1;
  return v(a.x / l, a.y / l);
};
const cross = (a: V, b: V) => a.x * b.y - a.y * b.x;

/** Barwa światła o długości fali λ [nm] (przybliżenie do wyświetlania na ekranie). */
function barwa(l: number): string {
  let r = 0;
  let g = 0;
  let b = 0;
  if (l < 440) {
    r = (440 - l) / 60;
    b = 1;
  } else if (l < 490) {
    g = (l - 440) / 50;
    b = 1;
  } else if (l < 510) {
    g = 1;
    b = (510 - l) / 20;
  } else if (l < 580) {
    r = (l - 510) / 70;
    g = 1;
  } else if (l < 645) {
    r = 1;
    g = (645 - l) / 65;
  } else r = 1;
  const f = l < 420 ? 0.45 + (0.55 * (l - 400)) / 20 : 1;
  const c = (x: number) => Math.round(255 * clamp(x * f, 0, 1) ** 0.8);
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}

/** Załamanie kierunku d na granicy o normalnej n (jednostkowej, skierowanej ku stronie, z której pada światło). */
function zalam(d: V, n: V, n1: number, n2: number): V | null {
  const cosi = -dot(n, d);
  const eta = n1 / n2;
  const k = 1 - eta * eta * (1 - cosi * cosi);
  if (k < 0) return null; // całkowite wewnętrzne odbicie
  return unit(add(mul(d, eta), mul(n, eta * cosi - Math.sqrt(k))));
}

type Wielokat = V[]; // wierzchołki w kolejności zgodnej z ruchem wskazówek zegara na ekranie

/** Normalna zewnętrzna krawędzi a→b wielokąta (ekran, oś y w dół, wierzchołki zgodnie z ruchem wskazówek). */
const normZewn = (a: V, b: V) => unit(v(b.y - a.y, -(b.x - a.x)));

/** Śledzenie promienia przez pryzmaty. Zwraca łamaną. */
function sledz(start: V, dir: V, pryzmaty: Wielokat[], n: number): V[] {
  const pkt: V[] = [start];
  let p = start;
  let d = dir;
  let wSrodku = -1;
  for (let krok = 0; krok < 10; krok++) {
    let best = Infinity;
    let hitP = -1;
    let hitA: V | null = null;
    let hitB: V | null = null;
    pryzmaty.forEach((w, pi) => {
      for (let i = 0; i < w.length; i++) {
        const a = w[i]!;
        const b = w[(i + 1) % w.length]!;
        const e = sub(b, a);
        const den = cross(d, e);
        if (Math.abs(den) < 1e-9) continue;
        const t = cross(sub(a, p), e) / den;
        const u = cross(sub(a, p), d) / den;
        if (t > 1e-6 && u >= 0 && u <= 1 && t < best) {
          best = t;
          hitP = pi;
          hitA = a;
          hitB = b;
        }
      }
    });
    if (hitP < 0 || !hitA || !hitB) {
      pkt.push(add(p, mul(d, 3000)));
      return pkt;
    }
    const q = add(p, mul(d, best));
    pkt.push(q);
    const nz = normZewn(hitA, hitB);
    if (wSrodku < 0) {
      const t = zalam(d, nz, 1, n);
      if (!t) return pkt;
      d = t;
      wSrodku = hitP;
    } else {
      const nw = mul(nz, -1);
      const t = zalam(d, nw, n, 1);
      if (t) {
        d = t;
        wSrodku = -1;
      } else d = unit(sub(d, mul(nw, 2 * dot(d, nw))));
    }
    p = q;
  }
  return pkt;
}

/** Ucina łamaną na pionowej linii x = xe; zwraca punkty do ekranu i wysokość trafienia. */
function doEkranu(pkt: V[], xe: number): { pts: V[]; y: number | null } {
  const out: V[] = [pkt[0]!];
  for (let i = 1; i < pkt.length; i++) {
    const a = pkt[i - 1]!;
    const b = pkt[i]!;
    if ((a.x - xe) * (b.x - xe) <= 0 && a.x !== b.x) {
      const t = (xe - a.x) / (b.x - a.x);
      const y = a.y + (b.y - a.y) * t;
      out.push(v(xe, y));
      return { pts: out, y };
    }
    out.push(b);
  }
  return { pts: out, y: null };
}

const polyline = (p: V[]) => p.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" ");

export default function Pryzmat() {
  const zrodlo = String(useSceneValue("zrodlo", "biale"));
  const drugi = !!useSceneValue("drugi", false);
  const nazwy = useSceneValue<unknown>("nazwy", true) !== false;
  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 860, 760);

  /* ── pryzmat ── */
  const Lp = clamp(W * 0.21, 100, 170);
  const hP = (Lp * Math.sqrt(3)) / 2;
  const cxP = Math.round(W * 0.4);
  const cyP = 170;
  const A = v(cxP, cyP - (2 * hP) / 3);
  const C = v(cxP + Lp / 2, cyP + hP / 3);
  const B = v(cxP - Lp / 2, cyP + hP / 3);
  const pr1: Wielokat = [A, C, B]; // zgodnie z ruchem wskazówek zegara na ekranie

  // drugi, odwrócony pryzmat – jego lewa ścianka równoległa do prawej ścianki pierwszego, 10 px dalej
  const o = mul(normZewn(A, C), 10);
  const D = add(A, o);
  const G = add(C, o);
  const E = add(D, v(Lp, 0));
  const pr2: Wielokat = [D, E, G];
  const pryzmaty = drugi ? [pr1, pr2] : [pr1];

  /* ── wiązka: kąt padania dobrany do najmniejszego odchylenia dla barwy środka ── */
  const nSr = nSzkla(SR);
  const i = Math.asin(nSr * Math.sin(Math.PI / 6)); // od normalnej
  // normalna wewnętrzna lewej ścianki (B→A) na ekranie: w prawo i w dół o 30°; promień wchodzi pod kątem i do niej,
  // wznosząc się: kierunek = obrót normalnej wewnętrznej o i w górę
  const kat = -Math.PI / 6 + i; // kąt nad poziomem (matematycznie)
  const dir = v(Math.cos(kat), -Math.sin(kat));
  const trafienie = add(B, mul(sub(A, B), 0.5));
  const L0 = clamp(W * 0.25, 110, 220);
  const start = sub(trafienie, mul(dir, L0));

  // ekran – w stałej odległości za pryzmatem (żeby tęcza mieściła się w kadrze na każdej szerokości)
  const xe = Math.min(W - 34, Math.round(cxP + Lp / 4 + clamp(W * 0.3, 150, 230)));
  const fale = zrodlo === "czerwony" ? [650] : zrodlo === "zielony" ? [532] : Array.from({ length: 31 }, (_, k) => 400 + k * 10);
  const promienie = fale.map((nm) => {
    const pkt = sledz(start, dir, pryzmaty, nSzkla(nm));
    const { pts, y } = doEkranu(pkt.slice(1), xe);
    return { nm, pts, y, kolor: barwa(nm) };
  });
  const biale = zrodlo === "biale";
  const yCz = promienie.find((p) => p.nm === 700)?.y ?? null;
  const yFi = promienie.find((p) => p.nm === 400)?.y ?? null;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Światło przechodzi przez pryzmat">
      {/* ekran */}
      <SvgPart id="ekran" anchor={[xe + 18, 40]}>
        <rect x={xe} y={20} width={14} height={H - 40} rx={3} fill="#e9e7f2" fillOpacity={0.12} stroke="#e9e7f2" strokeOpacity={0.5} />
      </SvgPart>

      {/* źródło */}
      <SvgPart id="zrodlo" anchor={[start.x + 4, start.y + 34]}>
        <g transform={`rotate(${(-kat * 180) / Math.PI} ${start.x} ${start.y})`}>
          {biale ? (
            <>
              <rect x={start.x - 46} y={start.y - 18} width={46} height={36} rx={6} fill="#3a3954" stroke="#77759a" />
              <rect x={start.x - 3} y={start.y - 3} width={5} height={6} fill="#fff7dc" />
            </>
          ) : (
            <>
              <rect x={start.x - 60} y={start.y - 8} width={60} height={16} rx={8} fill="#2b2a3d" stroke="#77759a" />
              <circle cx={start.x - 2} cy={start.y} r={3} fill={promienie[0]!.kolor} />
            </>
          )}
        </g>
      </SvgPart>

      {/* wiązka padająca */}
      <SvgPart id="wiazka" anchor={[(start.x + trafienie.x) / 2 - 10, (start.y + trafienie.y) / 2 + 26]}>
        <line
          x1={start.x}
          y1={start.y}
          x2={trafienie.x}
          y2={trafienie.y}
          stroke={biale ? "#fffaf0" : promienie[0]!.kolor}
          strokeWidth={biale ? 4 : 2.5}
          strokeLinecap="round"
        />
      </SvgPart>

      {/* barwy: od pierwszej ścianki do ekranu, mieszane addytywnie */}
      <SvgPart id="barwy" anchor={[xe - 70, (yCz ?? 300) - 40]}>
        <g style={{ mixBlendMode: "screen" }}>
          {promienie.map((p) => (
            <polyline
              key={p.nm}
              points={polyline(p.pts)}
              fill="none"
              stroke={p.kolor}
              strokeWidth={biale ? 2.2 : 2.5}
              strokeOpacity={biale ? 0.8 : 1}
              strokeLinejoin="round"
            />
          ))}
          {promienie.map((p) =>
            p.y !== null ? <rect key={`e${p.nm}`} x={xe + 1} y={p.y - (biale ? 3 : 4)} width={12} height={biale ? 6 : 8} fill={p.kolor} /> : null,
          )}
        </g>
      </SvgPart>

      {/* pryzmaty */}
      <SvgPart id="pryzmat" anchor={[cxP + Lp / 2 + 10, cyP - hP / 2]}>
        <polygon points={polyline(pr1)} fill="rgba(170,210,255,0.13)" stroke="rgba(200,230,255,0.75)" strokeWidth={2} strokeLinejoin="round" />
      </SvgPart>
      {drugi && (
        <SvgPart id="drugi-pryzmat" anchor={[E.x + 14, E.y + 10]}>
          <polygon points={polyline(pr2)} fill="rgba(170,210,255,0.13)" stroke="rgba(200,230,255,0.75)" strokeWidth={2} strokeLinejoin="round" />
        </SvgPart>
      )}

      {/* nazwy barw */}
      {nazwy && biale && !drugi && yCz !== null && yFi !== null && (
        <g pointerEvents="none" fontFamily={FONT} fontSize={15}>
          {/* nad czerwonym promieniem – promienie nadbiegają z lewej góry, więc wyżej jest pusto */}
          <text x={xe - 6} y={yCz - 44} textAnchor="end" fill={barwa(680)}>
            czerwony
          </text>
          <line x1={xe - 10} y1={yCz - 38} x2={xe - 2} y2={yCz - 6} stroke={barwa(680)} strokeWidth={1.2} opacity={0.7} />
          <text x={xe - 8} y={yFi + 18} textAnchor="end" fill={barwa(425)}>
            fioletowy
          </text>
        </g>
      )}

      <text x={14} y={28} fontSize={16} fontWeight={600} fill={F.text} fontFamily={FONT}>
        {biale ? "światło białe" : zrodlo === "czerwony" ? "laser czerwony (650 nm)" : "laser zielony (532 nm)"}
      </text>
      <text x={14} y={H - 16} fontSize={15} fill={F.accent} fontFamily={FONT}>
        {biale ? (drugi ? "drugi pryzmat składa barwy z powrotem w biel" : "na ekranie: pasek barw – widmo") : "na ekranie: jedna plamka tej samej barwy"}
      </text>
    </SvgStage>
  );
}
