import { useMemo, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Link } from "react-router";
import { ParticleFigure } from "../hero/ParticleFigure";
import "./HomeDemo.css";

/**
 * Próbki lekcji na stronie głównej. Każda jest zbudowana tak samo i w tej kolejności:
 *   1. teza – jedno zdanie, które mówi, co zaraz zobaczysz (nie chowamy go na koniec),
 *   2. rysunek, którym można poruszyć – potwierdza tezę,
 *   3. wymaganie podstawy programowej, które ta lekcja realizuje – dosłownie, z odnośnikiem do całej lekcji.
 * Rysunek fali to ten sam silnik cząstek co scena otwarcia (kształty `widmo-1…7` w `hero/forms.ts`).
 */

type Mode = "fala" | "ulamek";

/* ───── wspólna rama próbki ───── */

function Requirement({ source, text, href }: { source: string; text: string; href: string }) {
  return (
    <aside className="req">
      <div className="req-head">
        <span className="req-label">Tego wymaga szkoła</span>
        <span className="req-src mono">{source}</span>
      </div>
      <blockquote className="req-text">„{text}”</blockquote>
      <div className="req-foot">
        <span>Dokładnie tego uczy ta lekcja.</span>
        <Link to={href} className="req-link">
          Otwórz całą lekcję →
        </Link>
      </div>
    </aside>
  );
}

function Claim({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="sample-claim">
      <h3>{title}</h3>
      <p>{children}</p>
    </header>
  );
}

/* ───── 1. Rodzina fal elektromagnetycznych (fizyka, klasa VII) ───── */

/** Siedem rodzajów fal – nazwy, długości i zastosowania jak w lekcji „Światło, którego nie widać”. */
const BANDS = [
  { id: "widmo-1", name: "Fale radiowe", short: "radiowe", len: "dłuższe niż 1 m", where: "radio, telewizja, łączność", cycles: 1 },
  { id: "widmo-2", name: "Mikrofale", short: "mikrofale", len: "od 1 mm do 1 m", where: "Wi-Fi, telefon, kuchenka mikrofalowa", cycles: 1.5 },
  { id: "widmo-3", name: "Podczerwień", short: "podczerwień", len: "od 750 nm do 1 mm", where: "pilot, kamera termowizyjna, ciepło kaloryfera", cycles: 2.2 },
  { id: "widmo-4", name: "Światło widzialne", short: "światło", len: "od 380 do 750 nm", where: "jedyny zakres, który widzi ludzkie oko", cycles: 3.1 },
  { id: "widmo-5", name: "Nadfiolet (UV)", short: "nadfiolet", len: "od 10 do 380 nm", where: "witamina D w skórze, odkażanie", cycles: 4.4 },
  { id: "widmo-6", name: "Promieniowanie rentgenowskie", short: "rentgen", len: "od 0,01 do 10 nm (tyle, ile ma atom)", where: "zdjęcia kości i zębów", cycles: 6.2 },
  { id: "widmo-7", name: "Promieniowanie gamma", short: "gamma", len: "poniżej 0,01 nm (mniej niż atom)", where: "leczenie nowotworów, sterylizacja", cycles: 9 },
] as const;
const FIGURES = BANDS.map((b) => b.id);
/** Fala jest długa i płaska – kadr dopasowany do niej, żeby wypełniała pole. */
const WAVE_FRAME = { halfW: 1.86, halfH: 1.0 };

