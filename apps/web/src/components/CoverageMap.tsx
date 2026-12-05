import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { plural, toRoman, type Level, type MapCell, type SchoolId, type Subject } from "@podrecznik/shared";
import { subjectTint } from "../lib/color";
import { coverageOf, shortYear, useClasses, type CoverageBasis, type CoverageView } from "../lib/library";
import { useLastLesson, useProgress } from "../lib/progress";
import { Segmented } from "./Segmented";
import "./CoverageMap.css";

/**
 * „Otwórz podręcznik” na stronie głównej: najpierw wybór szkoły (podstawowa albo liceum – to dwie różne drogi),
 * potem mapa pokrycia – przedmioty w wierszach, klasy w kolumnach. Pole z liczbą lekcji otwiera gotowy podręcznik,
 * „w przygotowaniu” otwiera spis tematów z podstawy programowej, kreska znaczy, że w tej klasie przedmiotu nie ma.
 * W liceum każdy przedmiot ma dwa wiersze: zakres podstawowy i rozszerzony.
 *
 * Dane pochodzą z tej samej mapy co strona `/mapa`. Każda klasa pokazuje podręczniki do podstawy, która obowiązuje
 * ją w bieżącym roku szkolnym (2026/27: klasa IV – nowa podstawa, klasy V–VIII i liceum – dotychczasowa); podręczniki
 * do nowej podstawy dla kolejnych roczników są na półce klasy.
 */

const SUBJECT_ORDER = ["matematyka", "fizyka", "chemia", "biologia"];
const STORE_KEY = "pxxi.szkola";

const gradeName = (school: SchoolId, g: number) => (school === "sp" ? toRoman(g) : String(g));

/** „klasa IV”, „klasy V–VIII” albo „klasy 1, 3” – z czasownikiem w dobrej liczbie. */
function classes(school: SchoolId, grades: number[], verb: [string, string]): string {
  const names = grades.map((g) => gradeName(school, g));
  const run = grades.every((g, i) => i === 0 || g === grades[i - 1]! + 1);
  if (names.length === 1) return `klasa ${names[0]} ${verb[0]}`;
  return `klasy ${run ? `${names[0]}–${names[names.length - 1]}` : names.join(", ")} ${verb[1]}`;
}

/** Jedno zdanie pod przełącznikiem: z której podstawy są podręczniki na mapie. */
function versionNote(view: CoverageView): string {
  const year = shortYear(view.year);
  if (view.basis === "next") {
    if (view.school === "lo") {
      const since = view.nextSince ? `od roku szkolnego ${shortYear(view.nextSince)}` : "dla kolejnych roczników";
      return `Podręczniki do nowej podstawy programowej (${since}${view.nextDraft ? ", na razie projekt – może się jeszcze zmienić" : ""}). Klasa 1 to wspólny rok bazowy, a rozszerzenie zaczyna się od klasy 2.`;
    }
    return "Podręczniki do nowej podstawy programowej (reforma 2026) – wchodzi rocznikami, zaczynając od klasy IV.";
  }
  const [newer, ...older] = view.byVersion;
  if (!newer || older.length === 0) return `Mapa pokazuje podręczniki do podstawy programowej, która obowiązuje w roku szkolnym ${year}.`;
  const rest = older.flatMap((v) => v.grades).sort((a, b) => a - b);
  return `W roku szkolnym ${year} ${classes(view.school, newer.grades, ["uczy się", "uczą się"])} według nowej podstawy programowej, a ${classes(view.school, rest, ["", ""]).trim()} – według dotychczasowej. Mapa pokazuje każdej klasie jej podręczniki.`;
}

const order = (id: string) => (SUBJECT_ORDER.indexOf(id) === -1 ? 99 : SUBJECT_ORDER.indexOf(id));
const lessonsOf = (cell: MapCell, level: Level | null) => cell.textbooks.filter((t) => t.level === level).reduce((x, t) => x + t.lessonsWithContent, 0);

export function CoverageMap({ subjects, highlight }: { subjects: Map<string, Subject>; highlight?: string | null }) {
  const { schools: classList, map } = useClasses();
  const { countDone } = useProgress();
  const last = useLastLesson();
  const [school, setSchool] = useState<SchoolId>("sp");
  const [basis, setBasis] = useState<CoverageBasis>("current");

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

  const views = useMemo(
    () => ({ sp: coverageOf(map, classList, "sp", basis), lo: coverageOf(map, classList, "lo", basis) }),
    [map, classList, basis],
  );
  const view = views[school];
  const rows = useMemo(() => [...(view?.rows ?? [])].sort((a, b) => order(a.subjectId) - order(b.subjectId)), [view]);
  const grades = view?.grades ?? [];
  const planned = view?.planned ?? 0;

  const summary = (s: SchoolId) => {
    const v = views[s];
    if (!v || v.grades.length === 0) return "";
    const first = gradeName(s, v.grades[0]!.grade);
    const lastG = gradeName(s, v.grades[v.grades.length - 1]!.grade);
    return `${v.grades.length === 1 ? `klasa ${first}` : `klasy ${first}–${lastG}`} · ${v.books} ${plural(v.books, "podręcznik", "podręczniki", "podręczników")}`;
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
          {view.hasOther && (
            <div className="cov-basis">
              <span className="cov-basis-label mono" id="cov-basis-label">
                Podstawa programowa
              </span>
              <Segmented role="group" aria-labelledby="cov-basis-label">
                <button type="button" aria-pressed={basis === "current"} onClick={() => setBasis("current")}>
                  Obecna <small>· {shortYear(view.year)}</small>
                </button>
                <button type="button" aria-pressed={basis === "next"} onClick={() => setBasis("next")}>
                  {view.nextDraft ? "Nowa (projekt)" : "Nowa"}
                  {view.nextSince && <small> · od {shortYear(view.nextSince)}</small>}
                </button>
              </Segmented>
            </div>
          )}

          <div className="cov-meta">
            <div className="cov-notes">
              <p className="muted">
                {versionNote(view)}{" "}
                <Link to="/wersje">Która podstawa obowiązuje którą klasę? →</Link>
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
              {grades.map(({ grade }) => (
                <span key={grade} className="cov-grade">
                  <small className="mono">klasa</small>
                  {gradeName(school, grade)}
                </span>
              ))}
            </div>

            {rows.map((row) => {
              const { lines } = row;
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
                      {line.cells.map((at, i) => {
                        const g = grades[i]!.grade;
                        const cell = at?.cell;
                        const where = `${row.name}, klasa ${gradeName(school, g)}${line.level ? `, zakres ${line.level}` : ""}`;
                        if (!at || !cell)
                          return (
                            <span key={g} className="cov-cell is-none" aria-hidden="true" title="W tej klasie nie ma tego przedmiotu w tym zakresie">
                              <i />
                            </span>
                          );
                        const n = lessonsOf(cell, line.level);
                        const href = line.level ? `/podrecznik/${at.versionId}/${school}/${g}/${row.subjectId}?level=${line.level}` : (cell.href ?? "#");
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
                ? "Zakres podstawowy to wspólny program dla wszystkich; rozszerzony sięga głębiej i przygotowuje do rozszerzonej matury."
                : "Dla klas I–III nie przygotowujemy lekcji."}{" "}
              {planned > 0 && `Kolejne przedmioty (${planned}) dołączą później.`}
            </p>
            <div className="cov-foot-links">
              <Link to="/podreczniki">Wszystkie podręczniki i wyszukiwarka →</Link>
              <Link to="/mapa">Stan prac projektu →</Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
