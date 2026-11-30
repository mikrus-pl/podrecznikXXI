/**
 * Tabelka mnożenia wielomianów i odejmowanie bez gubienia minusa (SVG) – lekcja LO 2 „Dodawanie, odejmowanie
 * i mnożenie wielomianów jednej i wielu zmiennych”. Scena spoza listy briefu, zespół: M2.
 *
 * Tryby (`tryb`):
 * - "iloczyn" (metoda prostokąta): wyrazy pierwszego czynnika z lewej (ze znakami), drugiego u góry; każda kratka
 *   to iloczyn „wiersz × kolumna” (liczy scena). Etapy (`etap`): 0 – sama tabelka (m × n kratek = tyle
 *   iloczynów), 1 – iloczyny w kratkach, 2 – wyrazy podobne w tym samym kolorze (leżą na skosach),
 *   3 – redukcja i wynik ze stopniem (stopnie się dodają), 4 – test liczbowy: wartość przed wymnożeniem
 *   i po (np. x = 2, y = 3).
 * - "roznica": W − Q (albo W + Q) w kolumnach potęg. Etapy: 0 – zapis z nawiasem, 1 – minus przed nawiasem
 *   zmienia znak KAŻDEGO wyrazu Q (zmienione znaki podświetlone), 2 – redukcja w kolumnach, 3 – wynik i stopień
 *   (najwyższe potęgi mogą się zredukować – stopień spada).
 * Przyciski „Wstecz” / „Dalej” w scenie przestawiają `etap` (setValue) – w lekcji `etap` musi być kontrolką
 * `controls` (np. wybór etapu), inaczej przestawiony etap „przykleiłby się” do kolejnych kroków.
 * Kolory: wyrazy podobne – ten sam kolor (niebieski, fioletowy, żółty); zmieniony znak – różowy; wynik – akcent.
 *
 * Elementy (id → YAML `parts`): "naglowek", "boki", "kratki", "skosy", "wynik", "test", "przyciski" (iloczyn);
 *   "wiersz-w", "wiersz-q", "znaki", "kolumny", "wynik", "przyciski" (roznica).
 * Stan (`params` / `state` / `controls`):
 *   tryb ("iloczyn" | "roznica"), etap (od 0),
 *   iloczyn: lewy (np. "2x-y"), gorny (np. "x^2+3xy-y^2"), test (np. "2,3" – x i y do testu liczbowego);
 *   roznica: w, q (np. "2x^3-5x^2+x-4", "2x^3+3x^2-6x+2"), dzialanie ("-" | "+").
 * Wielomiany zmiennych x i y o współczynnikach całkowitych lub dziesiętnych; potęgi zapisuj „x^2”.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, sup, useElementSize, viewWidth } from "./plansza";
import { useStepLocal } from "./zegar-skoki-wspolne";

const H = 440;
const TLO = "#0b0a17";
const GRUPY = [P.x, P.y, "#ffcc33"];

interface Jed {
  c: number;
  ex: number;
  ey: number;
}

/** „2x^3-5x^2+x-4” → lista jednomianów (bez redukcji). */
function parsuj(s: string): Jed[] {
  const src = s.replace(/\s+/g, "").replace(/−/g, "-").replace(/\*/g, "");
  const out: Jed[] = [];
  const re = /([+-]?)(\d+(?:[.,]\d+)?)?((?:[xy](?:\^\d+)?)*)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m[0] === "") {
      re.lastIndex++;
      if (re.lastIndex > src.length) break;
      continue;
    }
    const sign = m[1] === "-" ? -1 : 1;
    const num = m[2] ? Number(m[2].replace(",", ".")) : 1;
    let ex = 0;
    let ey = 0;
    const vr = /([xy])(?:\^(\d+))?/g;
    let v: RegExpExecArray | null;
    while ((v = vr.exec(m[3] ?? ""))) {
      const e = v[2] ? Number(v[2]) : 1;
      if (v[1] === "x") ex += e;
      else ey += e;
    }
    if (!m[2] && !m[3]) continue;
    out.push({ c: sign * num, ex, ey });
  }
  return out;
}

const klucz = (j: Jed) => `${j.ex},${j.ey}`;
const stopien = (j: Jed) => j.ex + j.ey;

