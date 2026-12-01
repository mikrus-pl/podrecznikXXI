import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { _roots } from "@react-three/fiber";
import { parse as parseYaml } from "yaml";
import { plural, toRoman, type Level, type LessonResponse, type MapResponse, type MapSchool, type MapVersion, type SchoolId, type Subject } from "@podrecznik/shared";
import { CosmicBackground } from "../components/CosmicBackground";
import { Scene, type SceneSpec } from "../components/widgets/Scene";
import type { HeroEngine, Who } from "../hero/engine";
import { useCatalog, useLesson, useProjectMap } from "../lib/api";
import { subjectTint } from "../lib/color";
import { installFilmClock, type FilmClock } from "./clock";
import { FilmPointer, pointIn, type Beat } from "./pointer";
import "katex/dist/katex.min.css";
import "../components/widgets/widgets.css";
import "../hero/HeroFilm.css";
import "./promo.css";

/**
 * Krótki film o projekcie (`/film/promo`, tylko tryb deweloperski): scena otwarcia → podręczniki, które już są →
 * dwie lekcje (wymaganie z podstawy programowej, potem panel lekcji w ruchu) → adres portalu.
 *
 * Nic tu nie jest udawane: mapa bierze liczby z API (te same co strona `/mapa`), wymagania to dosłowny tekst
 * podstawy, a panele lekcji to prawdziwy widżet `scene` z opisem wziętym z lekcji – wskaźnik klika w nim te same
 * przyciski i suwaki, których używa uczeń (`pointer.ts`). Żeby dało się to nagrać klatka po klatce, strona żyje
 * w czasie filmu (`clock.ts`).
 *
 * Kadr: poziomy 1280×720 albo pionowy 540×960 pikseli CSS; `npm run film -- --promo` nagrywa je w zagęszczeniu
 * 1,5 i 2, czyli jako 1920×1080 i 1080×1920. Otwarta zwyczajnie strona odtwarza film na żywo (podgląd),
 * z `?nagranie` czeka na `window.__film.frame()`.
 */

/**
 * Przebieg filmu: części po kolei i czas każdej z nich (s). Część gaśnie do nieba przez ostatnie `fade` sekund,
 * a następna wychodzi z niego przez pierwsze `fade` sekund – napisy dwóch części nigdy nie leżą na sobie.
 */
export const PROMO = {
  fps: 60,
  fade: 0.32,
  parts: [
    ["opening", 7.6],
    ["map", 6.8],
    ["need-1", 3.4],
    ["lesson-1", 8.2],
    ["need-2", 3.6],
    ["lesson-2", 9.4],
    ["ending", 5.0],
  ] as [PartId, number][],
  opening: {
    /** ile sekund wejścia sceny mija przed pierwszą klatką (jak w filmie ze sceny otwarcia) */
    lead: 0.9,
    figures: ["atom", "dna"],
    /** atom stoi chwilę ułożony i dopiero wtedy zmienia się w DNA */
    morphAt: 4.3,
    morphSeconds: 2,
  },
  ending: {
    /** gesty postaci, w sekundach od początku zakończenia */
    gestures: [
      { at: 1.5, who: "kid" },
      { at: 1.9, who: "robot" },
    ] as { at: number; who: Who }[],
  },
};

type PartId = "opening" | "map" | "need-1" | "lesson-1" | "need-2" | "lesson-2" | "ending";

/**
 * Zdanie otwarcia – słowa autora; nazwa projektu pada dopiero na końcu. Jest złożone jak tytuł, a nie jak napis
 * lektora: cztery wiersze o różnej wadze, które wchodzą po kolei, słowo po słowie (`at` – kiedy zaczyna wiersz,
 * w sekundach). Barwy są wzięte ze sceny: limonka to technologia (światła robota), ciepłe światło to człowiek.
 */
const STATEMENT: { text: string; kind: "lead" | "main" | "close"; at: number; tech?: string }[] = [
  { text: "Jeśli technologia ma coś dać,", kind: "lead", at: 1.0, tech: "technologia" },
  { text: "niech da wiedzę", kind: "main", at: 2.0 },
  { text: "i zrozumienie", kind: "main", at: 2.55 },
  { text: "naszym dzieciom.", kind: "close", at: 3.35 },
];
/** odstęp między kolejnymi słowami wiersza (s) */
const WORD_STEP = 0.11;
/** słowa pomocnicze w grubych wierszach – przygaszone, żeby wybrzmiały rzeczowniki: wiedzę, zrozumienie */
const SOFT_WORDS = new Set(["niech", "da", "i"]);
const ADDRESS = { prefix: "www.", name: "podrecznik", ending: ".online" };

type Format = "poziom" | "pion";

