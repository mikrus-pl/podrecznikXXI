import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { plural, toRoman, type Level, type MapCell, type MapResponse, type MapRow, type MapSchool, type MapVersion, type SchoolId, type Subject } from "@podrecznik/shared";
import { useProjectMap } from "../lib/api";
import { subjectTint } from "../lib/color";
import { useLastLesson, useProgress } from "../lib/progress";
import "./CoverageMap.css";

/**
 * „Otwórz podręcznik” na stronie głównej: najpierw wybór szkoły (podstawowa albo liceum – to dwie różne drogi),
 * potem mapa pokrycia – przedmioty w wierszach, klasy w kolumnach. Pole z liczbą lekcji otwiera gotowy podręcznik,
 * „w przygotowaniu” otwiera spis tematów z podstawy programowej, kreska znaczy, że w tej klasie przedmiotu nie ma.
 * W liceum każdy przedmiot ma dwa wiersze: zakres podstawowy i rozszerzony.
 *
 * Dane pochodzą z tej samej mapy co strona `/mapa`; pokazujemy tę wersję podstawy, do której w danej szkole
 * powstały podręczniki (dziś: nowa podstawa SP 2026 i projekt dla liceów 2027).
 */

const SUBJECT_ORDER = ["matematyka", "fizyka", "chemia", "biologia"];
const STORE_KEY = "pxxi.szkola";

/** Od kiedy i gdzie obowiązuje podstawa, do której piszemy – jedno zdanie pod przełącznikiem. */
const VERSION_NOTE: Record<string, string> = {
  pp2026: "Mapa pokazuje nową podstawę programową: od września 2026 r. obowiązuje w klasach I i IV, a co roku obejmuje kolejne.",
  pp2027: "Mapa pokazuje nową podstawę dla liceów – na razie to projekt, który ma wejść we wrześniu 2027 r., począwszy od klasy 1.",
};

interface Line {
  level: Level | null;
  cells: (MapCell | null)[];
}
interface SubjectRows {
  row: MapRow;
  lines: Line[];
}

function pick(map: MapResponse | undefined, school: SchoolId): { version: MapVersion; data: MapSchool } | null {
  let best: { version: MapVersion; data: MapSchool; lessons: number } | null = null;
  for (const version of map?.versions ?? []) {
    const data = version.schools.find((s) => s.school === school);
    if (!data) continue;
    const lessons = data.rows.reduce((sum, r) => sum + r.cells.reduce((x, c) => x + c.lessonsWithContent, 0), 0);
    if (!best || lessons >= best.lessons) best = { version, data, lessons };
  }
  return best && best.lessons > 0 ? best : null;
}

const order = (id: string) => (SUBJECT_ORDER.indexOf(id) === -1 ? 99 : SUBJECT_ORDER.indexOf(id));
const gradeName = (school: SchoolId, g: number) => (school === "sp" ? toRoman(g) : String(g));
const lessonsOf = (cell: MapCell, level: Level | null) => cell.textbooks.filter((t) => t.level === level).reduce((x, t) => x + t.lessonsWithContent, 0);

