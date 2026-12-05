import { useMemo, type CSSProperties } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import {
  plural,
  stageOf,
  toRoman,
  type Level,
  type MapCell,
  type SchoolId,
} from "@podrecznik/shared";
import { Segmented } from "../components/Segmented";
import { SUBJECT_ICON_IDS, SubjectIcon } from "../components/subject-icons/SubjectIcon";
import { useCatalog, useImplementation, useProjectMap } from "../lib/api";
import { subjectTint } from "../lib/color";
import { useDocumentTitle } from "../lib/hooks";
import { currentSchoolYear, versionYear } from "../lib/labels";
import { LEVEL_SHORT, shortYear } from "../lib/library";
import "./Subject.css";

interface ResolvedClassItem {
  school: SchoolId;
  grade: number;
  versionId: string;
  cell: MapCell;
}

interface CurriculumTab {
  key: string;
  title: string;
  sub: string;
  /** pojedyncza podstawa albo null dla widoku złożonego „Obecna (rok szkolny)” */
  singleVersionId: string | null;
  isDraft: boolean;
  items: ResolvedClassItem[];
}

const VERSION_ORDER = ["pp2026", "pp2027", "pp2025", "pp2024"] as const;
const ICON_SET = new Set(SUBJECT_ICON_IDS);

const GROUP_LABELS: Record<string, string> = {
  scisle: "Przedmiot ścisły",
  przyrodnicze: "Przedmiot przyrodniczy",
  humanistyczne: "Przedmiot humanistyczny",
  spoleczne: "Przedmiot społeczny",
  jezykowe: "Przedmiot językowy",
  artystyczne: "Przedmiot artystyczny",
  techniczne: "Przedmiot techniczny",
  "zdrowie-i-ruch": "Zdrowie i bezpieczeństwo",
  wczesnoszkolne: "Edukacja wczesnoszkolna",
};

const VERSION_SUB: Record<string, string> = {
  pp2026: "(Reforma26)",
  pp2027: "(projekt LO)",
  pp2025: "(dotychczasowa)",
  pp2024: "(archiwalna)",
};

function signatureOf(items: ResolvedClassItem[]) {
  return items.map((x) => `${x.school}:${x.grade}:${x.versionId}`).join("|");
}

function bookHref(item: ResolvedClassItem, subjectId: string, level: Level | null) {
  const existing = item.cell.textbooks.find((t) => t.level === level && t.lessonsWithContent > 0);
  if (existing) return existing.href;
  const q = level ? `?level=${level}` : "";
  return `/podrecznik/${item.versionId}/${item.school}/${item.grade}/${subjectId}${q}`;
}

function curriculumHref(versionId: string, school: SchoolId, subjectId: string, sampleGrade: number, level: Level | null) {
  const q = new URLSearchParams({ stage: stageOf(school, sampleGrade) });
  if (level) q.set("level", level);
  return `/podstawa/${versionId}/${school}/${subjectId}?${q.toString()}`;
}