interface FilmLesson {
  textbookId: string;
  lessonId: string;
  /** scena z tej lekcji, którą pokazuje film */
  model: string;
  subjectId: string;
  where: string;
  /** od którego słowa cytujemy długie wymaganie (opuszczony początek zaznacza „[…]”) */
  excerptFrom: string | null;
  /** sedno wymagania – w cytacie jaśniejsze od reszty, żeby dało się je złapać w trzy sekundy */
  mark: string;
  /**
   * Opis sceny jest ten sam co w lekcji; film dopasowuje go tylko do kadru: wysokość pola, a w wąskim kadrze
   * pionowym rezygnuje z tego, co się w nim nie mieści.
   */
  adapt(spec: SceneSpec, format: Format): SceneSpec;
  /** kadr, w którym z panelu zostaje sam model z kontrolkami (bez pola opisu, w którym nic by nie było) */
  bare?: Format;
}

/**
 * Lekcje pokazane w filmie: prostsza scena (ułamek, klasa IV) i bardziej złożona (wnętrze komórki, klasa VII) –
 * te same dwa przykłady, które wymienia manifest.
 */
const LESSONS: FilmLesson[] = [
  {
    textbookId: "pp2026-sp-4-matematyka",
    lessonId: "ulamek-jako-czesc-calosci",
    model: "matematyka/pizza",
    subjectId: "matematyka",
    where: "matematyka · klasa IV",
    excerptFrom: null,
    mark: "część danej całości za pomocą ułamka",
    // Tryb „Odkrywaj”: film pokazuje to, co w tej scenie najprostsze – suwaki. Bez numerowanych znaczników
    // (w filmie liczy się sam model); w kadrze pionowym także bez przewodnika i listy elementów – zostaje model
    // i suwaki.
    adapt: (spec, format) => ({
      ...spec,
      start: "explore",
      markers: false,
      height: format === "pion" ? 350 : 384,
      ...(format === "pion" ? { caption: undefined, steps: undefined, parts: undefined } : null),
    }),
    bare: "pion",
  },
  {
    textbookId: "pp2026-sp-7-biologia",
    lessonId: "komorka-czlowieka",
    model: "biologia/komorka-zwierzeca",
    subjectId: "biologia",
    where: "biologia · klasa VII",
    excerptFrom: "rozpoznaje",
    mark: "błonę komórkową, jądro komórkowe, cytozol",
    // przewodnik krok po kroku; w kadrze pionowym bez przełączników pod modelem (kroki i tak same je ustawiają)
    adapt: (spec, format) => ({ ...spec, height: format === "pion" ? 300 : 384, ...(format === "pion" ? { caption: undefined, controls: undefined } : null) }),
  },
];

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};

/* ───────────────────────── dane ───────────────────────── */

/** Opis sceny z treści lekcji (blok ```scene z podanym modelem). */
function sceneSpec(markdown: string, model: string): SceneSpec | null {
  for (const m of markdown.matchAll(/```scene\n([\s\S]*?)```/g)) {
    try {
      const spec = parseYaml(m[1]!) as SceneSpec | null;
      if (spec?.model === model) return spec;
    } catch {
      /* inny blok – szukamy dalej */
    }
  }
  return null;
}

/** Wymaganie z podstawy jako zdanie: „Uczeń …”. Długie wymaganie cytujemy od słowa `from`. */
function requirementSentence(text: string, from: string | null): string {
  let body = text.trim().replace(/[;.]$/, "");
  const cut = from ? body.indexOf(from) : -1;
  if (from && cut < 0) console.warn(`Film: w wymaganiu nie ma słowa „${from}” – cytuję całość.`);
  if (cut > 0) body = `[…] ${body.slice(cut)}`;
  return `Uczeń ${body}.`;
}

type Cell = { n: number } | "plan" | null;
interface Row {
  id: string;
  name: string;
  symbol: string;
  color: string;
  lines: { level: Level | null; cells: Cell[] }[];
}
interface Board {
  school: SchoolId;
  title: string;
  note: string;
  grades: number[];
  rows: Row[];
}

const SUBJECT_ORDER = ["matematyka", "fizyka", "chemia", "biologia"];
const order = (id: string) => (SUBJECT_ORDER.indexOf(id) === -1 ? 99 : SUBJECT_ORDER.indexOf(id));

/** Ta wersja podstawy, do której w danej szkole powstały lekcje (jak mapa na stronie głównej). */
function pick(map: MapResponse, school: SchoolId): { version: MapVersion; data: MapSchool } | null {
  let best: { version: MapVersion; data: MapSchool; lessons: number } | null = null;
  for (const version of map.versions) {
    const data = version.schools.find((s) => s.school === school);
    if (!data) continue;
    const lessons = data.rows.reduce((sum, r) => sum + r.cells.reduce((x, c) => x + c.lessonsWithContent, 0), 0);
    if (!best || lessons >= best.lessons) best = { version, data, lessons };
  }
  return best && best.lessons > 0 ? best : null;
}