export function CoverageMap({ subjects, highlight }: { subjects: Map<string, Subject>; highlight?: string | null }) {
  const { data: map } = useProjectMap();
  const { countDone } = useProgress();
  const last = useLastLesson();
  const [school, setSchool] = useState<SchoolId>("sp");

  // zapamiętany wybór, a przy pierwszej wizycie – szkoła ostatnio otwartej lekcji
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORE_KEY);
    } catch {
      /* tryb prywatny */
    }
    if (saved === "sp" || saved === "lo") setSchool(saved);
    else if (last?.href.includes("-lo-")) setSchool("lo");
    // tylko przy wejściu na stronę: późniejsza zmiana „ostatniej lekcji” nie powinna przełączać widoku pod palcem
  }, []);
  const choose = (s: SchoolId) => {
    setSchool(s);
    try {
      window.localStorage.setItem(STORE_KEY, s);
    } catch {
      /* tryb prywatny */
    }
  };

  const views = useMemo(() => ({ sp: pick(map, "sp"), lo: pick(map, "lo") }), [map]);
  const view = views[school];

  const { rows, grades, planned } = useMemo(() => {
    if (!view) return { rows: [] as SubjectRows[], grades: [] as number[], planned: 0 };
    const inPlan = view.data.rows.filter((r) => !r.outOfScope);
    const ready = inPlan.filter((r) => r.cells.some((c) => c.status === "lekcje")).sort((a, b) => order(a.subjectId) - order(b.subjectId));
    const grades = view.data.grades.filter((g) => ready.some((r) => r.cells.some((c) => c.grade === g)));
    const rows = ready.map((row): SubjectRows => {
      const levels = school === "lo" ? (["podstawowy", "rozszerzony"] as Level[]).filter((l) => row.cells.some((c) => c.levels.includes(l))) : [null];
      return {
        row,
        lines: levels.map((level) => ({ level, cells: grades.map((g) => row.cells.find((c) => c.grade === g && c.levels.includes(level)) ?? null) })),
      };
    });
    return { rows, grades, planned: inPlan.length - ready.length };
  }, [view, school]);

  const summary = (s: SchoolId) => {
    const v = views[s];
    if (!v) return "";
    const books = v.data.rows.flatMap((r) => r.cells.flatMap((c) => c.textbooks.filter((t) => t.lessonsWithContent > 0)));
    const gs = v.data.grades.filter((g) => v.data.rows.some((r) => r.cells.some((c) => c.grade === g && c.status === "lekcje")));
    if (gs.length === 0) return "";
    const first = gradeName(s, gs[0]!);
    const lastG = gradeName(s, gs[gs.length - 1]!);
    return `${gs.length === 1 ? `klasa ${first}` : `klasy ${first}–${lastG}`} · ${books.length} ${plural(books.length, "podręcznik", "podręczniki", "podręczników")}`;
  };

  return (
    <div className="cov-wrap">
      <div className="school-switch" role="group" aria-label="Szkoła">
        {(["sp", "lo"] as const).map((s) => (
          <button key={s} type="button" aria-pressed={school === s} className={`school-tab${school === s ? " is-active" : ""}`} onClick={() => choose(s)}>
            <strong>{s === "sp" ? "Szkoła podstawowa" : "Liceum"}</strong>
            <span className="mono">{summary(s) || "…"}</span>
          </button>
        ))}
      </div>

      {view && (
        <>
          <div className="cov-meta">
            <div className="cov-notes">
              <p className="muted">{VERSION_NOTE[view.version.versionId] ?? `Mapa pokazuje podstawę programową ${view.version.shortName}.`}</p>
              <p className="cov-bridge">
                Uczysz się jeszcze według dotychczasowej podstawy? Wiele tematów jest wspólnych, ale część wypada w innej
                klasie – szukaj po nazwie zagadnienia. <Link to="/wersje">Sprawdź swoją klasę →</Link>
              </p>
            </div>
            <ul className="cov-legend mono" aria-label="Legenda mapy">
              <li>
                <i className="cov-key is-ready" aria-hidden="true" /> gotowe
              </li>
              <li>
                <i className="cov-key is-plan" aria-hidden="true" /> w przygotowaniu
              </li>
              <li>
                <i className="cov-key is-none" aria-hidden="true" /> nie ma w tej klasie
              </li>
            </ul>
          </div>

          {/* Czytnik ekranu dostaje grupę odnośników z pełnymi etykietami („Matematyka, klasa IV: 106 lekcji…”);
              nagłówki kolumn i wierszy są tylko dla oka, więc je przed nim chowamy. */}
          <div className={`cov cov--${school}`} role="group" aria-label={`Mapa pokrycia: ${school === "sp" ? "szkoła podstawowa" : "liceum"}`} style={{ "--n": grades.length } as CSSProperties}>
            <div className="cov-head" aria-hidden="true">
              <span className="cov-corner mono">{school === "lo" ? "przedmiot i zakres" : "przedmiot"}</span>
              {grades.map((g) => (
                <span key={g} className="cov-grade">
                  <small className="mono">klasa</small>
                  {gradeName(school, g)}
                </span>
              ))}
            </div>

            {rows.map(({ row, lines }) => {
              const subj = subjects.get(row.subjectId);
              return (
                <div
                  key={row.subjectId}
                  className={`cov-subject${highlight === row.subjectId ? " is-marked" : ""}`}
                  style={{ "--el": subjectTint(subj?.color ?? "#c8f257"), "--lines": lines.length } as CSSProperties}
                >
                  <div className="cov-name" aria-hidden="true">
                    <span className="cov-sym">{subj?.symbol ?? row.name.slice(0, 2)}</span>
                    <strong>{row.name}</strong>
                  </div>
                  {lines.map((line) => (
                    <div key={line.level ?? "all"} className="cov-line">
                      <span className="cov-level mono" aria-hidden="true">
                        {line.level ? (line.level === "podstawowy" ? "podstawa" : "rozszerzenie") : ""}
                      </span>
                      {line.cells.map((cell, i) => {
                        const g = grades[i]!;
                        const where = `${row.name}, klasa ${gradeName(school, g)}${line.level ? `, zakres ${line.level}` : ""}`;
                        if (!cell)
                          return (
                            <span key={g} className="cov-cell is-none" aria-hidden="true" title="W tej klasie nie ma tego przedmiotu w tym zakresie">
                              <i />
                            </span>
                          );
                        const n = lessonsOf(cell, line.level);
                        const href = line.level ? `/podrecznik/${view.version.versionId}/${school}/${g}/${row.subjectId}?level=${line.level}` : (cell.href ?? "#");
                        if (n === 0)
                          return (
                            <Link key={g} to={href} className="cov-cell is-plan" aria-label={`${where}: w przygotowaniu – zobacz tematy z podstawy programowej`} title="W przygotowaniu – zobacz tematy z podstawy programowej">
                              <span className="cov-plan-long">w przygotowaniu</span>
                              <span className="cov-plan-short" aria-hidden="true">
                                …
                              </span>
                            </Link>
                          );
                        const book = cell.textbooks.find((t) => t.level === line.level && t.lessonsWithContent > 0);
                        const done = book ? countDone(book.id) : 0;
                        return (
                          <Link key={g} to={book?.href ?? href} className="cov-cell is-ready" aria-label={`${where}: ${n} ${plural(n, "lekcja", "lekcje", "lekcji")} – otwórz podręcznik`}>
                            <strong>{n}</strong>
                            <span>{plural(n, "lekcja", "lekcje", "lekcji")}</span>
                            {done > 0 && <i className="cov-done" style={{ "--p": Math.min(1, done / n) } as CSSProperties} title={`Ukończono ${done} z ${n}`} />}
                          </Link>
                        );
                      })}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          <div className="cov-foot">
            <p className="muted">
              {school === "lo"
                ? "W projekcie nowej podstawy klasa 1 to wspólny rok w zakresie podstawowym, a rozszerzenia zaczynają się od klasy 2. Zakres podstawowy to wspólny program dla wszystkich; rozszerzony sięga głębiej i przygotowuje do rozszerzonej matury."
                : "W nowej podstawie fizyka, chemia i biologia zaczynają się w klasie VII. Dla klas I–III nie przygotowujemy lekcji."}{" "}
              {planned > 0 && `Kolejne przedmioty (${planned}) dołączą później.`}
            </p>
            <div className="cov-foot-links">
              <Link to="/mapa">Pełna mapa projektu →</Link>
              <Link to="/nauka">Wybierz krok po kroku →</Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
