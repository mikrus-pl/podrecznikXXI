/**
 * Elektroskop: elektryzowanie przez dotyk i indukcja elektrostatyczna (SVG, bez three.js).
 * zespół: f8
 *
 * Widok z boku: metalowa kulka na metalowym pręcie, pręt przechodzi przez izolator (korek) do szklanej
 * obudowy, na dole dwa cienkie listki. Z prawej uczeń przysuwa naelektryzowaną laskę (przeciąganie albo suwak
 * `odleglosc`); z lewej może dotknąć kulki palcem (uziemienie – połączenie z Ziemią przez ciało).
 *
 * Model (liczony, nie rysowany „na oko”): metal elektroskopu to jeden przewodnik o wspólnym potencjale V,
 * podzielony na dwie części – górną (kulka) i dolną (listki). Laska działa na kulkę przez „sprzężenie” I(d):
 *   I = znak(laski) · |Q_laski| · (1 − d/100)²   (w porcjach ładunku; przy dotknięciu |I| = |Q_laski|),
 *   V = (Q + I) / 2,  ładunek listków q_L = V,  ładunek kulki q_K = Q − q_L,
 * gdzie Q – całkowity ładunek elektroskopu. Uziemienie wymusza V = 0, czyli Q = −I (elektrony odpływają do Ziemi
 * albo z niej przypływają), a listki są wtedy obojętne. Po oderwaniu palca Q zostaje; po odsunięciu laski
 * ładunek rozkłada się po całym metalu i listki się rozchylają (elektryzowanie przez indukcję).
 * Dotknięcie laską (d = 0) wyrównuje ładunek: elektroskop dostaje połowę różnicy (Q_laski − Q), laska traci tyle
 * samo – ładunek się nie tworzy i nie znika. Kąt listków rośnie z |q_L| (do 60°).
 * Ładunki są w „porcjach”: jeden znak na rysunku to wiele miliardów elektronów (trzeba to nazwać w `caption`).
 * Widok „wszystkie”: w każdej części metalu 4 jony dodatnie (stoją) i tyle elektronów, ile wynika z modelu –
 * elektrony przesuwają się między kulką a listkami. Widok „nadmiar”: tylko nadmiar (−) i niedobór (+) elektronów.
 *
 * Elementy (id → YAML `parts`): "kulka", "pret", "izolator", "obudowa", "listki", "laska", "palec",
 *   "elektrony", "jony".
 * Stan (`controls` / `state` / `params`):
 *   laska      "brak" | "ujemna" | "dodatnia"  – laska plastikowa potarta wełną (−) albo szklana potarta jedwabiem (+)
 *   odleglosc  0–100 (100 = daleko, 0 = laska dotyka kulki), domyślnie 100
 *   ladunek    ładunek elektroskopu na początku kroku, −4…4 porcje (domyślnie 0); zmiany w trakcie są lokalne
 *              i wracają do tej wartości przy zmianie kroku
 *   laskaLadunek ładunek laski na początku kroku, 0–4 porcje (domyślnie 4 – świeżo potarta); „potrzyj laskę” – znów 4
 *   uziemienie bool – palec dotyka kulki (domyślnie false)
 *   widok      "wszystkie" | "nadmiar" (domyślnie "wszystkie")
 *   znakLaski  bool – pokazuj znak ładunku laski i jej materiał (false: szare „?” i napis „laska” – zagadka), domyślnie true
 *   podzialka  bool – podziałka kąta za listkami (domyślnie true)
 */
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, svgPoint, useElementSize, viewWidth } from "./svg-wspolne";

const H = 460;
const N_JON = 4; // jony dodatnie w każdej części metalu
const Q_LASKI = 4; // ładunek świeżo potartej laski (porcje)
const R_KULKI = 36;
const L_LISTKA = 92;
const GOLD = "#e7c46a";
const SZKLO = "rgba(160,190,255,0.08)";
const IZOLATOR = "#9a7650";

const znak = (q: number) => (q > 0 ? 1 : q < 0 ? -1 : 0);
const katListkow = (q: number) => Math.min(60, 22 * Math.pow(Math.abs(q), 0.8));

type Pt = { x: number; y: number };

/** Liczba po polsku z dopasowaną odmianą: „1 porcja”, „2 porcje”, „5 porcji”. */
function porcje(n: number) {
  const a = Math.abs(n);
  const w = a === 1 ? "porcja" : a % 10 >= 2 && a % 10 <= 4 && (a % 100 < 12 || a % 100 > 14) ? "porcje" : "porcji";
  return `${a} ${w}`;
}