/** Mapa tego, co już jest: przedmioty w wierszach, klasy w kolumnach, w polu liczba gotowych lekcji. */
function coverage(map: MapResponse, subjects: Map<string, Subject>) {
  const boards: Board[] = [];
  const totals = { books: 0, lessons: 0 };
  for (const school of ["sp", "lo"] as const) {
    const view = pick(map, school);
    if (!view) continue;
    const ready = view.data.rows.filter((r) => !r.outOfScope && r.cells.some((c) => c.lessonsWithContent > 0)).sort((a, b) => order(a.subjectId) - order(b.subjectId));
    const grades = view.data.grades.filter((g) => ready.some((r) => r.cells.some((c) => c.grade === g && c.lessonsWithContent > 0)));
    const rows = ready.map((row): Row => {
      const subject = subjects.get(row.subjectId);
      const levels: (Level | null)[] =
        school === "lo" ? (["podstawowy", "rozszerzony"] as Level[]).filter((l) => row.cells.some((c) => c.textbooks.some((t) => t.level === l && t.lessonsWithContent > 0))) : [null];
      for (const c of row.cells)
        for (const t of c.textbooks)
          if (t.lessonsWithContent > 0) {
            totals.books++;
            totals.lessons += t.lessonsWithContent;
          }
      return {
        id: row.subjectId,
        name: row.name,
        symbol: subject?.symbol ?? row.name.slice(0, 2),
        color: subject?.color ?? "#c8f257",
        lines: levels.map((level) => ({
          level,
          cells: grades.map((g): Cell => {
            const cell = row.cells.find((c) => c.grade === g && c.levels.includes(level));
            if (!cell) return null;
            const n = cell.textbooks.filter((t) => t.level === level).reduce((x, t) => x + t.lessonsWithContent, 0);
            return n > 0 ? { n } : "plan";
          }),
        })),
      };
    });
    const year = view.version.versionId.replace(/\D/g, "");
    boards.push({
      school,
      title: school === "sp" ? "Szkoła podstawowa" : "Liceum",
      note: view.version.status === "projekt" ? `projekt podstawy programowej ${year}` : `podstawa programowa ${year}`,
      grades,
      rows,
    });
  }
  return { boards, totals };
}

/** „Matematyka, fizyka, chemia i biologia” */
function listOf(names: string[]): string {
  const low = names.map((n, i) => (i === 0 ? n : n.toLowerCase()));
  return low.length > 1 ? `${low.slice(0, -1).join(", ")} i ${low[low.length - 1]}` : (low[0] ?? "");
}

/* ───────────────────────── części filmu ───────────────────────── */

/** Pole mapy, do którego należy lekcja (z identyfikatora podręcznika: `pp2026-sp-4-matematyka`, `…-lo-2-fizyka-podstawowy`). */
interface Pick {
  school: SchoolId;
  grade: number;
  subjectId: string;
  level: Level | null;
}
function pickOf(textbookId: string): Pick | null {
  const m = /^pp\d{4}-(sp|lo)-(\d)-(.+?)(?:-(podstawowy|rozszerzony))?$/.exec(textbookId);
  return m ? { school: m[1] as SchoolId, grade: Number(m[2]), subjectId: m[3]!, level: (m[4] as Level | undefined) ?? null } : null;
}
const PICKS = LESSONS.map((l) => pickOf(l.textbookId));
/** kiedy mapa wskazuje pola obu lekcji (s od początku części) */
const PICK_AT = [4.25, 4.75];

/** Opóźnienie wejścia elementu (s od początku części) – czyta je `promo.css`. */
const at = (seconds: number, extra?: CSSProperties) => ({ "--at": seconds.toFixed(3), ...extra }) as CSSProperties;