/** Część literowa: x²y, xy², x, 1 → "". */
function litery(j: Jed): string {
  const lx = j.ex === 0 ? "" : j.ex === 1 ? "x" : `x${sup(j.ex)}`;
  const ly = j.ey === 0 ? "" : j.ey === 1 ? "y" : `y${sup(j.ey)}`;
  return lx + ly;
}

/** Jednomian ze znakiem na początku: „2x³”, „−x²y”, „5”. */
function jed(j: Jed, plus = false): string {
  const l = litery(j);
  const abs = Math.abs(j.c);
  const coef = abs === 1 && l ? "" : liczba(abs);
  const sign = j.c < 0 ? "−" : plus ? "+" : "";
  return `${sign}${coef}${l}`;
}

/** Suma jednomianów: „2x³ + 5x²y − 5xy² + y³”. */
function suma(js: Jed[]): string {
  const nz = js.filter((j) => Math.abs(j.c) > 1e-12);
  if (!nz.length) return "0";
  return nz.map((j, i) => (i === 0 ? jed(j) : `${j.c < 0 ? "−" : "+"} ${jed({ ...j, c: Math.abs(j.c) })}`)).join(" ");
}

const nwT = (v: number) => (v < 0 ? `(${liczba(v)})` : liczba(v));
const razy = (a: Jed, b: Jed): Jed => ({ c: a.c * b.c, ex: a.ex + b.ex, ey: a.ey + b.ey });

/** Redukcja: grupy wyrazów podobnych w kolejności malejącego stopnia (potem malejącej potęgi x). */
function redukuj(js: Jed[]): Jed[] {
  const m = new Map<string, Jed>();
  for (const j of js) {
    const k = klucz(j);
    const cur = m.get(k);
    if (cur) cur.c += j.c;
    else m.set(k, { ...j });
  }
  return [...m.values()].sort((a, b) => stopien(b) - stopien(a) || b.ex - a.ex);
}

const wartosc = (js: Jed[], x: number, y: number) => js.reduce((s, j) => s + j.c * x ** j.ex * y ** j.ey, 0);
const stopienW = (js: Jed[]) => {
  const nz = js.filter((j) => Math.abs(j.c) > 1e-12);
  return nz.length ? Math.max(...nz.map(stopien)) : -1;
};

/** Napis wyśrodkowany, zmniejszany tak, żeby zmieścił się w szerokości sceny. */
function Tekst({ x, y, W, size, t, kolor = P.muted, bold = false }: { x: number; y: number; W: number; size: number; t: string; kolor?: string; bold?: boolean }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={Math.min(size, (W - 20) / Math.max(1, t.length * 0.52))} fontWeight={bold ? 700 : 500} fill={kolor} fontFamily={FONT}>
      {t}
    </text>
  );
}

