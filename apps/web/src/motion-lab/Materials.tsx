import { useContext, useId, useRef, useState, type ReactNode } from "react";
import { Canvas, Icon, Motion, Pick, clamp, ease, haze, tau, useScene } from "./motion";

export function Beam({
  children,
  mini = false,
  controls = false,
}: {
  children?: ReactNode;
  mini?: boolean;
  controls?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [mode, set] = useState(0);
  useScene(box, (el, t) => {
    el.style.setProperty("--a", `${t * 83}deg`);
    el.style.setProperty("--beam", String(mode === 1 ? 0.57 + 0.4 * Math.sin(t * 3) : 0.93));
  });
  return (
    <>
      <div className={`beam ${mini ? "tiny" : ""} ${mode === 2 ? "mono" : ""}`} ref={box}>
        <div className="beam-panel">{children}</div>
      </div>
      {controls && (
        <Pick options={["Obieg", "Puls", "Monochrom"]} selected={mode} change={set} label="Rodzaj poświaty" />
      )}
    </>
  );
}

const terms = [
  [
    "Tensor",
    "Tabela liczb, w której do wskazania miejsca potrzeba jednego lub kilku indeksów. To sposób zapisu tensora w wybranych bazach.",
  ],
  ["Macierz", "Prostokątna tabela. Adres każdego pola tworzą numer wiersza i numer kolumny."],
  ["Bit", "Jedna z dwóch możliwości, zapisana jako 0 lub 1."],
  ["Trójnóg", "Trzy ramiona ze wspólnym środkiem. Droga między końcami przebiega przez środek."],
] as const;

export function SearchBeam() {
  const [query, write] = useState("");
  const [response, show] = useState("");
  function search() {
    const q = query.toLocaleLowerCase("pl").trim();
    const found = terms.find(([name]) => name.toLocaleLowerCase("pl").includes(q));
    show(q && found ? found[1] : "Dostępne pojęcia to tensor, macierz, bit i trójnóg.");
  }
  return (
    <div className="column">
      <Beam controls>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            search();
          }}
        >
          <input
            placeholder="Znajdź pojęcie…"
            aria-label="Znajdź pojęcie"
            value={query}
            onChange={(e) => {
              write(e.target.value);
              show("");
            }}
          />
          <button aria-label="Szukaj pojęcia">
            <Icon name="search" />
          </button>
        </form>
      </Beam>
      <div className="readout" role="status">
        {response || "Tensor, macierz, bit, trójnóg"}
      </div>
    </div>
  );
}

export function Metal({ mini = false }: { mini?: boolean }) {
  const pointer = useRef<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [step, advance] = useState(0);
  useScene(box, (el, t) => {
    el.style.setProperty("--shine", String(50 + 48 * Math.cos(t * 1.68)) + "%");
  });
  return (
    <div
      className={`metal ${mini ? "tiny" : ""}`}
      ref={box}
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        pointer.current = Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2);
      }}
      onPointerLeave={() => {
        pointer.current = null;
      }}
    >
      {!mini && <strong>{["Cień", "Rzut", "Obwód"][step]}</strong>}
      <div className="alloy">
        <Canvas
          w={144}
          draw={(p, t) => {
            const lamp = pointer.current ?? t * 0.85;
            p.translate(72, 72);
            haze(p, Math.cos(lamp) * 35, Math.sin(lamp) * 35, 34, "#92aaff69");
            const g = p.createRadialGradient(-12, -21, 0, 0, 0, 42);
            g.addColorStop(0, "#343841");
            g.addColorStop(1, "#12141b");
            p.fillStyle = g;
            p.beginPath();
            p.arc(0, 0, 40, 0, tau);
            p.fill();
            for (let i = 0; i < 320; i++) {
              const a = (i / 320) * tau;
              const bend = a + 0.14 * Math.sin(a * 4 + t * 1.55) + 0.05 * Math.cos(t * 2 - a * 9);
              const specular = (0.5 + 0.5 * Math.cos(bend * 5 - t * 1.5)) ** 4;
              const lobe = (0.5 + 0.5 * Math.cos(bend * 2 + t * 0.9)) ** 2;
              const glint = (0.5 + 0.5 * Math.cos(a - lamp)) ** 16;
              const amount = clamp(0.12 + 0.37 * specular + 0.56 * lobe + 0.74 * glint);
              const gray = Math.floor(41 + 214 * amount);
              p.strokeStyle = `rgb(${gray} ${gray + 6} ${gray + 17})`;
              p.lineWidth = 2.35 + 0.66 * Math.sin(a * 3 + t * 2) + glint * 2;
              p.beginPath();
              p.arc(0, 0, 40 + 0.4 * Math.sin(a * 4 - t), a, a + tau / 302);
              p.stroke();
              p.strokeStyle = `rgba(236,245,255,${0.16 + specular * 0.7})`;
              p.lineWidth = 0.85;
              p.beginPath();
              p.arc(0, 0, 37, a, a + tau / 302);
              p.stroke();
            }
          }}
        />
        {!mini && (
          <button aria-label="Następne pojęcie" onClick={() => advance((step + 1) % 3)}>
            <Icon name="next" size={27} />
          </button>
        )}
      </div>
    </div>
  );
}