function MapPart({ boards, totals, subjectNames }: { boards: Board[]; totals: { books: number; lessons: number }; subjectNames: string[] }) {
  // liczby rosną z tygodnia na tydzień – film mówi, z którego dnia pochodzą
  const today = useMemo(() => new Date().toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" }), []);
  return (
    <section className="promo-part promo-map" data-part="map">
      <header className="promo-map-head">
        <p className="promo-eyebrow" data-in style={at(0.25)}>
          to już jest
        </p>
        <h2 data-in style={at(0.4)}>
          <span className="promo-count">{totals.books}</span>{" "}
          {plural(totals.books, "podręcznik", "podręczniki", "podręczników")}
          <i aria-hidden="true"> · </i>
          <span className="promo-count">{totals.lessons}</span>{" "}
          {plural(totals.lessons, "lekcja", "lekcje", "lekcji")}
        </h2>
        <p className="promo-map-sub" data-in style={at(0.7)}>
          <span className="promo-map-subjects">{listOf(subjectNames)}. </span>Każda lekcja odpowiada na wymaganie z&nbsp;podstawy programowej.
        </p>
      </header>
      <div className="promo-boards">
        {boards.map((board, b) => {
          const t0 = 0.95 + b * 0.55;
          return (
            <div key={board.school} className={`promo-board promo-board--${board.school}`} data-in style={at(t0 - 0.15, { "--n": board.grades.length } as CSSProperties)}>
              <div className="promo-board-head">
                <strong>{board.title}</strong>
                <span className="mono">{board.note}</span>
              </div>
              <div className="promo-grid-head" aria-hidden="true">
                <span className="promo-grid-corner mono">klasa</span>
                {board.grades.map((g) => (
                  <span key={g} className="promo-grade">
                    <small className="mono">klasa</small>
                    {board.school === "sp" ? toRoman(g) : g}
                  </span>
                ))}
              </div>
              {board.rows.map((row, r) => (
                <div key={row.id} className="promo-row" style={{ "--el": subjectTint(row.color), "--lines": row.lines.length } as CSSProperties}>
                  <div className="promo-name">
                    <span className="promo-sym">{row.symbol}</span>
                    <strong>{row.name}</strong>
                  </div>
                  <div className="promo-lines">
                    {row.lines.map((line, l) => (
                      <div key={line.level ?? "all"} className="promo-line">
                        {line.level && <span className="promo-level mono">{line.level === "podstawowy" ? "podstawa" : "rozszerzenie"}</span>}
                        {line.cells.map((cell, c) => {
                          const delay = t0 + 0.2 + c * 0.085 + (r + l * 0.5) * 0.06;
                          if (!cell) return <span key={c} className="promo-cell is-none" />;
                          if (cell === "plan") return <span key={c} className="promo-cell is-plan" data-in style={at(delay)} />;
                          const pick = PICKS.findIndex((p) => p && p.school === board.school && p.subjectId === row.id && p.grade === board.grades[c] && p.level === line.level);
                          return (
                            <span
                              key={c}
                              className="promo-cell is-ready"
                              data-in
                              data-pick={pick < 0 ? undefined : pick + 1}
                              style={at(delay, pick < 0 ? undefined : ({ "--pick-at": PICK_AT[pick] } as CSSProperties))}
                            >
                              <strong>{cell.n}</strong>
                              <small>{plural(cell.n, "lekcja", "lekcje", "lekcji")}</small>
                            </span>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <p className="promo-map-foot mono" data-in style={at(2.6)}>
        stan na {today} r. · lekcje czekają jeszcze na recenzję nauczycieli
      </p>
    </section>
  );
}

function NeedPart({ index, where, sentence, mark, source, title, color }: { index: number; where: string; sentence: string; mark: string; source: string; title: string; color: string }) {
  const cut = sentence.indexOf(mark);
  if (cut < 0) console.warn(`Film: w wymaganiu nie ma słów „${mark}” – cytat zostaje bez wyróżnienia.`);
  return (
    <section className="promo-part promo-need" data-part={`need-${index + 1}`} style={{ "--el": subjectTint(color) } as CSSProperties}>
      <div className="promo-need-card">
        <p className="promo-eyebrow" data-in style={at(0.15)}>
          {where}
        </p>
        <p className="promo-need-label" data-in style={at(0.3)}>
          Tego wymaga szkoła
        </p>
        <blockquote data-in style={at(0.5)}>
          {cut < 0 ? (
            <mark>„{sentence}”</mark>
          ) : (
            <>
              „{sentence.slice(0, cut)}
              <mark>{mark}</mark>
              {sentence.slice(cut + mark.length)}”
            </>
          )}
        </blockquote>
        <p className="promo-need-src mono" data-in style={at(0.75)}>
          {source}
        </p>
        <p className="promo-need-next" data-in style={at(1.25)}>
          <span>Tego uczy lekcja</span>
          <strong>{title}</strong>
        </p>
      </div>
    </section>
  );
}

function LessonPart({ index, where, title, color, spec, bare }: { index: number; where: string; title: string; color: string; spec: SceneSpec; bare: boolean }) {
  return (
    <section className={`promo-part promo-lesson${bare ? " is-bare" : ""}`} data-part={`lesson-${index + 1}`} style={{ "--el": subjectTint(color) } as CSSProperties}>
      <header className="promo-lesson-head">
        <p className="promo-eyebrow">lekcja · {where}</p>
        <h2>{title}</h2>
      </header>
      <div className="promo-lesson-body">
        <Scene spec={spec} />
      </div>
    </section>
  );
}

/* ───────────────────────── choreografia lekcji ───────────────────────── */

type Find = <T extends HTMLElement = HTMLElement>(selector: string, index?: number) => T;

/**
 * Ułamek: suwak „Licznik” bierze kolejne kawałki (jedna czwarta → trzy czwarte), suwak „Mianownik” kroi pizzę
 * drobniej, a na koniec model daje się obrócić.
 */
function* pizza(p: FilmPointer, find: Find): Beat {
  yield* p.wait(0.3);
  yield* p.appear(pointIn(find(".scene-stage"), 0.7, 0.86));
  yield* p.slide(find<HTMLInputElement>(".scene-slider input", 1), 3, 1.15, 0.65); // licznik 1 → 3
  yield* p.wait(0.35);
  yield* p.slide(find<HTMLInputElement>(".scene-slider input", 0), 8, 1.15, 0.6); // mianownik 4 → 8
  yield* p.wait(0.3);
  yield* p.drag(find(".scene-canvas canvas"), [0.38, 0.6], [150, -12], 1.2, 0.65);
  yield* p.wait(0.25);
  yield* p.vanish();
}

/**
 * Komórka: trzy kroki przewodnika prowadzą kamerę od błony do jądra, czwarty do mitochondriów (z uwalnianiem
 * energii), a potem model daje się obrócić.
 */
function* cell(p: FilmPointer, find: Find): Beat {
  const next = () => find(".scene-step-nav .btn-primary");
  yield* p.wait(0.4);
  yield* p.appear(pointIn(find(".scene-stage"), 0.75, 0.82));
  yield* p.goClick(next(), 0.8); // błona komórkowa
  yield* p.wait(0.6);
  yield* p.click(next()); // cytozol
  yield* p.wait(0.6);
  yield* p.click(next()); // jądro komórkowe
  yield* p.wait(1.4);
  yield* p.click(next()); // mitochondria
  yield* p.wait(1.3);
  yield* p.drag(find(".scene-canvas canvas"), [0.3, 0.55], [170, 22], 1.2, 0.6);
  yield* p.wait(0.25);
  yield* p.vanish();
}

const CHOREOGRAPHY = [pizza, cell];

/* ───────────────────────── kamera sceny otwarcia ───────────────────────── */

interface Camera {
  yaw: number;
  pitch: number;
  zoom: number;
}

/** Otwarcie: dojazd, a potem planeta rusza i obraca się już do końca części (przenikanie zastaje ją w ruchu). */
function openingCamera(t: number): Camera {
  const arrive = 1 - (1 - clamp01(t / 2.8)) ** 3;
  const x = Math.max(0, t - 1.1);
  const ramp = 1.4;
  const way = x < ramp ? (x * x) / (2 * ramp) : x - ramp / 2;
  return { yaw: -0.2 * way, pitch: 0.05 * smooth(x / 4), zoom: 1 + 0.12 * (1 - arrive) };
}

/** Zakończenie: planeta dokręca się przodem do widza i staje. */
function endingCamera(u: number): Camera {
  const k = 1 - smooth(u / 3.2);
  return { yaw: 0.62 * k, pitch: 0.04 * k, zoom: 1 + 0.05 * k };
}

/* ───────────────────────── strona ───────────────────────── */

interface FilmApi {
  seconds: number;
  fps: number;
  frames: number;
  ready: boolean;
  /** Następna klatka. Z `present` obietnica spełnia się dopiero, gdy klatka jest na ekranie (do zrzutu). */
  frame(present?: boolean): Promise<void>;
  rewind(): void;
}

export function PromoFilmPage() {
  // zegar filmu musi stanąć, zanim zamontują się sceny lekcji – stąd przy pierwszym renderze, nie w efekcie
  const [clock] = useState<FilmClock>(() => installFilmClock());
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const urlRef = useRef<HTMLParagraphElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const tickRef = useRef<HTMLElement>(null);
  const [format, setFormat] = useState<Format>(() => (window.innerHeight > window.innerWidth ? "pion" : "poziom"));
  const [off, setOff] = useState<string | null>(null);

  const { data: map } = useProjectMap();
  const { data: catalog } = useCatalog();
  const first = useLesson(LESSONS[0]!.textbookId, LESSONS[0]!.lessonId).data;
  const second = useLesson(LESSONS[1]!.textbookId, LESSONS[1]!.lessonId).data;

  const subjects = useMemo(() => new Map((catalog?.subjects ?? []).map((s) => [s.id, s])), [catalog]);
  const cover = useMemo(() => (map && catalog ? coverage(map, subjects) : null), [map, catalog, subjects]);
  const lessons = useMemo(() => {
    if (!first || !second || !catalog) return null;
    return [first, second].map((lesson: LessonResponse, i) => {
      const cfg = LESSONS[i]!;
      const spec = sceneSpec(lesson.markdown, cfg.model);
      const requirement = lesson.requirements[0];
      if (!spec || !requirement) return null;
      const year = cfg.textbookId.match(/^pp(\d{4})/)?.[1] ?? "";
      return {
        cfg,
        title: lesson.frontmatter.title,
        color: subjects.get(cfg.subjectId)?.color ?? "#c8f257",
        sentence: requirementSentence(requirement.text, cfg.excerptFrom),
        source: `podstawa programowa ${year} · ${subjects.get(cfg.subjectId)?.name.toLowerCase() ?? cfg.subjectId}`,
        spec: cfg.adapt(spec, format),
      };
    });
  }, [first, second, catalog, subjects, format]);
  const data = cover && lessons && lessons.every(Boolean) ? { cover, lessons: lessons as NonNullable<(typeof lessons)[number]>[] } : null;
  const broken = Boolean(first && second && catalog && lessons && !lessons.every(Boolean));

  useEffect(() => () => clock.uninstall(), [clock]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const url = urlRef.current;
    const pointerEl = pointerRef.current;
    const tickEl = tickRef.current;
    if (!root || !canvas || !url || !pointerEl || !tickEl || !data) return;
    const recording = new URLSearchParams(window.location.search).has("nagranie");
    const host = window as unknown as { __film?: FilmApi };
    let gone = false;
    let raf = 0;
    let engine: HeroEngine | null = null;

    const fps = PROMO.fps;
    const dt = 1 / fps;
    const fade = PROMO.fade;
    let cursor = 0;
    const parts = PROMO.parts.map(([id, seconds]) => {
      const part = { id, from: cursor, seconds, el: root.querySelector<HTMLElement>(`[data-part="${id}"]`) };
      cursor += seconds;
      return part;
    });
    const total = cursor;
    const frames = Math.round(total * fps);
    const partOf = (id: PartId) => parts.find((p) => p.id === id)!;
    /** widoczność części w chwili t; film zaczyna się i kończy pełnym obrazem */
    const shown = (p: (typeof parts)[number], t: number) => {
      const u = t - p.from;
      const fadeIn = p.from === 0 ? 1 : smooth(u / fade);
      const fadeOut = p.from + p.seconds >= total ? 1 : 1 - smooth((u - p.seconds + fade) / fade);
      return fadeIn * fadeOut;
    };

    const pointer = new FilmPointer(pointerEl, fps);
    const lessonRoots = [partOf("lesson-1").el!, partOf("lesson-2").el!];
    const beats: (Beat | null)[] = [null, null];
    const finder =
      (scope: HTMLElement): Find =>
      (selector, index = 0) => {
        const el = scope.querySelectorAll<HTMLElement>(selector)[index];
        if (!el) throw new Error(`Film: w lekcji nie ma elementu ${selector} [${index}]`);
        return el as never;
      };

    void import("../hero/engine")
      .then(async ({ HeroEngine }) => {
        if (gone) return;
        const e = new HeroEngine(canvas, {
          figures: PROMO.opening.figures,
          morphSeconds: PROMO.opening.morphSeconds,
          quality: 1,
          reducedMotion: false,
          onForm: () => {},
          onFail: () => setOff("Ta przeglądarka nie obsługuje WebGL – filmu nie da się tu odtworzyć."),
          dragTarget: canvas,
        });
        engine = e;

        /**
         * Pole sceny otwarcia – takie samo na początku i na końcu filmu. W poziomie scena stoi po prawej, a po lewej
         * jest miejsce na napisy (zdanie otwarcia, potem znak i adres); w pionie scena jest na środku, napisy pod nią.
         */
        const place = () => {
          const W = root.clientWidth;
          const H = root.clientHeight;
          if (H > W) e.resize(W, H, { x: W * 0.055, y: H * 0.075, w: W * 0.89, h: H * 0.69 }, 1.02);
          else e.resize(W, H, { x: W * 0.4, y: H * 0.03, w: W * 0.6, h: H * 0.94 }, 0.8);
        };

        const ending = partOf("ending");
        const opening = partOf("opening");
        let frame = 0;
        let heroT = 0;
        let morphed = false;

        /** scena otwarcia w chwili t filmu: liczy się tylko wtedy, gdy ją widać */
        const hero = (t: number) => {
          const u = t - ending.from;
          if (t <= opening.seconds) {
            const before = heroT;
            heroT = t;
            if (before < PROMO.opening.morphAt && PROMO.opening.morphAt <= t) e.goTo(1);
            const cam = openingCamera(t);
            e.setOrbit(cam.yaw, cam.pitch, cam.zoom);
            e.step(dt);
          } else if (u >= 0) {
            // pierwszy rysunek wraca nad książkę; gdy się domknie, scena rozbłyska, a z nią adres
            if (!morphed) {
              morphed = true;
              e.goTo(0);
            }
            for (const g of PROMO.ending.gestures) if (u - dt < g.at && g.at <= u) e.poke(g.who);
            const cam = endingCamera(u);
            e.setOrbit(cam.yaw, cam.pitch, cam.zoom);
            e.step(dt);
          }
          canvas.style.opacity = Math.max(shown(opening, t), shown(ending, t)).toFixed(4);
          url.style.setProperty("--in", smooth((u - 0.9) / 1.1).toFixed(4));
          url.style.setProperty("--pulse", e.flashLevel.toFixed(4));
          // zdanie otwarcia świeci światłem sceny tak samo jak adres: jaśnieje, gdy rysunek się domyka
          opening.el?.style.setProperty("--pulse", e.flashLevel.toFixed(4));
        };

        /** wszystko, co zależy tylko od czasu filmu: widoczność części i ich czas lokalny */
        const apply = (t: number) => {
          for (const p of parts) {
            if (!p.el) continue;
            p.el.style.setProperty("--o", shown(p, t).toFixed(4));
            p.el.style.setProperty("--t", (t - p.from).toFixed(4));
          }
          // znacznik klatki: dwa sąsiednie zrzuty zawsze różnią się choć jednym pikselem (zob. scripts/film.mjs)
          tickEl.style.backgroundColor = `rgb(6, 6, ${12 + (frame % 3)})`;
        };

        /** choreografia lekcji: rusza razem z częścią, jedna klatka filmu = jeden krok */
        const act = (t: number) => {
          lessonRoots.forEach((scope, i) => {
            const part = partOf(i === 0 ? "lesson-1" : "lesson-2");
            const u = t - part.from;
            if (u < 0 || u > part.seconds) return;
            beats[i] ??= CHOREOGRAPHY[i]!(pointer, finder(scope));
            const beat = beats[i]!;
            if (beat.next().done === false && u + dt > part.seconds) console.warn(`Film: choreografia lekcji ${i + 1} nie zmieściła się w swojej części.`);
          });
          pointer.frame();
        };

        const step = () => {
          frame++;
          const t = frame / fps;
          apply(t);
          act(t);
          clock.tick(dt);
          hero(t);
        };

        // ── przygotowanie: czcionki, sceny lekcji wczytane i rozgrzane ──
        place();
        await document.fonts.ready;
        // (`.scene-fallback` wewnątrz <canvas> to zwykła treść zastępcza płótna, nie błąd – stąd selektor dziecka)
        const sceneCanvas = (l: HTMLElement) => l.querySelector<HTMLCanvasElement>(".scene-canvas canvas");
        const mounted = () => lessonRoots.every((l) => !l.querySelector(".scene-loading, .scene-stage > .scene-fallback") && sceneCanvas(l));
        const started = () => lessonRoots.every((l) => _roots.has(sceneCanvas(l)!));
        const warm = async (ticks: number) => {
          for (let i = 0; i < ticks && !gone; i++) {
            clock.tick(dt);
            await clock.settle();
            clock.holdNewAnimations();
            await clock.painted();
          }
        };
        // przy zimnym starcie serwer deweloperski dopiero składa moduły scen – dajemy im do minuty
        for (const until = Date.now() + 60_000; Date.now() < until && !mounted() && !gone; ) await clock.painted();
        if (gone) return;
        if (!mounted()) {
          setOff("Sceny lekcji się nie wczytały – filmu nie da się odtworzyć.");
          return;
        }
        // Płótno 3D mierzy swój rozmiar z opóźnieniem 50 ms na zegarze strony, a ten u nas stoi. Dlatego: chwila
        // prawdziwego czasu (pomiar zdąży się zgłosić), kilka klatek filmu (opóźnienie mija), i dopiero wtedy
        // scena powstaje. Liczba klatek jest stała, więc film zaczyna się zawsze z tego samego stanu scen.
        await clock.pause(400);
        await warm(8);
        for (const until = Date.now() + 15_000; Date.now() < until && !started() && !gone; ) await clock.painted();
        if (gone) return;
        if (!started()) {
          setOff("Sceny lekcji nie wystartowały – filmu nie da się odtworzyć.");
          return;
        }
        // Sceny rysują się najwyżej w zagęszczeniu 1,5 (na telefonie to oszczędza baterię). Kadr pionowy jest
        // nagrywany gęściej, więc tu płótna dostają pełne zagęszczenie ekranu – inaczej model byłby na filmie
        // rozmyty. Płótno wraca do swojego limitu przy każdym przerysowaniu sceny, stąd podmiana samej funkcji.
        for (const l of lessonRoots) {
          const store = _roots.get(sceneCanvas(l)!)!.store;
          const setDpr = store.getState().setDpr;
          store.setState({ setDpr: () => setDpr(window.devicePixelRatio) });
          store.getState().setDpr(window.devicePixelRatio);
        }
        // kilkadziesiąt klatek bez widza: sceny kompilują programy cieniowania i ustawiają kamery
        await warm(45);
        if (gone) return;

        // ── klatka 0 ──
        pointer.reset();
        apply(0);
        const cam = openingCamera(0);
        e.setOrbit(cam.yaw, cam.pitch, cam.zoom);
        for (let left = PROMO.opening.lead; left > 1e-6; left -= dt) e.step(Math.min(left, dt));
        hero(0);
        root.dataset.ready = "1";

        if (recording) {
          const api: FilmApi = {
            seconds: total,
            fps,
            frames,
            ready: false,
            frame: async (present = true) => {
              step();
              await clock.settle();
              clock.holdNewAnimations();
              if (present) await clock.painted();
            },
            rewind: () => window.location.reload(),
          };
          host.__film = api;
          await clock.painted();
          api.ready = true;
          return;
        }

        // podgląd na żywo: ten sam stały krok co w nagraniu, jedna klatka filmu na klatkę ekranu
        let last = 0;
        let owed = 0;
        const loop = (now: number) => {
          owed = Math.min(owed + (last ? (now - last) / 1000 : dt), 3 * dt);
          last = now;
          if (!document.hidden && frame < frames && owed >= 0.75 * dt) {
            owed -= dt;
            clock.holdNewAnimations();
            step();
          }
          raf = clock.realFrame(loop);
        };
        raf = clock.realFrame(loop);
      })
      .catch((err: unknown) => {
        console.error(err);
        if (!gone) setOff("Nie udało się przygotować filmu – szczegóły w konsoli.");
      });

    const onResize = () => setFormat(window.innerHeight > window.innerWidth ? "pion" : "poziom");
    window.addEventListener("resize", onResize);
    return () => {
      gone = true;
      clock.cancelRealFrame(raf);
      window.removeEventListener("resize", onResize);
      engine?.destroy();
      delete host.__film;
    };
    // film budujemy raz, gdy są dane; zmiana formatu w podglądzie wymaga odświeżenia strony
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(data)]);

  const subjectNames = useMemo(() => {
    const seen = new Map<string, string>();
    for (const b of cover?.boards ?? []) for (const r of b.rows) seen.set(r.id, r.name);
    return [...seen.entries()].sort((a, b) => order(a[0]) - order(b[0])).map(([, name]) => name);
  }, [cover]);

  return (
    <div ref={rootRef} className="film promo" data-format={format}>
      <CosmicBackground even={0.62} />
      <canvas ref={canvasRef} className="film-canvas" aria-hidden="true" />

      <section className="promo-part promo-opening" data-part="opening">
        <p className="promo-say">
          {STATEMENT.map((line) => (
            <span key={line.text} className={`promo-say-line promo-say-${line.kind}`}>
              {line.text.split(" ").map((word, i) => (
                <span key={i}>
                  <span
                    className={`promo-say-word${line.tech && word.startsWith(line.tech) ? " is-tech" : ""}${line.kind === "main" && SOFT_WORDS.has(word) ? " is-soft" : ""}`}
                    style={at(line.at + i * WORD_STEP)}
                  >
                    {word}
                  </span>{" "}
                </span>
              ))}
            </span>
          ))}
        </p>
      </section>

      {data && (
        <>
          <MapPart boards={data.cover.boards} totals={data.cover.totals} subjectNames={subjectNames} />
          {data.lessons.map((l, i) => (
            <NeedPart key={`need-${i}`} index={i} where={l.cfg.where} sentence={l.sentence} mark={l.cfg.mark} source={l.source} title={l.title} color={l.color} />
          ))}
          {data.lessons.map((l, i) => (
            <LessonPart key={`lesson-${i}`} index={i} where={l.cfg.where} title={l.title} color={l.color} spec={l.spec} bare={l.cfg.bare === format} />
          ))}
        </>
      )}

      <section className="promo-part promo-ending" data-part="ending">
        <div className="promo-sign">
          <h1 className="promo-brand" data-in style={at(0.5, { "--dur": "0.8" } as CSSProperties)}>
            <span>Podręcznik</span>
            <span>XXI</span>
          </h1>
          <p ref={urlRef} className="film-url">
            <span className="film-url-prefix">{ADDRESS.prefix}</span>
            <span className="film-url-name">{ADDRESS.name}</span>
            <span className="film-url-ending">{ADDRESS.ending}</span>
          </p>
          <p className="promo-open" data-in style={at(2.1, { "--dur": "0.8" } as CSSProperties)}>
            Wystarczy otworzyć.
          </p>
        </div>
      </section>

      <div ref={pointerRef} className="promo-pointer" aria-hidden="true">
        <i className="promo-pointer-ring" />
        <svg className="promo-pointer-arrow" viewBox="0 0 24 24" width="26" height="26">
          <path d="M4.5 2.5v17.2l4.6-4.3 3.2 7.1 2.9-1.3-3.2-7h6.4z" />
        </svg>
        <i className="promo-pointer-touch" />
      </div>
      <i ref={tickRef} className="promo-tick" aria-hidden="true" />
      {(off || broken) && <p className="film-off">{off ?? "W lekcjach nie ma scen albo wymagań, które pokazuje film – sprawdź listę LESSONS."}</p>}
    </div>
  );
}