function Przycisk({ x, y, w, label, on, disabled }: { x: number; y: number; w: number; label: string; on: () => void; disabled?: boolean }) {
  const col = disabled ? P.dim : P.accent;
  return (
    <g
      role="button"
      aria-label={label}
      aria-disabled={disabled}
      style={{ cursor: disabled ? "default" : "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) on();
      }}
    >
      <rect x={x} y={y} width={w} height={42} rx={21} fill={col} fillOpacity={disabled ? 0.04 : 0.14} stroke={col} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + 27} textAnchor="middle" fontSize={17} fontWeight={600} fill={col} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

export default function TabelkaMnozeniaWielomianow() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "iloczyn")) === "roznica" ? "roznica" : "iloczyn";
  const lewyS = String(useSceneValue("lewy", "2x-y"));
  const gornyS = String(useSceneValue("gorny", "x^2+3xy-y^2"));
  const testS = String(useSceneValue("test", "2,3"));
  const wS = String(useSceneValue("w", "2x^3-5x^2+x-4"));
  const qS = String(useSceneValue("q", "2x^3+3x^2-6x+2"));
  const plusOp = String(useSceneValue("dzialanie", "-")) === "+";
  const etapIn = Math.max(0, Math.round(Number(useSceneValue("etap", 0)) || 0));
  const [etapLoc, setEtap] = useStepLocal<number | null>(null, `${tryb}|${etapIn}|${lewyS}|${gornyS}|${wS}|${qS}`);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 940);
  const narrow = W < 640;
  const ustawEtap = (v: number) => {
    setEtap(v);
    scene.setValue("etap", v);
  };

  const maxEtap = tryb === "iloczyn" ? 4 : 3;
  const etap = Math.min(maxEtap, etapLoc ?? etapIn);
  const przyciski = (
    <SvgPart id="przyciski" anchor={[W / 2 + 140, H - 30]}>
      <Przycisk x={W / 2 - 132} y={H - 52} w={124} label="◀ Wstecz" on={() => ustawEtap(Math.max(0, etap - 1))} disabled={etap === 0} />
      <Przycisk x={W / 2 + 8} y={H - 52} w={124} label={etap >= maxEtap ? "Od nowa" : "Dalej ▶"} on={() => ustawEtap(etap >= maxEtap ? 0 : etap + 1)} />
    </SvgPart>
  );

  if (tryb === "roznica") {
    const Wp = parsuj(wS);
    const Qp = parsuj(qS);
    const Qf = Qp.map((j) => ({ ...j, c: plusOp ? j.c : -j.c }));
    const wynik = redukuj([...Wp, ...Qf]);
    const kol = redukuj([...Wp, ...Qp].map((j) => ({ ...j, c: 1 }))).map(klucz);
    const nk = kol.length;
    const m = narrow ? 14 : 40;
    const lw = narrow ? 62 : 96;
    const cw = Math.min(150, (W - 2 * m - lw) / nk);
    const x0 = (W - (lw + nk * cw)) / 2;
    const cx = (i: number) => x0 + lw + cw * (i + 0.5);
    const fsC = Math.min(narrow ? 24 : 24, cw / 4.2);
    const yW = 124;
    const yQ = 182;
    const yF = 240;
    const yS = 312;
    const op = plusOp ? "+" : "−";
    const stW = stopienW(Wp);
    const stQ = stopienW(Qp);
    const stR = stopienW(wynik);
    const naglowek = `(${suma(Wp)}) ${op} (${suma(Qp)})`;
    const komorka = (js: Jed[], k: string) => js.find((j) => klucz(j) === k);
    const kolorZnaku = (j: Jed | undefined, orig: Jed | undefined) => (etap >= 1 && !plusOp && j && orig && Math.sign(j.c) !== Math.sign(orig.c) ? P.warn : P.text);

    return (
      <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Odejmowanie wielomianów: ${naglowek}`}>
        <SvgPart id="naglowek" anchor={[W - 24, 22]}>
          <text x={W / 2} y={40} textAnchor="middle" fontSize={Math.min(narrow ? 22 : 24, (W - 20) / (naglowek.length * 0.56))} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY}>
            {naglowek}
          </text>
          <Tekst
            x={W / 2}
            y={72}
            W={W}
            size={narrow ? 18 : 16}
            t={etap === 0
              ? plusOp
                ? "plus przed nawiasem – znaki zostają"
                : "minus przed nawiasem = mnożenie przez (−1)"
              : etap === 1
                ? plusOp
                  ? "opuszczamy nawias – znaki bez zmian"
                  : "opuszczamy nawias: KAŻDY znak w środku na przeciwny"
                : "redukujemy w kolumnach te same potęgi"}
          />
        </SvgPart>

        <SvgPart id="kolumny" anchor={[x0 + lw + nk * cw + 12, 96]}>
          <g pointerEvents="none">
            {kol.map((k, i) => {
              const [ex, ey] = k.split(",").map(Number) as [number, number];
              const l = litery({ c: 1, ex, ey }) || "liczby";
              return (
                <g key={k}>
                  <rect x={cx(i) - cw / 2 + 3} y={86} width={cw - 6} height={etap >= 2 ? yS - 86 + 26 : yF - 86 + 26} rx={10} fill={P.x} fillOpacity={etap >= 2 ? 0.07 : 0.03} />
                  <text x={cx(i)} y={100} textAnchor="middle" fontSize={narrow ? 16 : 15} fill={P.x} fontFamily={FONT}>
                    {l}
                  </text>
                </g>
              );
            })}
          </g>
        </SvgPart>

        <SvgPart id="wiersz-w" anchor={[x0 + 16, yW - 30]}>
          <g pointerEvents="none" fontFamily={FONT}>
            {kol.map((k, i) => {
              const j = komorka(Wp, k);
              return j ? (
                <text key={k} x={cx(i)} y={yW + 8} textAnchor="middle" fontSize={fsC} fontWeight={700} fill={P.text}>
                  {jed(j, i > 0)}
                </text>
              ) : null;
            })}
          </g>
        </SvgPart>

        <SvgPart id="wiersz-q" anchor={[x0 + 16, yQ - 30]}>
          <g pointerEvents="none" fontFamily={FONT}>
            <text x={x0 + lw + 4} y={yQ + 9} textAnchor="end" fontSize={fsC * 1.2} fontWeight={700} fill={etap >= 1 ? P.dim : P.warn} fontFamily={FONT}>
              {`${op} (`}
            </text>
            <text x={x0 + lw + nk * cw + 2} y={yQ + 9} fontSize={fsC * 1.25} fill={etap >= 1 ? P.dim : P.warn} fontFamily={FONT}>
              )
            </text>
            {kol.map((k, i) => {
              const j = komorka(Qp, k);
              return j ? (
                <text key={k} x={cx(i)} y={yQ + 8} textAnchor="middle" fontSize={fsC} fontWeight={600} fill={etap >= 1 ? P.dim : P.text}>
                  {jed(j, i > 0)}
                </text>
              ) : null;
            })}
          </g>
        </SvgPart>

        {etap >= 1 && (
          <SvgPart id="znaki" anchor={[x0 + lw + nk * cw + 12, yF - 6]}>
            <g pointerEvents="none" fontFamily={FONT}>
              {kol.map((k, i) => {
                const j = komorka(Qf, k);
                const o = komorka(Qp, k);
                return j ? (
                  <g key={k}>
                    <path d={`M${cx(i)},${yQ + 18} v${yF - yQ - 46}`} stroke={kolorZnaku(j, o)} strokeWidth={1.6} strokeDasharray="3 4" />
                    <text x={cx(i)} y={yF + 8} textAnchor="middle" fontSize={fsC} fontWeight={700} fill={kolorZnaku(j, o)}>
                      {jed(j, true)}
                    </text>
                  </g>
                ) : null;
              })}
            </g>
          </SvgPart>
        )}

        {etap >= 2 && (
          <SvgPart id="wynik" anchor={[x0 + 16, yS + 40]}>
            <g pointerEvents="none" fontFamily={FONT}>
              <line x1={x0 + lw - 6} x2={x0 + lw + nk * cw} y1={yS - 34} y2={yS - 34} stroke={P.line} strokeWidth={2} />
              <text x={x0 + lw - 12} y={yS + 8} textAnchor="end" fontSize={narrow ? 18 : 18} fontWeight={700} fill={P.muted}>
                =
              </text>
              {kol.map((k, i) => {
                const j = komorka(wynik, k);
                const zero = !j || Math.abs(j.c) < 1e-12;
                return (
                  <text key={k} x={cx(i)} y={yS + 8} textAnchor="middle" fontSize={fsC} fontWeight={700} fill={zero ? P.warn : P.accent}>
                    {zero ? "0" : jed(j!, i > 0)}
                  </text>
                );
              })}
              {etap >= 3 && (
                <>
                  <text x={W / 2} y={yS + 50} textAnchor="middle" fontSize={narrow ? 22 : 22} fontWeight={700} fill={P.accent}>
                    {`= ${suma(wynik)}`}
                  </text>
                  <Tekst
                    x={W / 2}
                    y={yS + 78}
                    W={W}
                    size={narrow ? 18 : 16}
                    kolor={stR < Math.max(stW, stQ) ? P.warn : P.muted}
                    t={
                      stR < Math.max(stW, stQ)
                        ? `stopień spadł: ${Math.max(stW, stQ)} → ${stR < 0 ? "brak (wielomian zerowy)" : stR} – najwyższe wyrazy się zredukowały`
                        : `stopień wyniku: ${stR} (nie większy niż ${Math.max(stW, stQ)})`
                    }
                  />
                </>
              )}
            </g>
          </SvgPart>
        )}
        {przyciski}
      </SvgStage>
    );
  }

  /* ── iloczyn ── */
  const Lp = parsuj(lewyS);
  const Gp = parsuj(gornyS);
  const nr = Lp.length;
  const nc = Gp.length;
  const cells = Lp.map((l) => Gp.map((g) => razy(l, g)));
  const flat = cells.flat();
  const wynik = redukuj(flat);
  // grupy wyrazów podobnych z co najmniej dwiema kratkami → kolor
  const liczebnosc = new Map<string, number>();
  flat.forEach((j) => liczebnosc.set(klucz(j), (liczebnosc.get(klucz(j)) ?? 0) + 1));
  const kolorGrupy = new Map<string, string>();
  wynik.forEach((j) => {
    if ((liczebnosc.get(klucz(j)) ?? 0) >= 2) kolorGrupy.set(klucz(j), GRUPY[kolorGrupy.size % GRUPY.length]!);
  });
  const [tx, ty] = testS.split(/[;,]/).map((v) => Number(v.trim())) as [number, number];
  const tX = Number.isFinite(tx) ? tx : 2;
  const tY = Number.isFinite(ty) ? ty : 3;
  const maY = [...Lp, ...Gp].some((j) => j.ey > 0);
  const vL = wartosc(Lp, tX, tY);
  const vG = wartosc(Gp, tX, tY);
  const vR = wartosc(wynik, tX, tY);

  const m = narrow ? 12 : 40;
  const hw = narrow ? 70 : 92;
  const cw = Math.min(narrow ? 140 : 160, (W - 2 * m - hw) / nc);
  const hh = 46;
  const ch = nr > 2 ? 50 : 56;
  const tw = hw + nc * cw;
  const tx0 = (W - tw) / 2;
  const ty0 = 62;
  const fsCell = Math.min(narrow ? 23 : 22, cw / 4.4);
  const naglowek = `(${suma(Lp)})(${suma(Gp)})`;
  const yInfo = ty0 + hh + nr * ch + 34;
  const stL = stopienW(Lp);
  const stG = stopienW(Gp);
  const stR = stopienW(wynik);
  const wyrRed = wynik.filter((j) => (liczebnosc.get(klucz(j)) ?? 0) >= 2);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Mnożenie wielomianów ${naglowek}`}>
      <SvgPart id="naglowek" anchor={[W - 24, 22]}>
        <text x={W / 2} y={40} textAnchor="middle" fontSize={Math.min(narrow ? 24 : 26, (W - 20) / (naglowek.length * 0.58))} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY}>
          {naglowek}
        </text>
      </SvgPart>

      {/* boki: wyrazy czynników */}
      <SvgPart id="boki" anchor={[tx0 + 12, ty0 + 14]}>
        <g pointerEvents="none" fontFamily={FONT}>
          <rect x={tx0} y={ty0} width={hw} height={hh} fill="rgba(255,255,255,0.03)" stroke={P.faint} />
          <text x={tx0 + hw / 2} y={ty0 + hh / 2 + 6} textAnchor="middle" fontSize={20} fill={P.dim}>
            ×
          </text>
          {Gp.map((g, i) => (
            <g key={`g${i}`}>
              <rect x={tx0 + hw + i * cw} y={ty0} width={cw} height={hh} fill="rgba(255,255,255,0.05)" stroke={P.faint} />
              <text x={tx0 + hw + i * cw + cw / 2} y={ty0 + hh / 2 + 7} textAnchor="middle" fontSize={fsCell} fontWeight={700} fill={P.text}>
                {jed(g, i > 0)}
              </text>
            </g>
          ))}
          {Lp.map((l, i) => (
            <g key={`l${i}`}>
              <rect x={tx0} y={ty0 + hh + i * ch} width={hw} height={ch} fill="rgba(255,255,255,0.05)" stroke={P.faint} />
              <text x={tx0 + hw / 2} y={ty0 + hh + i * ch + ch / 2 + 7} textAnchor="middle" fontSize={fsCell} fontWeight={700} fill={P.text}>
                {jed(l, i > 0)}
              </text>
            </g>
          ))}
        </g>
      </SvgPart>

      {/* kratki */}
      <SvgPart id="kratki" anchor={[tx0 + tw + 14, ty0 + hh + 10]}>
        {cells.map((row, i) =>
          row.map((c, j) => {
            const col = etap >= 2 ? (kolorGrupy.get(klucz(c)) ?? P.text) : P.text;
            const x = tx0 + hw + j * cw;
            const y = ty0 + hh + i * ch;
            return (
              <g key={`${i}-${j}`} pointerEvents="none">
                <rect x={x} y={y} width={cw} height={ch} fill={etap >= 2 && kolorGrupy.has(klucz(c)) ? col : "transparent"} fillOpacity={0.12} stroke={P.faint} />
                {etap >= 1 && (
                  <text x={x + cw / 2} y={y + ch / 2 + 7} textAnchor="middle" fontSize={fsCell} fontWeight={700} fill={col} fontFamily={FONT}>
                    {jed(c, true)}
                  </text>
                )}
              </g>
            );
          }),
        )}
      </SvgPart>

      {/* skosy: wyrazy podobne */}
      {etap >= 2 && (
        <SvgPart id="skosy" anchor={[tx0 + hw - 14, ty0 + hh + nr * ch + 14]}>
          <g pointerEvents="none">
            {[...kolorGrupy.entries()].map(([k, col]) => {
              const pos: [number, number][] = [];
              cells.forEach((row, i) => row.forEach((c, j) => klucz(c) === k && pos.push([tx0 + hw + j * cw + cw / 2, ty0 + hh + i * ch + ch / 2])));
              if (pos.length < 2) return null;
              const d = pos.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join("");
              return <path key={k} d={d} fill="none" stroke={col} strokeWidth={14} strokeOpacity={0.16} strokeLinecap="round" strokeLinejoin="round" />;
            })}
          </g>
        </SvgPart>
      )}

      {/* opis pod tabelką */}
      <g pointerEvents="none" fontFamily={FONT}>
        {etap === 0 && (
          <Tekst x={W / 2} y={yInfo} W={W} size={narrow ? 19 : 18} t={`${nr} × ${nc} = ${nr * nc} kratek – ${nr * nc} iloczynów`} />
        )}
        {etap === 1 && (
          <Tekst x={W / 2} y={yInfo} W={W} size={narrow ? 19 : 18} t="kratka = wyraz z lewej × wyraz z góry" />
        )}
        {etap === 2 && (
          <Tekst x={W / 2} y={yInfo} W={W} size={narrow ? 19 : 18} t={kolorGrupy.size ? "ten sam kolor = wyrazy podobne (na skosach)" : "brak wyrazów podobnych – nic się nie redukuje"} />
        )}
      </g>

      {etap >= 3 && (
        <SvgPart id="wynik" anchor={[W - 30, yInfo - 4]}>
          <g pointerEvents="none" fontFamily={FONT}>
            {wyrRed.slice(0, 3).map((j, i) => {
              const sk = flat.filter((c) => klucz(c) === klucz(j));
              const t = `${sk.map((c, k) => (k === 0 ? jed(c) : `${c.c < 0 ? "−" : "+"} ${jed({ ...c, c: Math.abs(c.c) })}`)).join(" ")} = ${jed(j)}`;
              return (
                <text key={klucz(j)} x={W / 2} y={yInfo + i * 26} textAnchor="middle" fontSize={narrow ? 19 : 18} fontWeight={600} fill={kolorGrupy.get(klucz(j)) ?? P.text}>
                  {t}
                </text>
              );
            })}
            <Tekst x={W / 2} y={yInfo + Math.min(3, wyrRed.length) * 26 + 2} W={W} size={narrow ? 21 : 20} t={`= ${suma(wynik)}`} kolor={P.accent} bold />
            {etap === 3 && <Tekst x={W / 2} y={yInfo + Math.min(3, wyrRed.length) * 26 + 30} W={W} size={narrow ? 18 : 17} t={`stopień: ${stL} + ${stG} = ${stR}`} />}
          </g>
        </SvgPart>
      )}

      {etap >= 4 && (
        <SvgPart id="test" anchor={[W - 30, H - 96]}>
          <g pointerEvents="none" fontFamily={FONT}>
            {(() => {
              const t = `test dla x = ${liczba(tX)}${maY ? `, y = ${liczba(tY)}` : ""}:  przed: ${nwT(vL)} · ${nwT(vG)} = ${liczba(vL * vG)},  po: ${liczba(vR)}`;
              return (
                <text x={W / 2} y={H - 92} textAnchor="middle" fontSize={Math.min(narrow ? 18 : 17, (W - 16) / (t.length * 0.52))} fill={P.text}>
                  {t}
                </text>
              );
            })()}
            <text x={W / 2} y={H - 66} textAnchor="middle" fontSize={narrow ? 20 : 19} fontWeight={700} fill={Math.abs(vL * vG - vR) < 1e-9 ? P.accent : P.warn}>
              {Math.abs(vL * vG - vR) < 1e-9 ? `${liczba(vR)} = ${liczba(vR)} ✓ – wymnożone bez błędu` : "wyniki się różnią – szukaj błędu"}
            </text>
          </g>
        </SvgPart>
      )}
      {przyciski}
    </SvgStage>
  );
}
