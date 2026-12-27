import {
  Echoes,
  PointOfView,
  Geometry,
  NearOne,
  Perspective,
  Problem,
  Sky,
  Valuation,
  openingLine,
  question,
} from "../topics/tensors/Origins";
import { memo, useRef, useState, type CSSProperties } from "react";
import { paintCloud, paintFlow, type Strand } from "../topics/tensors/particles";
import { Canvas, Icon, useScene } from "./motion";
import { Beam, Gooey } from "./Materials";
import { Orb } from "./Orbs";

const triangle: Strand[] = [
  {
    points: [
      [79, 366],
      [280, 56],
    ],
    color: "mint",
  },
  {
    points: [
      [280, 56],
      [481, 366],
    ],
    color: "rose",
    reverse: true,
  },
  {
    points: [
      [481, 366],
      [79, 366],
    ],
    color: "gold",
  },
];
const Triangle = memo(function Triangle() {
  const routes = useRef<ReturnType<typeof paintCloud>>([]);
  return (
    <div className="sky-art" aria-hidden="true">
      <Canvas
        w={560}
        h={445}
        running={false}
        draw={(p) => {
          routes.current = paintCloud(p, triangle, true, 1);
        }}
      />
      <Canvas
        w={560}
        h={445}
        draw={(p, t) => {
          if (routes.current.length) paintFlow(p, triangle, routes.current, true, (t / 3) % 1);
        }}
      />
    </div>
  );
});

const chapterHeadings = ["Kształt mnożenia", "Bliskość liczb", "Co mierzy trójkąt?"];
function Turn({ children, change }: { children: string; change: () => void }) {
  const button = useRef<HTMLButtonElement>(null);
  useScene(button, (el, t) => el.style.setProperty("--a", `${t * 83}deg`));
  return (
    <button ref={button} className="turn" onClick={change}>
      {children}
      <span>
        <Icon name="next" />
      </span>
    </button>
  );
}

export function Reading({ leave }: { leave: () => void }) {
  const [section, go] = useState(0);
  const [font, resize] = useState(1);
  const change = (i: number) => {
    go(i);
    window.scrollTo(0, 0);
  };
  return (
    <div className="reading" style={{ "--scale": [0.92, 1, 1.14][font] } as CSSProperties}>
      <aside className="outline">
        <button onClick={leave}>
          <Icon name="back" size={16} />
          Wszystkie efekty
        </button>
        <h2>Geometria tensorów</h2>
        <nav aria-label="Fragmenty rozdziału">
          {chapterHeadings.map((label, i) => (
            <button onClick={() => change(i)} key={label} aria-current={section === i ? "page" : undefined}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {label}
            </button>
          ))}
        </nav>
        <div className="reading-size">
          <Gooey onChoose={resize} />
          <span>Wielkość tekstu</span>
        </div>
      </aside>
      <article key={section}>
        <div className="row intro-line">
          <span className="meta">Sięgając dalej &nbsp;/&nbsp; Matematyka</span>
          <span className="inline-orb">
            <Orb state={[2, 4, 7][section]!} size={36} /> {section + 1} / 3
          </span>
        </div>
        {section === 0 && (
          <>
            <div className="opening-story">
              <div>
                <h1>
                  Geometria
                  <br />
                  <em>tensorów</em>
                </h1>
                <p className="lead">{question}</p>
              </div>
              <Triangle />
            </div>
            <p className="lead">{openingLine}</p>
            <PointOfView />
            <Sky />
            <Problem />
            <Geometry />
          </>
        )}
        {section === 1 && (
          <>
            <h1>
              Czy 1025 jest bliżej jedynki <em>niż 2?</em>
            </h1>
            <Perspective />
            <p>Pod każdą liczbą jest jej odległość od 1. Kółka pokazują kolejność, od najbliższej do najdalszej.</p>
            <Beam>
              <NearOne />
            </Beam>
            <p>
              Gdy do 1 dodajemy kolejno 2, 4, 8, 16 i dalsze potęgi dwójki, odchodzimy na osi coraz dalej. Według
              nowej miary z każdym kolejnym krokiem jesteśmy dwa razy bliżej jedynki. Tę miarę nazywamy odległością
              2-adyczną.
            </p>
            <p>
              Wybraliśmy cechę liczb, na której nam zależy, i zamieniliśmy ją w odległość. Co chcielibyśmy w ten
              sposób zmierzyć w obliczeniach?
            </p>
          </>
        )}
        {section === 2 && (
          <>
            <h1>
              Co mierzy <em>trójkąt?</em>
            </h1>
            <Triangle />
            <h2>Jak długość staje się argumentem w dowodzie</h2>
            <Valuation />
            <p>
              Opis geometrii opiera się na preprincie OpenAI z listopada 2026 roku. Rozważamy liczbę działań
              potrzebnych do dokładnego obliczenia wyników w określonym modelu arytmetycznym. Czas na konkretnym
              komputerze zależy też od wielu innych rzeczy.
            </p>
            <Echoes />
          </>
        )}
        <footer className="row turn-bar">
          <button onClick={section ? () => change(section - 1) : leave}>
            <Icon name="back" /> {section ? "Wstecz" : "Zestaw"}
          </button>
          <Turn change={section < 2 ? () => change(section + 1) : leave}>
            {section < 2 ? chapterHeadings[section + 1]! : "Wróć do zestawu"}
          </Turn>
        </footer>
      </article>
    </div>
  );
}