export function Gooey({ mini = false, onChoose }: { mini?: boolean; onChoose?: (i: number) => void }) {
  const id = "kropla" + useId().replaceAll(":", "");
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(1);
  const [moving, animate] = useState(false);
  function toggle(next: boolean) {
    setOpen(next);
    animate(true);
  }
  const focus = useRef<HTMLButtonElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const amount = useRef(0);
  const { paused } = useContext(Motion);
  const options = ["A−", "A", "A+"];
  useScene(
    group,
    (el, t, dt) => {
      const target = mini ? 0.5 - 0.5 * Math.cos(t * 2.7) : +open;
      amount.current = paused ? target : amount.current + (target - amount.current) * (1 - Math.exp(-11 * dt));
      if (!mini && Math.abs(amount.current - target) < 0.001) {
        amount.current = target;
        if (moving) animate(false);
      }
      const a = amount.current;
      const k = mini ? ease(a) : a + Math.sin(a * Math.PI) * a * 0.6;
      el.style.setProperty("--join", k.toFixed(4));
    },
    mini || moving,
  );
  return (
    <div
      className={`goo ${mini ? "tiny" : ""}`}
      ref={group}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          focus.current?.focus();
        }
      }}
    >
      <svg width="0" height="0" aria-hidden="true">
        <defs>
          <filter id={id} x="-35%" y="-50%" width="170%" height="200%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation={mini ? 3.3 : 7} />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
          </filter>
        </defs>
      </svg>
      <div className="goo-bg" style={{ filter: `url(#${id})` }} aria-hidden="true">
        {options.map((n, i) => (
          <i key={n} className={`bubble b${i}`} />
        ))}
        {!mini && <i className="bubble main" />}
      </div>
      {!mini && (
        <>
          <button
            ref={focus}
            className="bubble main"
            aria-label="Rozmiar pisma"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            <Icon name="plus" size={24} />
          </button>
          {options.map((n, i) => (
            <button
              key={n}
              className={`bubble b${i}`}
              aria-label={["Mniejsze pismo", "Domyślne pismo", "Większe pismo"][i]}
              disabled={!open}
              aria-pressed={i === value}
              onClick={() => {
                setValue(i);
                onChoose?.(i);
                toggle(false);
                focus.current?.focus();
              }}
            >
              {n}
            </button>
          ))}
          {!onChoose && (
            <div className="sample-type" style={{ fontSize: 18 + 4 * value }}>
              Geometria tensorów
            </div>
          )}
        </>
      )}
    </div>
  );
}