/** Mała sinusoida na przycisku: ta sama fala, tylko coraz gęstsza. */
function miniWave(cycles: number): string {
  const w = 46;
  const steps = Math.max(24, Math.round(cycles * 14));
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const x = 1 + (i / steps) * w;
    const y = 9 - Math.sin((i / steps) * cycles * Math.PI * 2) * 6.2;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

function WaveSample() {
  const [index, setIndex] = useState(3);
  const [still, setStill] = useState(false);
  const band = BANDS[index]!;
  const paths = useMemo(() => BANDS.map((b) => miniWave(b.cycles)), []);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = Math.min(BANDS.length - 1, Math.max(0, index + step));
    setIndex(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
  };

  return (
    <div className="sample-body">
      <Claim title="Światło i fale radiowe to ten sam rodzaj fali. Różni je tylko to, jak często drga.">
        To „jak często” nazywa się częstotliwością: im jest większa, tym bliżej siebie są grzbiety fali. Klikaj nazwy pod
        rysunkiem – zobaczysz, jak ta sama fala się ściska albo rozciąga.
      </Claim>

      <div className="wave-stage">
        <div className="wave-top">
          <div className="wave-now" aria-live="polite">
            <strong>{band.name}</strong>
            <span className="mono">długość fali: {band.len}</span>
            <span>{band.where}</span>
          </div>
          <button type="button" className="wave-pause" onClick={() => setStill((v) => !v)} aria-pressed={still} aria-label={still ? "Wznów ruch fali" : "Zatrzymaj ruch fali"} title={still ? "Wznów ruch" : "Zatrzymaj ruch"}>
            {still ? (
              <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                <path d="M2.5 1.2v9.6L10.5 6z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                <rect x="1.5" y="1" width="3" height="10" rx="1" fill="currentColor" />
                <rect x="7.5" y="1" width="3" height="10" rx="1" fill="currentColor" />
              </svg>
            )}
          </button>
        </div>
        <div className="wave-canvas">
          <ParticleFigure
            figures={FIGURES}
            current={band.id}
            still={still}
            morphSeconds={0.9}
            frame={WAVE_FRAME}
            hint={false}
            label={`Fala elektromagnetyczna z cząstek światła: ${band.name.toLowerCase()}`}
          />
        </div>
      </div>

      <div className="band-strip" role="radiogroup" aria-label="Rodzaj fali elektromagnetycznej" onKeyDown={onKey}>
        {BANDS.map((b, i) => (
          <button key={b.id} type="button" role="radio" aria-checked={i === index} tabIndex={i === index ? 0 : -1} className={`band${i === index ? " is-on" : ""}`} onClick={() => setIndex(i)} aria-label={b.name}>
            <svg viewBox="0 0 48 18" aria-hidden="true">
              <path d={paths[i]} />
            </svg>
            <span>{b.short}</span>
          </button>
        ))}
      </div>
      <div className="band-ends mono" aria-hidden="true">
        <span>← dłuższa fala, rzadsze drgania</span>
        <span>krótsza fala, częstsze drgania →</span>
      </div>
      <p className="sample-note">
        Rysunek pokazuje kolejność, nie skalę: fala radiowa bywa biliony razy dłuższa od fali gamma.
      </p>

      <Requirement
        source="podstawa programowa · fizyka, klasy VII–VIII"
        text="Uczeń wymienia rodzaje fal elektromagnetycznych: radiowe, mikrofale, promieniowanie podczerwone, światło widzialne, promieniowanie nadfioletowe, rentgenowskie i gamma; wskazuje przykłady ich zastosowania."
        href="/lekcja/pp2025-sp-8-fizyka/swiatlo-ktorego-nie-widac"
      />
    </div>
  );
}

/* ───── 2. Ułamek jako część całości (matematyka, klasa IV) ───── */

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

function FractionSample() {
  const [denom, setDenom] = useState(4);
  const [num, setNum] = useState(3);

  const setDenomSafe = (next: number) => {
    setDenom(next);
    setNum((prev) => Math.min(prev, next));
  };

  const ratio = num / denom;

  // Kliny koła – kliknięcie wycinka zmienia licznik bezpośrednio
  const wedges = Array.from({ length: denom }, (_, i) => {
    const step = (Math.PI * 2) / denom;
    const a0 = -Math.PI / 2 + i * step;
    const a1 = a0 + step;
    const mid = (a0 + a1) / 2;
    const active = i < num;
    // wzięte części delikatnie wysunięte na zewnątrz, jeśli to nie całość
    const shift = active && num < denom ? 5.5 : 0;
    return { i, active, d: wedgePath(106, 98, 72, a0, a1), dx: Math.cos(mid) * shift, dy: Math.sin(mid) * shift };
  });

  return (
    <div className="sample-body">
      <Claim title="Ułamek pokazuje, jaką część całości bierzesz.">
        Liczba pod kreską mówi, na ile równych części podzielono całość, a liczba nad kreską – ile z nich bierzesz. Klikaj
        kawałki koła i patrz na zapis obok.
      </Claim>

      <div className="frac-stage">
        <svg viewBox="0 0 212 196" className="frac-svg" role="img" aria-label={`Koło podzielone na ${denom} równych części, wzięto ${num}`}>
          <circle cx={106} cy={98} r={73} className="frac-outer" />
          {wedges.map((w) => (
            <g key={w.i} transform={`translate(${w.dx.toFixed(2)}, ${w.dy.toFixed(2)})`} className={`frac-wedge${w.active ? " is-on" : ""}`} onClick={() => setNum(w.i + 1)}>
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

          {/* ta sama liczba na osi od 0 do 1 */}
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

      <div className="frac-sliders">
        <label>
          <span className="frac-slider-head">
            Licznik – ile kawałków bierzesz <strong className="mono">{num}</strong>
          </span>
          <input type="range" min={1} max={denom} value={num} onChange={(e) => setNum(Number(e.target.value))} />
        </label>
        <label>
          <span className="frac-slider-head">
            Mianownik – na ile równych części dzielisz <strong className="mono">{denom}</strong>
          </span>
          <input type="range" min={2} max={12} value={denom} onChange={(e) => setDenomSafe(Number(e.target.value))} />
        </label>
      </div>

      <Requirement
        source="podstawa programowa · matematyka, klasy IV–VI"
        text="Uczeń przedstawia część danej całości za pomocą ułamka oraz interpretuje ułamek właściwy jako część danej całości."
        href="/lekcja/pp2026-sp-4-matematyka/ulamek-jako-czesc-calosci"
      />
    </div>
  );
}

/* ───── karta z zakładkami ───── */

const TABS: { id: Mode; label: string; tag: string }[] = [
  { id: "fala", label: "Fizyka · klasa VII", tag: "Fi" },
  { id: "ulamek", label: "Matematyka · klasa IV", tag: "Ma" },
];

export function HomeDemo() {
  const [mode, setMode] = useState<Mode>("fala");

  return (
    <div className="home-demo" style={{ "--demo-accent": "var(--lime)" } as CSSProperties}>
      <div className="demo-head">
        <span className="demo-kicker mono">Próbka lekcji</span>
        <div className="demo-tabs" role="tablist" aria-label="Próbki lekcji">
          {TABS.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={mode === t.id} className={`demo-tab${mode === t.id ? " is-active" : ""}`} onClick={() => setMode(t.id)}>
              <span className="demo-tab-tag mono" aria-hidden="true">
                {t.tag}
              </span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {mode === "fala" ? <WaveSample /> : <FractionSample />}
    </div>
  );
}