export function SubjectPage() {
  const { subjectId } = useParams();
  const [search, setSearch] = useSearchParams();
  const { data: catalog, isLoading: catLoading } = useCatalog();
  const { data: map, isLoading: mapLoading } = useProjectMap();
  const { data: impl, isLoading: implLoading } = useImplementation();

  const subject = catalog?.subjects.find((s) => s.id === subjectId);
  useDocumentTitle(subject ? `${subject.name} – podręczniki i klasy` : "Przedmiot");

  const thisYear = currentSchoolYear();
  const shortThisYear = shortYear(thisYear);

  // Które pary (wersja, szkoła) faktycznie występują w harmonogramie wdrażania (np. pp2027 dotyczy tylko liceum).
  const applicablePairs = useMemo(() => {
    const set = new Set<string>();
    if (impl?.matrix) {
      for (const y of impl.schoolYears) {
        for (const s of ["sp", "lo"] as const) {
          const grades = impl.matrix[y]?.[s];
          if (!grades) continue;
          for (const ver of Object.values(grades)) set.add(`${ver}|${s}`);
        }
      }
    }
    return set;
  }, [impl]);

  // Budujemy wyłącznie te zakładki podstaw programowych, w których ten przedmiot faktycznie istnieje.
  const tabs = useMemo((): CurriculumTab[] => {
    if (!map || !subjectId) return [];

    const pairAllowed = (versionId: string, school: SchoolId) => {
      if (applicablePairs.size > 0) return applicablePairs.has(`${versionId}|${school}`);
      return !(versionId === "pp2027" && school === "sp");
    };

    // Wszystkie komórki przedmiotu w danej wersji i szkole
    const cellsFor = (versionId: string, school: SchoolId): MapCell[] => {
      const ver = map.versions.find((v) => v.versionId === versionId);
      const sch = ver?.schools.find((x) => x.school === school);
      const row = sch?.rows.find((r) => r.subjectId === subjectId);
      if (!row) return [];
      const usable = row.cells.filter((c) => c.status !== "brak-danych");
      const inScope = usable.filter((c) => !c.outOfScope);
      return inScope.length > 0 ? inScope : usable;
    };

    // 1. Zakładka „Obecna” – łączy dla każdej klasy wersję obowiązującą w bieżącym roku szkolnym
    const currentItems: ResolvedClassItem[] = [];
    if (impl?.matrix?.[thisYear]) {
      for (const school of ["sp", "lo"] as const) {
        const gradesMap = impl.matrix[thisYear]?.[school] ?? {};
        const sortedGrades = Object.keys(gradesMap)
          .map(Number)
          .sort((a, b) => a - b);
        for (const grade of sortedGrades) {
          const vId = gradesMap[String(grade)];
          if (!vId) continue;
          const cell = cellsFor(vId, school).find((c) => c.grade === grade);
          if (cell) currentItems.push({ school, grade, versionId: vId, cell });
        }
      }
    }

    const out: CurriculumTab[] = [];
    const seenSigs = new Set<string>();

    if (currentItems.length > 0) {
      const distinctVers = [...new Set(currentItems.map((x) => x.versionId))];
      const single = distinctVers.length === 1 ? distinctVers[0]! : null;
      out.push({
        key: "current",
        title: single ? versionYear(single) : shortThisYear,
        sub: "(obecna)",
        singleVersionId: single,
        isDraft: false,
        items: currentItems,
      });
      seenSigs.add(signatureOf(currentItems));
    }

    // 2. Zakładki dla konkretnych roczników podstaw (tylko tam, gdzie przedmiot realnie występuje)
    for (const vId of VERSION_ORDER) {
      // Pomijamy archiwalną pp2024, jeśli przedmiot ma nowsze podstawy – zostawiamy ją, gdy to jedyna wersja (np. HiT)
      if (vId === "pp2024" && out.length > 0) continue;
      const items: ResolvedClassItem[] = [];
      for (const school of ["sp", "lo"] as const) {
        if (!pairAllowed(vId, school)) continue;
        for (const cell of cellsFor(vId, school)) {
          items.push({ school, grade: cell.grade, versionId: vId, cell });
        }
      }
      if (items.length === 0) continue;
      const sig = signatureOf(items);
      if (seenSigs.has(sig)) continue;
      seenSigs.add(sig);
      out.push({
        key: vId,
        title: versionYear(vId),
        sub: VERSION_SUB[vId] ?? "",
        singleVersionId: vId,
        isDraft: vId === "pp2027",
        items,
      });
    }

    // Jeśli obok „current” pojawiła się też pełna zakładka tej samej podstawy (np. Przyroda: w 2026/27 tylko kl. IV,
    // a pełna PP 2026 to kl. IV–VI), etykietujemy „current” rokiem szkolnym „2026/27”, żeby oba przyciski nie miały „2026”.
    const first = out[0];
    if (first && first.key === "current" && first.singleVersionId && out.some((t) => t.key === first.singleVersionId)) {
      first.title = shortThisYear;
    }

    return out;
  }, [map, impl, subjectId, thisYear, shortThisYear, applicablePairs]);

  const rawTab = search.get("podstawa");
  const activeTab = tabs.find((t) => t.key === rawTab) ?? tabs[0];

  const selectTab = (key: string) => {
    setSearch(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (key === tabs[0]?.key) next.delete("podstawa");
        else next.set("podstawa", key);
        return next;
      },
      { replace: true },
    );
  };

  // Podsumowanie w wybranej podstawie
  const stats = useMemo(() => {
    if (!activeTab) return { readyBooks: 0, readyLessons: 0, readyScenes: 0, totalClasses: 0 };
    let readyBooks = 0;
    let readyLessons = 0;
    let readyScenes = 0;
    for (const item of activeTab.items) {
      for (const tb of item.cell.textbooks) {
        if (tb.lessonsWithContent > 0) {
          readyBooks++;
          readyLessons += tb.lessonsWithContent;
          readyScenes += tb.lessonsWithScene;
        }
      }
    }
    return { readyBooks, readyLessons, readyScenes, totalClasses: activeTab.items.length };
  }, [activeTab]);

  // Grupy według etapu szkoły (tylko etapy obecne w wybranej podstawie)
  const schoolGroups = useMemo(() => {
    if (!activeTab) return [];
    const groups: { school: SchoolId; name: string; items: ResolvedClassItem[] }[] = [];
    for (const school of ["sp", "lo"] as const) {
      const items = activeTab.items.filter((x) => x.school === school).sort((a, b) => a.grade - b.grade);
      if (items.length === 0) continue;
      groups.push({
        school,
        name: school === "sp" ? "Szkoła podstawowa" : "Liceum ogólnokształcące",
        items,
      });
    }
    return groups;
  }, [activeTab]);

  const loading = catLoading || mapLoading || implLoading;
  if (loading) {
    return (
      <div className="page subject-page">
        <div className="skeleton" style={{ height: 180, marginTop: 32 }} />
        <div className="skeleton" style={{ height: 280, marginTop: 20 }} />
      </div>
    );
  }

  if (!subject || !subjectId) {
    return (
      <div className="page subject-page">
        <div className="empty" style={{ marginTop: 48 }}>
          <h1 style={{ fontSize: 28, marginBottom: 10 }}>Nie znaleziono przedmiotu</h1>
          <p className="muted">Sprawdź listę przedmiotów w katalogu podręczników lub na stronie głównej.</p>
          <p style={{ marginTop: 20 }}>
            <Link to="/podreczniki" className="btn btn-primary">
              Wszystkie podręczniki →
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const tint = subjectTint(subject.color);
  const hasCustomIcon = ICON_SET.has(subject.id);
  const allReadyLessonsAcrossAnyTab = tabs.some((t) => t.items.some((x) => x.cell.lessonsWithContent > 0));

  return (
    <div className="page subject-page" style={{ "--el": tint, "--subject": subject.color } as CSSProperties}>
      <nav className="subj-crumbs" aria-label="Ścieżka nawigacji">
        <Link to="/" className="subj-crumb">
          ← Strona główna
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/podreczniki" className="subj-crumb">
          Wszystkie podręczniki
        </Link>
        <span aria-hidden="true">/</span>
        <span className="subj-crumb-cur" aria-current="page">
          {subject.name}
        </span>
      </nav>

      <header className="subj-hero glass">
        <div className="subj-mark" aria-hidden="true">
          {hasCustomIcon ? (
            <SubjectIcon subjectId={subject.id} size={76} className="subj-hero-icon" />
          ) : (
            <div className="subj-symbol-box">
              <span className="subj-symbol">{subject.symbol}</span>
            </div>
          )}
        </div>

        <div className="subj-hero-body">
          <div className="subj-meta-row">
            <span className="eyebrow">{GROUP_LABELS[subject.group] ?? "Przedmiot"}</span>
            {stats.readyLessons > 0 ? (
              <span className="pill lime">
                <span className="dot" /> Gotowe podręczniki · {stats.readyLessons}{" "}
                {plural(stats.readyLessons, "lekcja", "lekcje", "lekcji")}
              </span>
            ) : subject.outOfScope ? (
              <span className="pill">Poza planem projektu · tylko wymagania podstawy</span>
            ) : (
              <span className="pill cyan">
                <span className="dot" /> W planie projektu · dostępny spis wymagań
              </span>
            )}
            {stats.readyScenes > 0 && (
              <span className="pill">
                {stats.readyScenes} {plural(stats.readyScenes, "scena interaktywna", "sceny interaktywne", "scen interaktywnych")}
              </span>
            )}
          </div>

          <h1>{subject.name}</h1>
          {subject.tagline && <p className="subj-tagline">{subject.tagline}</p>}

          <p className="subj-lead">
            {stats.readyLessons > 0
              ? "Wybierz podstawę programową i klasę poniżej, żeby od razu otworzyć gotowy podręcznik."
              : allReadyLessonsAcrossAnyTab
                ? "W tej podstawie pokazujemy szkic tematów z wymagań; gotowe lekcje są dostępne w podstawowej zakładce."
                : "Ten przedmiot jest w planie projektu – nie ma jeszcze opracowanych lekcji, ale dla każdej dostępnej klasy możesz od razu otworzyć plan tematów i pełne wymagania z podstawy programowej."}
          </p>
        </div>
      </header>

      {tabs.length > 0 && activeTab ? (
        <>
          <section className="subj-controls" aria-label="Wybór podstawy programowej">
            <div className="subj-controls-left">
              <span className="subj-controls-label" id="subj-basis-heading">
                {tabs.length > 1 ? "Podstawa programowa (tylko te, w których jest ten przedmiot)" : "Podstawa programowa"}
              </span>
              {tabs.length > 1 ? (
                <Segmented className="subj-basis-switch" role="group" aria-labelledby="subj-basis-heading">
                  {tabs.map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      aria-pressed={activeTab.key === t.key}
                      onClick={() => selectTab(t.key)}
                    >
                      <strong>{t.title}</strong>
                      {t.sub && <small>{t.sub}</small>}
                    </button>
                  ))}
                </Segmented>
              ) : (
                <div className="subj-single-basis">
                  <strong>PP {activeTab.title}</strong>
                  {activeTab.sub && <span>{activeTab.sub}</span>}
                </div>
              )}
            </div>

            <Link to="/wersje#kalkulator" className="subj-calc-hint">
              Nie wiesz, która podstawa Cię obowiązuje? Sprawdź w kalkulatorze →
            </Link>
          </section>

          {activeTab.isDraft && (
            <p className="subj-notice is-draft">
              <strong>Uwaga:</strong> PP 2027 to na razie projekt propozycji ekspertów IBE dla szkół ponadpodstawowych
              (planowany start od roku szkolnego 2027/28) – nie ma jeszcze rozporządzenia MEN.
            </p>
          )}

          <div key={`${subject.id}-${activeTab.key}`} className="subj-stages">
            {schoolGroups.map((group) => {
              const groupReadyLessons = group.items.reduce((acc, x) => acc + x.cell.lessonsWithContent, 0);
              const distinctVersionsInGroup = [...new Set(group.items.map((x) => x.versionId))];
              const showVersionPillOnCards = activeTab.key === "current" && distinctVersionsInGroup.length > 1;

              // Zakresy (dla SP zawsze [null]; dla LO tylko faktycznie występujące: podstawowy / rozszerzony)
              const levels: (Level | null)[] =
                group.school === "lo"
                  ? (["podstawowy", "rozszerzony"] as Level[]).filter((lvl) =>
                      group.items.some((x) => x.cell.levels.includes(lvl)),
                    )
                  : [null];

              // Pomocniczy link do pełnego dokumentu podstawy (dla pojedynczej wersji w grupie)
              const primaryVer = distinctVersionsInGroup[0]!;
              const sampleGrade = group.items[0]!.grade;

              return (
                <section key={group.school} className="subj-stage glass">
                  <header className="subj-stage-head">
                    <div>
                      <h2>{group.name}</h2>
                      <p className="subj-stage-meta">
                        Dostępny w {group.items.length}{" "}
                        {plural(group.items.length, "klasie", "klasach", "klasach")}
                        {groupReadyLessons > 0
                          ? ` · ${groupReadyLessons} ${plural(groupReadyLessons, "gotowa lekcja", "gotowe lekcje", "gotowych lekcji")}`
                          : " · spis tematów i wymagania z podstawy"}
                      </p>
                    </div>
                    {group.school === "sp" && distinctVersionsInGroup.length === 1 && (
                      <Link
                        to={curriculumHref(primaryVer, "sp", subject.id, sampleGrade, null)}
                        className="subj-doc-link"
                      >
                        Pełne wymagania podstawy (PP {versionYear(primaryVer)}) →
                      </Link>
                    )}
                  </header>

                  <div className="subj-level-groups">
                    {levels.map((lvl) => {
                      const itemsForLevel =
                        lvl === null ? group.items : group.items.filter((x) => x.cell.levels.includes(lvl));
                      if (itemsForLevel.length === 0) return null;
                      const levelVer = itemsForLevel[0]!.versionId;
                      return (
                        <div key={lvl ?? "sp"} className="subj-level-block">
                          {lvl !== null && (
                            <div className="subj-level-head">
                              <span className="subj-level-name">Zakres {lvl}</span>
                              {distinctVersionsInGroup.length === 1 && (
                                <Link
                                  to={curriculumHref(levelVer, "lo", subject.id, itemsForLevel[0]!.grade, lvl)}
                                  className="subj-doc-link is-quiet"
                                >
                                  Wymagania podstawy ({LEVEL_SHORT[lvl].toLowerCase()}) →
                                </Link>
                              )}
                            </div>
                          )}

                          <div className="subj-cards">
                            {itemsForLevel.map((item, idx) => {
                              const tb = item.cell.textbooks.find((t) => t.level === lvl && t.lessonsWithContent > 0);
                              const readyCount = tb?.lessonsWithContent ?? 0;
                              const sceneCount = tb?.lessonsWithScene ?? 0;
                              const isReady = readyCount > 0;
                              const gradeNum = item.school === "sp" ? toRoman(item.grade) : String(item.grade);
                              return (
                                <Link
                                  key={`${item.school}-${item.grade}-${item.versionId}-${lvl ?? "all"}`}
                                  to={bookHref(item, subject.id, lvl)}
                                  className={`subj-card${isReady ? " is-ready" : " is-plan"}`}
                                  style={{ "--i": idx } as CSSProperties}
                                >
                                  <div className="subj-card-top">
                                    <span className="subj-card-grade">
                                      <small>Klasa</small>
                                      <strong>{gradeNum}</strong>
                                    </span>
                                    {showVersionPillOnCards ? (
                                      <span className="subj-card-ver">PP {versionYear(item.versionId)}</span>
                                    ) : (
                                      <span className="subj-card-go" aria-hidden="true">
                                        →
                                      </span>
                                    )}
                                  </div>

                                  {isReady ? (
                                    <div className="subj-card-body">
                                      <strong className="subj-card-count">
                                        {readyCount} {plural(readyCount, "lekcja", "lekcje", "lekcji")}
                                      </strong>
                                      <span className="subj-card-sub">
                                        {sceneCount > 0
                                          ? `${sceneCount} ${plural(sceneCount, "scena interaktywna", "sceny interaktywne", "scen interaktywnych")}`
                                          : "Gotowy podręcznik"}
                                      </span>
                                    </div>
                                  ) : (
                                    <div className="subj-card-body">
                                      <strong className="subj-card-plan">Szkic tematów</strong>
                                      <span className="subj-card-sub">Wymagania podstawy</span>
                                    </div>
                                  )}

                                  <div className="subj-card-foot">
                                    <span>{isReady ? "Otwórz podręcznik" : "Zobacz plan tematów"}</span>
                                    {showVersionPillOnCards && <span aria-hidden="true">→</span>}
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      ) : (
        <div className="empty" style={{ marginTop: 24 }}>
          <p>Dla tego przedmiotu nie zaimportowano jeszcze wymagań w żadnej podstawie programowej.</p>
        </div>
      )}

      <footer className="subj-foot">
        <Link to="/podreczniki" className="btn btn-sm">
          ← Wszystkie podręczniki
        </Link>
        <Link to="/#tabela-przedmiotow" className="subj-foot-link">
          Wróć do tabeli przedmiotów
        </Link>
      </footer>
    </div>
  );
}
