import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { GlossaryProvider, useGlossaryAnnotator } from "./GlossaryContext";
import "./HomeDemo.css";

type Mode = "fala" | "ulamek" | "slownik";

/* ───── 1. Fala elektromagnetyczna i foton (fizyka kl. VII) ───── */

interface SpectrumInfo {
  lambdaNm: number;
  energyEv: number;
  band: string;
  color: string;
  visible: boolean;
  note: string;
}

/** Zwraca realistyczne parametry fizyczne dla suwaka częstotliwości 0..100 (podczerwień → widzialne → ultrafiolet). */
function spectrumAt(t: number): SpectrumInfo {
  // Mapa częstotliwości: niska (950 nm, IR) → wysoka (290 nm, UV)
  const lambdaNm = Math.round(950 - (t / 100) * 660);
  const energyEv = 1239.84 / lambdaNm;

  if (lambdaNm > 700) {
    return {
      lambdaNm,
      energyEv,
      band: "podczerwień (niewidzialna)",
      color: "#c45b4d",
      visible: false,
      note: "To ta sama fala elektromagnetyczna – dla ludzkiego oka ma za długą falę, ale czujemy ją jako ciepło.",
    };
  }
  if (lambdaNm > 620) {
    return {
      lambdaNm,
      energyEv,
      band: "światło czerwone",
      color: "#ef5b5b",
      visible: true,
      note: "Najdłuższe fale, które odbiera oko. Pojedynczy foton niesie tu najmniejszą porcję energii w świetle widzialnym.",
    };
  }
  if (lambdaNm > 585) {
    return {
      lambdaNm,
      energyEv,
      band: "światło pomarańczowe",
      color: "#f29448",
      visible: true,
      note: "Ładunek drga szybciej, więc grzbiety fali zbliżają się do siebie, a energia pojedynczego fotonu rośnie.",
    };
  }
  if (lambdaNm > 555) {
    return {
      lambdaNm,
      energyEv,
      band: "światło żółte",
      color: "#ecc854",
      visible: true,
      note: "Światło i fale radiowe to nie dwa różne zjawiska – różnią się wyłącznie częstotliwością drgań.",
    };
  }
  if (lambdaNm > 495) {
    return {
      lambdaNm,
      energyEv,
      band: "światło zielone",
      color: "#57d996",
      visible: true,
      note: "W tym zakresie oko człowieka jest najczulsze. Krótsza długość fali λ oznacza wyższą energię każdego fotonu.",
    };
  }
  if (lambdaNm > 450) {
    return {
      lambdaNm,
      energyEv,
      band: "światło niebieskie",
      color: "#58a6ff",
      visible: true,
      note: "Krótsze fale i gęstsze grzbiety – każdy foton niebieskiego światła niesie wyraźnie więcej energii niż czerwony.",
    };
  }
  if (lambdaNm >= 380) {
    return {
      lambdaNm,
      energyEv,
      band: "światło fioletowe",
      color: "#a78bfa",
      visible: true,
      note: "Górna granica widzenia człowieka. Jeszcze krótsza fala i światło znika z oczu, przechodząc w ultrafiolet.",
    };
  }
  return {
    lambdaNm,
    energyEv,
    band: "ultrafiolet (niewidzialny)",
    color: "#9db0ff",
    visible: false,
    note: "Fala jest tak krótka, że pojedynczy foton ma dość energii, by wybijać elektrony i opalać skórę.",
  };
}