function Ladunek({ p, plus, r = 6.5, opacity = 1 }: { p: Pt; plus: boolean; r?: number; opacity?: number }) {
  const c = plus ? F.plus : F.minus;
  return (
    <g opacity={opacity}>
      <circle cx={p.x} cy={p.y} r={r} fill={c} fillOpacity={0.9} stroke={F.ink} strokeWidth={1} />
      <line x1={p.x - r * 0.55} y1={p.y} x2={p.x + r * 0.55} y2={p.y} stroke={F.ink} strokeWidth={1.8} />
      {plus && <line x1={p.x} y1={p.y - r * 0.55} x2={p.x} y2={p.y + r * 0.55} stroke={F.ink} strokeWidth={1.8} />}
    </g>
  );
}

/** Elektron, który płynnie przesuwa się do nowego miejsca (CSS transition na transform). */
function Elektron({ p, ruch }: { p: Pt; ruch: boolean }) {
  return (
    <g style={{ transform: `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`, transition: ruch ? "transform 0.9s ease-in-out" : undefined }}>
      <Ladunek p={{ x: 0, y: 0 }} plus={false} r={6} />
    </g>
  );
}

export default function Elektroskop() {
  const scene = useScene();
  const laska = String(useSceneValue("laska", "brak"));
  const d = clamp(Number(useSceneValue("odleglosc", 100)) || 0, 0, 100);
  const ladunekKroku = clamp(Math.round(Number(useSceneValue("ladunek", 0)) || 0), -N_JON, N_JON);
  const laskaKroku = clamp(Math.round(Number(useSceneValue("laskaLadunek", Q_LASKI)) || 0), 0, Q_LASKI);
  const uziemienie = !!useSceneValue("uziemienie", false);
  const widok = String(useSceneValue("widok", "wszystkie"));
  const podzialka = !!useSceneValue("podzialka", true);
  const znakWidac = useSceneValue<unknown>("znakLaski", true) !== false;

  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 820, 720);
  const ruch = scene.motion > 0;

  /* ── stan lokalny: ładunek elektroskopu i laski; wraca do ustawień kroku przy zmianie kroku ── */
  const znakLaski = laska === "ujemna" ? -1 : laska === "dodatnia" ? 1 : 0;
  const [Q, setQ] = useState(ladunekKroku);
  const [qLaski, setQLaski] = useState(znakLaski * laskaKroku);
  const krok = `${scene.step}|${ladunekKroku}|${laskaKroku}`;
  const ostatniKrok = useRef(krok);
  const ostatniaLaska = useRef(laska);
  const ostatnieD = useRef(d);
  const reset = useRef(0);
  useEffect(() => {
    const nowyKrok = ostatniKrok.current !== krok;
    const nowaLaska = ostatniaLaska.current !== laska;
    ostatniKrok.current = krok;
    ostatniaLaska.current = laska;
    const byloD = ostatnieD.current;
    ostatnieD.current = d;
    if (nowyKrok) {
      reset.current = performance.now();
      setQ(ladunekKroku);
      setQLaski(znakLaski * laskaKroku);
      return;
    }
    if (nowaLaska) {
      setQLaski(znakLaski * Q_LASKI);
      return;
    }
    // dotknięcie laską (tylko wtedy, gdy uczeń sam do niej doprowadził – nie przy wejściu w krok,
    // bo wtedy widżet ustawia suwak `odleglosc` chwilę po zmianie kroku)
    if (byloD > 0 && d === 0 && znakLaski !== 0 && performance.now() - reset.current > 400) {
      const t = Math.trunc((qLaski - Q) / 2);
      if (t !== 0) {
        setQ(clamp(Q + t, -N_JON, N_JON));
        setQLaski(qLaski - t);
      }
    }
  }, [krok, laska, d]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── model ── */
  const f = (1 - d / 100) ** 2;
  const I = znakLaski === 0 ? 0 : znak(qLaski) * Math.abs(qLaski) * f;
  const Qz = uziemienie ? clamp(Math.round(-I), -N_JON, N_JON) : Q;
  useEffect(() => {
    if (uziemienie && Q !== Qz) setQ(Qz);
  }, [uziemienie, Qz, Q]);
  const qL = uziemienie ? 0 : (Qz + I) / 2; // ładunek listków (ciągły)
  const rL = clamp(Math.round(qL), -N_JON, N_JON); // ładunek listków w porcjach
  const rK = Qz - rL; // ładunek kulki w porcjach
  const kat = katListkow(qL);

  /* ── geometria ── */
  const cx = Math.max(118, Math.round(W * 0.32));
  const by = 112; // środek kulki
  const yKorek = 196;
  const yZawias = 296;
  const obX = 96;
  const dlugLaski = clamp(W * 0.3, 120, 190);
  const maxGap = Math.max(60, W - (cx + R_KULKI + 2) - dlugLaski - 12);
  const xCzubek = cx + R_KULKI + 2 + (d / 100) * maxGap;

  const listek = (s: 1 | -1, t: number): Pt => {
    const a = (s * kat * Math.PI) / 180;
    return { x: cx + s * 3 + Math.sin(a) * t * L_LISTKA, y: yZawias + Math.cos(a) * t * L_LISTKA };
  };
  const obokListka = (s: 1 | -1, t: number, off: number): Pt => {
    const a = (s * kat * Math.PI) / 180;
    const p = listek(s, t);
    return { x: p.x + Math.cos(a) * off * s, y: p.y - Math.sin(a) * off * s };
  };

  // miejsca na ładunki
  const jonyKulki: Pt[] = [
    { x: cx - 10, y: by - 10 },
    { x: cx + 10, y: by - 10 },
    { x: cx - 10, y: by + 10 },
    { x: cx + 10, y: by + 10 },
  ];
  const elKulki: Pt[] = Array.from({ length: 8 }, (_, i) => {
    const a = ((22.5 + i * 45) * Math.PI) / 180;
    return { x: cx + Math.cos(a) * 25, y: by + Math.sin(a) * 25 };
  });
  const jonyListkow: Pt[] = [listek(-1, 0.38), listek(1, 0.38), listek(-1, 0.74), listek(1, 0.74)];
  const elListkow: Pt[] = [
    obokListka(-1, 0.2, 11),
    obokListka(1, 0.2, 11),
    obokListka(-1, 0.56, 11),
    obokListka(1, 0.56, 11),
    obokListka(-1, 0.9, 11),
    obokListka(1, 0.9, 11),
    obokListka(-1, 0.38, 22),
    obokListka(1, 0.38, 22),
  ];

  const eK = N_JON - rK; // elektrony w kulce
  const eL = N_JON - rL; // elektrony w listkach
  const wszystkich = Math.max(0, eK + eL);
  const elektrony: Pt[] = [];
  for (let i = 0; i < wszystkich; i++) {
    if (i < eK) elektrony.push(elKulki[i % 8]!);
    else elektrony.push(elListkow[(wszystkich - 1 - i) % 8]!);
  }

  /* ── przeciąganie laski ── */
  const svgRef = useRef<SVGSVGElement | null>(null);
  const chwyt = useRef(0);
  const onDown = (e: RPointerEvent<SVGGElement>) => {
    const svg = (e.currentTarget as SVGGElement).ownerSVGElement;
    svgRef.current = svg;
    const p = svgPoint(svg, e.clientX, e.clientY);
    chwyt.current = p ? p.x - xCzubek : 0;
    (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent<SVGGElement>) => {
    if (!(e.currentTarget as SVGGElement).hasPointerCapture(e.pointerId)) return;
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!p) return;
    const x = p.x - chwyt.current;
    const v = Math.round(clamp(((x - (cx + R_KULKI + 2)) / maxGap) * 100, 0, 100));
    if (v !== d) scene.setValue("odleglosc", v);
  };

  /* ── napisy ── */
  const stanListkow = kat < 6 ? "opadły" : kat < 30 ? "lekko rozchylone" : "mocno rozchylone";
  const xPanel = cx + obX + 14;

  const symbolL = (n: number): Pt[] =>
    Array.from({ length: Math.abs(n) }, (_, i) => (i % 2 === 0 ? listek(-1, 0.3 + 0.2 * Math.floor(i / 2)) : listek(1, 0.3 + 0.2 * Math.floor(i / 2))));
  const symbolK = (n: number): Pt[] =>
    Array.from({ length: Math.abs(n) }, (_, i) => {
      const a = ((-90 + i * (360 / Math.max(1, Math.abs(n)))) * Math.PI) / 180;
      return Math.abs(n) === 1 ? { x: cx, y: by } : { x: cx + Math.cos(a) * 17, y: by + Math.sin(a) * 17 };
    });

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Elektroskop i naelektryzowana laska">
      {/* obudowa */}
      <SvgPart id="obudowa" anchor={[cx - obX + 14, 400]}>
        <rect x={cx - obX} y={yKorek + 10} width={obX * 2} height={H - yKorek - 40} rx={26} fill={SZKLO} stroke="rgba(190,210,255,0.35)" strokeWidth={2} />
        <rect x={cx - obX - 14} y={H - 34} width={obX * 2 + 28} height={14} rx={5} fill="#2a2840" stroke={F.line} />
      </SvgPart>

      {/* podziałka kąta */}
      {podzialka && (
        <g pointerEvents="none">
          {[0, 15, 30, 45, 60].map((a) => {
            const r1 = L_LISTKA + 6;
            const r2 = a % 30 === 0 ? L_LISTKA + 16 : L_LISTKA + 12;
            return [-1, 1].map((s) => {
              const ar = (s * a * Math.PI) / 180;
              return (
                <line
                  key={`${a}${s}`}
                  x1={cx + Math.sin(ar) * r1}
                  y1={yZawias + Math.cos(ar) * r1}
                  x2={cx + Math.sin(ar) * r2}
                  y2={yZawias + Math.cos(ar) * r2}
                  stroke={F.dim}
                  strokeWidth={1.4}
                />
              );
            });
          })}
          <path
            d={`M${cx - Math.sin(Math.PI / 3) * (L_LISTKA + 6)},${yZawias + Math.cos(Math.PI / 3) * (L_LISTKA + 6)} A${L_LISTKA + 6},${L_LISTKA + 6} 0 0 0 ${cx + Math.sin(Math.PI / 3) * (L_LISTKA + 6)},${yZawias + Math.cos(Math.PI / 3) * (L_LISTKA + 6)}`}
            fill="none"
            stroke={F.dim}
            strokeWidth={1.2}
          />
        </g>
      )}

      {/* pręt */}
      <SvgPart id="pret" anchor={[cx + 30, 250]}>
        <rect x={cx - 4} y={by + R_KULKI - 4} width={8} height={yZawias - by - R_KULKI + 6} rx={3} fill={F.metal} />
      </SvgPart>

      {/* izolator (korek) */}
      <SvgPart id="izolator" anchor={[cx - 52, yKorek + 2]}>
        <rect x={cx - 26} y={yKorek - 6} width={52} height={24} rx={6} fill={IZOLATOR} stroke="#5a4430" strokeWidth={1.5} />
        <rect x={cx - 4} y={yKorek - 6} width={8} height={24} fill={F.metal} />
      </SvgPart>

      {/* listki */}
      <SvgPart id="listki" anchor={[cx + 74, yZawias + 66]}>
        {([-1, 1] as const).map((s) => {
          const a = listek(s, 0);
          const b = listek(s, 1);
          return (
            <line
              key={s}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={GOLD}
              strokeWidth={7}
              strokeLinecap="round"
              style={{ transition: ruch ? "all 0.9s ease-in-out" : undefined }}
            />
          );
        })}
        <circle cx={cx} cy={yZawias} r={5} fill={F.metal} />
      </SvgPart>

      {/* kulka */}
      <SvgPart id="kulka" anchor={[cx - R_KULKI - 6, by - R_KULKI]}>
        <circle cx={cx} cy={by} r={R_KULKI} fill="#8d93b8" stroke={F.metal} strokeWidth={2} />
        <circle cx={cx - 12} cy={by - 13} r={9} fill="#ffffff" fillOpacity={0.16} />
      </SvgPart>

      {/* ładunki w metalu */}
      {widok === "wszystkie" ? (
        <>
          <SvgPart id="jony" anchor={[cx - 52, yZawias + 30]}>
            {[...jonyKulki, ...jonyListkow].map((p, i) => (
              <Ladunek key={i} p={p} plus r={6} />
            ))}
          </SvgPart>
          <SvgPart id="elektrony" anchor={[cx + 52, by + 30]}>
            {elektrony.map((p, i) => (
              <Elektron key={i} p={p} ruch={ruch} />
            ))}
          </SvgPart>
        </>
      ) : (
        <SvgPart id="elektrony" anchor={[cx + 52, by + 30]}>
          {symbolK(rK).map((p, i) => (
            <Ladunek key={`k${i}`} p={p} plus={rK > 0} />
          ))}
          {symbolL(rL).map((p, i) => (
            <Ladunek key={`l${i}`} p={p} plus={rL > 0} />
          ))}
        </SvgPart>
      )}

      {/* palec – połączenie z Ziemią */}
      <SvgPart id="palec" anchor={[cx - R_KULKI - 44, by - 34]}>
        {uziemienie ? (
          <g>
            <rect x={cx - R_KULKI - 78} y={by - 11} width={80} height={22} rx={11} fill="#d9a888" stroke="#a87b60" strokeWidth={1.5} />
            <rect x={cx - R_KULKI - 16} y={by - 8} width={12} height={16} rx={5} fill="#f3cdb6" />
            <text x={cx - R_KULKI - 40} y={by + 32} textAnchor="middle" fontSize={16} fill={F.muted} fontFamily={FONT}>
              palec
            </text>
          </g>
        ) : (
          <rect x={cx - R_KULKI - 78} y={by - 11} width={0} height={0} fill="none" />
        )}
      </SvgPart>

      {/* laska */}
      {znakLaski !== 0 && (
        <SvgPart id="laska" anchor={[xCzubek + dlugLaski * 0.55, by - 30]}>
          <g
            role="slider"
            aria-label="Laska – przeciągnij w lewo albo w prawo"
            aria-valuenow={d}
            style={{ cursor: "grab", touchAction: "none" }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={(e) => (e.currentTarget as SVGGElement).releasePointerCapture(e.pointerId)}
          >
            <rect x={xCzubek - 4} y={by - 26} width={dlugLaski + 8} height={52} fill="transparent" />
            <rect
              x={xCzubek}
              y={by - 9}
              width={dlugLaski}
              height={18}
              rx={9}
              fill={!znakWidac ? "#4a4860" : znakLaski < 0 ? "#3d3f57" : "rgba(200,225,255,0.28)"}
              stroke={!znakWidac ? "#7a7896" : znakLaski < 0 ? "#6c6f92" : "rgba(220,235,255,0.6)"}
              strokeWidth={1.5}
            />
            <rect x={xCzubek + dlugLaski * 0.68} y={by - 11} width={dlugLaski * 0.32} height={22} rx={8} fill="#5b4a3a" />
            {znakWidac
              ? Array.from({ length: Math.abs(qLaski) }, (_, i) => <Ladunek key={i} p={{ x: xCzubek + 12 + i * 15, y: by }} plus={qLaski > 0} r={6} />)
              : Array.from({ length: Math.abs(qLaski) }, (_, i) => (
                  <text key={i} x={xCzubek + 12 + i * 15} y={by + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={F.muted} fontFamily={FONT}>
                    ?
                  </text>
                ))}
          </g>
          <text x={xCzubek + dlugLaski / 2} y={by - 22} textAnchor="middle" fontSize={16} fill={F.muted} fontFamily={FONT}>
            {!znakWidac ? "laska" : znakLaski < 0 ? "laska plastikowa" : "laska szklana"}
          </text>
          {d === 0 && (
            <text x={xCzubek + dlugLaski / 2} y={by + 32} textAnchor="middle" fontSize={16} fill={F.accent} fontFamily={FONT}>
              dotyka kulki
            </text>
          )}
        </SvgPart>
      )}

      {/* odczyty – z prawej strony obudowy */}
      <g pointerEvents="none" fontFamily={FONT}>
        <text x={xPanel} y={258} fontSize={16} fill={F.muted}>
          elektroskop
        </text>
        <text x={xPanel} y={283} fontSize={17} fontWeight={600} fill={Qz === 0 ? F.text : F.accent}>
          {Qz === 0 ? "obojętny" : Qz < 0 ? "ładunek ujemny" : "ładunek dodatni"}
        </text>
        {Qz !== 0 && (
          <text x={xPanel} y={306} fontSize={16} fill={F.text}>
            {`${Qz < 0 ? "nadmiar" : "niedobór"} el.: ${porcje(Qz)}`}
          </text>
        )}
        <text x={xPanel} y={340} fontSize={16} fill={F.muted}>
          listki
        </text>
        <text x={xPanel} y={363} fontSize={17} fill={F.text}>
          {stanListkow}
        </text>
      </g>

      {znakLaski !== 0 && (
        <Btn x={W - 184} y={16} w={170} label="potrzyj laskę" on={() => setQLaski(znakLaski * Q_LASKI)} />
      )}
    </SvgStage>
  );
}