function WaveWorkbench({ active }: { active: boolean }) {
  const [freq, setFreq] = useState(58); // start w czystej zieleni
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(true);

  const info = useMemo(() => spectrumAt(freq), [freq]);
  // Liczba pełnych cykli na szerokości wykresu: od 1.6 (IR) do 6.2 (UV)
  const cycles = 1.6 + (freq / 100) * 4.6;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visibleRef.current) {
        const speed = 2.4 + (freq / 100) * 3.2;
        setPhase((p) => (p + dt * speed) % (Math.PI * 200));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, paused, freq]);

  // Geometria SVG: x od 54 (ładunek źródłowy) do 436
  const x0 = 56;
  const x1 = 434;
  const span = x1 - x0;
  const midY = 104;
  const ampE = 56;
  const ampB = 22;
  const samples = 84;
  const k = (cycles * Math.PI * 2) / span;

  const { pathE, pathB, vectors, chargeY, lamX1, lamX2, packets } = useMemo(() => {
    const ptsE: string[] = [];
    const ptsB: string[] = [];
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const x = x0 + u * span;
      const s = Math.sin(k * (x - x0) - phase);
      const yE = midY - s * ampE;
      // Rzut 2.5D prostopadłego pola magnetycznego B (skośny kierunek w głąb)
      const xB = x + s * ampB * 0.72;
      const yB = midY + s * ampB * 0.62;
      ptsE.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${yE.toFixed(1)}`);
      ptsB.push(`${i === 0 ? "M" : "L"}${xB.toFixed(1)},${yB.toFixed(1)}`);
    }

    const vecs: { x: number; y: number }[] = [];
    const vecCount = 24;
    for (let i = 1; i < vecCount; i++) {
      const x = x0 + (i / vecCount) * span;
      const s = Math.sin(k * (x - x0) - phase);
      vecs.push({ x, y: midY - s * ampE });
    }

    const lambdaPx = span / cycles;
    // Pierwszy pełny grzbiet po lewej do klamry λ
    const firstCrestOffset = (((Math.PI / 2 + phase) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    let lx1 = x0 + firstCrestOffset / k;
    if (lx1 < x0 + 28) lx1 += lambdaPx;
    const lx2 = lx1 + lambdaPx;

    // Porcje fotonów na grzbietach fali
    const pkts: { x: number; y: number }[] = [];
    for (let cx = x0 + firstCrestOffset / k; cx <= x1 - 6; cx += lambdaPx) {
      if (cx >= x0 + 14) pkts.push({ x: cx, y: midY - ampE });
    }

    const cy = midY - Math.sin(-phase) * ampE * 0.72;
    return {
      pathE: ptsE.join(" "),
      pathB: ptsB.join(" "),
      vectors: vecs,
      chargeY: cy,
      lamX1: lx1,
      lamX2: lx2 <= x1 - 8 ? lx2 : null,
      packets: pkts,
    };
  }, [k, phase, span, cycles]);

  return (
    <div ref={wrapRef} className="demo-body">
      <div className="demo-stage">
        <svg viewBox="0 0 460 206" className="wave-svg" role="img" aria-label={`Fala elektromagnetyczna: ${info.band}, długość fali ${info.lambdaNm} nanometrów`}>
          {/* Siatka pomiarowa w tle */}
          <g className="wave-grid" aria-hidden="true">
            {[48, 104, 160].map((y) => (
              <line key={y} x1={x0} y1={y} x2={x1} y2={y} strokeDasharray={y === midY ? undefined : "2 5"} />
            ))}
            {[150, 245, 340].map((x) => (
              <line key={x} x1={x} y1={28} x2={x} y2={182} strokeDasharray="2 5" />
            ))}
          </g>

          {/* Prowadnica ładunku źródłowego */}
          <line x1={32} y1={50} x2={32} y2={158} className="wave-rail" />
          <line x1={32} y1={chargeY} x2={x0} y2={chargeY} className="wave-tether" />

          {/* Pole magnetyczne B (prostopadłe, subtelny rzut) */}
          <path d={pathB} className="wave-b" />

          {/* Wektory pola elektrycznego E */}
          <g className="wave-vectors" style={{ color: info.color }}>
            {vectors.map((v, i) => (
              <line key={i} x1={v.x} y1={midY} x2={v.x} y2={v.y} />
            ))}
          </g>

          {/* Fala elektryczna E */}
          <path d={pathE} className="wave-e" style={{ stroke: info.color }} />

          {/* Porcje energii (fotony na grzbietach) */}
          {packets.map((p, i) => (
            <g key={i} transform={`translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`}>
              <circle r={4.5} fill={info.color} />
              <circle r={9} fill="none" stroke={info.color} strokeOpacity={0.35} strokeWidth={1} />
            </g>
          ))}

          {/* Klamra długości fali λ */}
          {lamX2 !== null && (
            <g className="wave-lambda">
              <line x1={lamX1} y1={24} x2={lamX2} y2={24} />
              <line x1={lamX1} y1={19} x2={lamX1} y2={29} />
              <line x1={lamX2} y1={19} x2={lamX2} y2={29} />
              <text x={(lamX1 + lamX2) / 2} y={16} textAnchor="middle">
                λ = {info.lambdaNm} nm
              </text>
            </g>
          )}

          {/* Drgający ładunek źródłowy */}
          <g transform={`translate(32, ${chargeY.toFixed(1)})`}>
            <circle r={12} className="wave-charge-bg" />
            <circle r={12} className="wave-charge-ring" style={{ stroke: info.color }} />
            <text y={4.5} textAnchor="middle" className="wave-charge-sign">
              +
            </text>
          </g>

          {/* Legenda w narożnikach */}
          <text x={32} y={182} textAnchor="middle" className="wave-axis-label">
            ładunek
          </text>
          <text x={x1} y={182} textAnchor="end" className="wave-axis-label">
            pole E (ciągła) · pole B (przerywana) →
          </text>
        </svg>
      </div>

      <div className="demo-controls">
        <div className="demo-slider-head">
          <label htmlFor="home-wave-freq">Częstotliwość drgań</label>
          <div className="demo-slider-right">
            <span className="demo-readout mono" style={{ color: info.color }}>
              {info.band}
            </span>
            <button
              type="button"
              className="demo-pause"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={paused ? "Wznów ruch fali" : "Zatrzymaj ruch fali"}
            >
              {paused ? "Wznów" : "Pauza"}
            </button>
          </div>
        </div>
        <div className="spectrum-track">
          <input
            id="home-wave-freq"
            type="range"
            min={0}
            max={100}
            step={1}
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            aria-label="Częstotliwość fali elektromagnetycznej"
          />
          <div className="spectrum-labels mono" aria-hidden="true">
            <span>IR</span>
            <span>światło widzialne</span>
            <span>UV</span>
          </div>
        </div>
        <div className="demo-metrics mono">
          <span>
            długość fali <strong>{info.lambdaNm} nm</strong>
          </span>
          <span>
            energia 1 fotonu <strong>{info.energyEv.toFixed(2).replace(".", ",")} eV</strong>
          </span>
        </div>
        <p className="demo-caption">{info.note}</p>
      </div>

      <div className="demo-foot">
        <span className="demo-source mono">Fizyka · klasa VII SP</span>
        <Link to="/lekcja/pp2026-sp-7-fizyka/foton" className="demo-link">
          Otwórz lekcję o fotonie →
        </Link>
      </div>
    </div>
  );
}

/* ───── 2. Kroimy ułamek (matematyka kl. IV) ───── */

const DENOM_PL: Record<number, [string, string, string]> = {
  2: ["druga", "drugie", "drugich"],
  3: ["trzecia", "trzecie", "trzecich"],
  4: ["czwarta", "czwarte", "czwartych"],
  5: ["piąta", "piąte", "piątych"],
  6: ["szósta", "szóste", "szóstych"],
  7: ["siódma", "siódme", "siódmych"],
  8: ["ósma", "ósme", "ósmych"],
  9: ["dziewiąta", "dziewiąte", "dziewiątych"],
  10: ["dziesiąta", "dziesiąte", "dziesiątych"],
  11: ["jedenasta", "jedenaste", "jedenastych"],
  12: ["dwunasta", "dwunaste", "dwunastych"],
};

const NUM_PL = ["", "jedna", "dwie", "trzy", "cztery", "pięć", "sześć", "siedem", "osiem", "dziewięć", "dziesięć", "jedenaście", "dwanaście"];

function fractionWords(n: number, d: number): string {
  const forms = DENOM_PL[d];
  if (!forms) return `${n}/${d}`;
  const form = n === 1 ? forms[0] : n >= 2 && n <= 4 ? forms[1] : forms[2];
  const base = `${NUM_PL[n]} ${form}`;
  return n === d ? `${base} (całość)` : base;
}

function wedgePath(cx: number, cy: number, r: number, a0: number, a1: number) {
  const x0 = cx + r * Math.cos(a0);
  const y0 = cy + r * Math.sin(a0);
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M ${cx.toFixed(2)} ${cy.toFixed(2)} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
}

function FractionWorkbench() {
  const [denom, setDenom] = useState(4);
  const [num, setNum] = useState(3);

  const setDenomSafe = (next: number) => {
    setDenom(next);
    setNum((prev) => Math.min(prev, next));
  };

  const ratio = num / denom;
  const pct = Math.round(ratio * 100);
  const dec = Number.isInteger(ratio) ? String(ratio) : ratio.toFixed(2).replace(/0$/, "").replace(".", ",");
  const angleDeg = Math.round(360 / denom);

  // Kliny koła – kliknięcie wycinka zmienia licznik bezpośrednio
  const wedges = Array.from({ length: denom }, (_, i) => {
    const step = (Math.PI * 2) / denom;
    const a0 = -Math.PI / 2 + i * step;
    const a1 = a0 + step;
    const mid = (a0 + a1) / 2;
    const active = i < num;
    // Aktywne części delikatnie wysunięte na zewnątrz, jeśli to nie całość
    const shift = active && num < denom ? 5.5 : 0;
    const dx = Math.cos(mid) * shift;
    const dy = Math.sin(mid) * shift;
    return { i, active, d: wedgePath(106, 98, 72, a0, a1), dx, dy };
  });

  return (
    <div className="demo-body">
      <div className="demo-stage frac-stage">
        <svg viewBox="0 0 212 196" className="frac-svg" role="img" aria-label={`Koło podzielone na ${denom} równych części, zaznaczono ${num}`}>
          <circle cx={106} cy={98} r={73} className="frac-outer" />
          {wedges.map((w) => (
            <g
              key={w.i}
              transform={`translate(${w.dx.toFixed(2)}, ${w.dy.toFixed(2)})`}
              className={`frac-wedge${w.active ? " is-on" : ""}`}
              onClick={() => setNum(w.i + 1)}
            >
              <path d={w.d} />
            </g>
          ))}
        </svg>

        <div className="frac-readout">
          <div className="frac-stack" aria-label={`${num} przez ${denom}`}>
            <span className="frac-n">{num}</span>
            <span className="frac-bar" aria-hidden="true" />
            <span className="frac-d">{denom}</span>
          </div>
          <p className="frac-words">{fractionWords(num, denom)}</p>
          <p className="frac-eq mono">
            = {dec} · {pct}% · 1 część = {angleDeg}°
          </p>

          {/* Zsynchronizowana oś liczbowa 0 → 1 */}
          <div className="frac-line" aria-hidden="true">
            <div className="frac-line-track">
              <div className="frac-line-fill" style={{ width: `${ratio * 100}%` }} />
              {Array.from({ length: denom + 1 }, (_, i) => (
                <span key={i} className="frac-tick" style={{ left: `${(i / denom) * 100}%` }} />
              ))}
              <span className="frac-pin" style={{ left: `${ratio * 100}%` }} />
            </div>
            <div className="frac-line-ends mono">
              <span>0</span>
              <span>1</span>
            </div>
          </div>
        </div>
      </div>

      <div className="demo-controls">
        <div className="frac-sliders">
          <div>
            <div className="demo-slider-head">
              <label htmlFor="home-frac-num">Licznik (ile części bierzemy)</label>
              <strong className="mono">{num}</strong>
            </div>
            <input
              id="home-frac-num"
              type="range"
              min={1}
              max={denom}
              value={num}
              onChange={(e) => setNum(Number(e.target.value))}
            />
          </div>
          <div>
            <div className="demo-slider-head">
              <label htmlFor="home-frac-den">Mianownik (na ile części dzielimy)</label>
              <strong className="mono">{denom}</strong>
            </div>
            <input
              id="home-frac-den"
              type="range"
              min={2}
              max={12}
              value={denom}
              onChange={(e) => setDenomSafe(Number(e.target.value))}
            />
          </div>
        </div>
        <p className="demo-caption">
          Możesz przesuwać suwaki albo klikać wycinki koła. Zauważ, jak ta sama liczba przesuwa się na osi między 0 a 1.
        </p>
      </div>

      <div className="demo-foot">
        <span className="demo-source mono">Matematyka · klasa IV SP</span>
        <Link to="/lekcja/pp2026-sp-4-matematyka/ulamek-jako-czesc-calosci" className="demo-link">
          Otwórz lekcję o ułamkach →
        </Link>
      </div>
    </div>
  );
}

/* ───── 3. Prawdziwy słownik pojęć od podstaw (działający na żywo) ───── */

function AnnotatedExcerpt() {
  const annotate = useGlossaryAnnotator(true);
  return (
    <div className="gloss-excerpt">
      <p>
        {annotate(
          "Kiedy przesuniesz ładunek, wokół niego zmienia się pole elektryczne, a porcja tej zmiany biegnie dalej jako foton.",
        )}
      </p>
      <p>
        {annotate(
          "W matematyce funkcja opisuje jednoznaczną zależność, a zwykły ułamek i potęga wracają w każdym kolejnym dziale. W biologii podobną rolę punktu wyjścia pełni komórka.",
        )}
      </p>
    </div>
  );
}

function GlossaryWorkbench() {
  return (
    <GlossaryProvider accentColor="#c8f257">
      <div className="demo-body">
        <div className="demo-stage gloss-stage">
          <p className="gloss-hint mono">Najedź kursorem albo stuknij kropkowane słowo:</p>
          <AnnotatedExcerpt />
        </div>

        <div className="demo-controls">
          <p className="demo-caption">
            To prawdziwy słownik działający w każdej z 609 lekcji. Zamiast udawać, że pamiętasz trudne hasło z poprzedniej
            klasy, sprawdzasz od ręki „Co to właściwie znaczy?” – i jednym kliknięciem wracasz do lekcji od zera.
          </p>
        </div>

        <div className="demo-foot">
          <span className="demo-source mono">Słownik · 100 pojęć od podstaw</span>
          <Link to="/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc" className="demo-link">
            Zobacz „Absolutne podstawy” →
          </Link>
        </div>
      </div>
    </GlossaryProvider>
  );
}

/* ───── Główny komponent ───── */

const TABS: { id: Mode; label: string; tag: string }[] = [
  { id: "fala", label: "Fala i foton", tag: "Fi" },
  { id: "ulamek", label: "Kroimy ułamek", tag: "Ma" },
  { id: "slownik", label: "Słownik pojęć", tag: "Aa" },
];

export function HomeDemo() {
  const [mode, setMode] = useState<Mode>("fala");

  return (
    <div className="home-demo" style={{ "--demo-accent": "var(--lime)" } as CSSProperties}>
      <div className="demo-head">
        <div className="demo-tabs" role="tablist" aria-label="Próbki interaktywnych lekcji">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={mode === t.id}
              className={`demo-tab${mode === t.id ? " is-active" : ""}`}
              onClick={() => setMode(t.id)}
            >
              <span className="demo-tab-tag mono" aria-hidden="true">
                {t.tag}
              </span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {mode === "fala" && <WaveWorkbench active={mode === "fala"} />}
      {mode === "ulamek" && <FractionWorkbench />}
      {mode === "slownik" && <GlossaryWorkbench />}
    </div>
  );
}
