import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link, useLocation } from "react-router";
import { gradeLabel, plural, toRoman, type ImplementationResponse, type SchoolId } from "@podrecznik/shared";
import { Collapse } from "../components/Collapse";
import { Segmented } from "../components/Segmented";
import { VersionStatusPill } from "../components/VersionStatusPill";
import { useCatalog, useImplementation } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import { currentSchoolYear, versionYear } from "../lib/labels";
import { findClass, shelfHref, shortYear, useClasses } from "../lib/library";
import "./Learn.css";
import "./Versions.css";

const VERSION_COLORS: Record<string, string> = {
  pp2024: "#8f8cb3",
  pp2025: "var(--cyan)",
  pp2026: "var(--lime)",
  pp2027: "var(--pink)",
};
const colorFor = (v?: string) => (v ? (VERSION_COLORS[v] ?? "var(--violet)") : "transparent");

const SP_GRADES = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const LO_GRADES = [1, 2, 3, 4] as const;

const parseStartYear = (sy: string) => Number(sy.slice(0, 4)) || 2026;
const formatSchoolYear = (start: number) => `${start}/${start + 1}`;
const shortGrade = (school: SchoolId, grade: number) => (school === "sp" ? `SP kl. ${toRoman(grade)}` : `LO kl. ${grade}`);
const versionCode = (v: string) => `PP ${versionYear(v)}`;

/**
 * Zwraca versionId podstawy dla (rok, szkoła, klasa): najpierw z oficjalnej macierzy,
 * a dla lat po 2030/2031 (gdy wdrożenie osiąga stan docelowy) ekstrapoluje pp2026 (SP) i pp2027 (LO).
 */
function lookupVersion(impl: ImplementationResponse | undefined, startYear: number, school: SchoolId, grade: number): { versionId: string; extrapolated: boolean } | null {
  const sy = formatSchoolYear(startYear);
  const exact = impl?.matrix?.[sy]?.[school]?.[String(grade)];
  if (exact) return { versionId: exact, extrapolated: false };
  if (startYear > 2030) {
    return { versionId: school === "sp" ? "pp2026" : "pp2027", extrapolated: true };
  }
  return null;
}

interface JourneyStep {
  schoolYear: string;
  startYear: number;
  school: SchoolId;
  grade: number;
  versionId: string;
  extrapolated: boolean;
  isAnchor: boolean;
  isSwitch: boolean;
  stageTransition: boolean;
  exam?: { kind: "e8" | "matura"; year: number; isNew: boolean };
}

interface CohortSummary {
  spSteps: JourneyStep[];
  loSteps: JourneyStep[];
  headline: string;
  verdict: string;
  facts: { label: string; value: string; tone?: "accent" | "warn" | "muted" }[];
  e8?: { year: number; isNew: boolean };
  matura?: { year: number; isNew: boolean };
  switchInSp?: JourneyStep;
}

function buildCohort(
  impl: ImplementationResponse | undefined,
  anchorYearStr: string,
  school: SchoolId,
  grade: number,
): CohortSummary | null {
  const anchorStart = parseStartYear(anchorYearStr);
  const firstLookup = lookupVersion(impl, anchorStart, school, grade);
  if (!firstLookup) return null;

  const spSteps: JourneyStep[] = [];
  const loSteps: JourneyStep[] = [];

  if (school === "sp") {
    for (let g = grade; g <= 8; g++) {
      const y = anchorStart + (g - grade);
      const hit = lookupVersion(impl, y, "sp", g);
      if (!hit) continue;
      const prev = spSteps[spSteps.length - 1];
      spSteps.push({
        schoolYear: formatSchoolYear(y),
        startYear: y,
        school: "sp",
        grade: g,
        versionId: hit.versionId,
        extrapolated: hit.extrapolated,
        isAnchor: g === grade,
        isSwitch: Boolean(prev && prev.versionId !== hit.versionId),
        stageTransition: false,
        exam: g === 8 ? { kind: "e8", year: y + 1, isNew: hit.versionId === "pp2026" } : undefined,
      });
    }
    const loStart = anchorStart + (9 - grade);
    const lastSp = spSteps[spSteps.length - 1];
    for (let g = 1; g <= 4; g++) {
      const y = loStart + (g - 1);
      const hit = lookupVersion(impl, y, "lo", g);
      if (!hit) continue;
      const prev = g === 1 ? lastSp : loSteps[loSteps.length - 1];
      loSteps.push({
        schoolYear: formatSchoolYear(y),
        startYear: y,
        school: "lo",
        grade: g,
        versionId: hit.versionId,
        extrapolated: hit.extrapolated,
        isAnchor: false,
        isSwitch: Boolean(prev && prev.versionId !== hit.versionId),
        stageTransition: g === 1,
        exam: g === 4 ? { kind: "matura", year: y + 1, isNew: hit.versionId === "pp2027" } : undefined,
      });
    }
  } else {
    for (let g = grade; g <= 4; g++) {
      const y = anchorStart + (g - grade);
      const hit = lookupVersion(impl, y, "lo", g);
      if (!hit) continue;
      const prev = loSteps[loSteps.length - 1];
      loSteps.push({
        schoolYear: formatSchoolYear(y),
        startYear: y,
        school: "lo",
        grade: g,
        versionId: hit.versionId,
        extrapolated: hit.extrapolated,
        isAnchor: g === grade,
        isSwitch: Boolean(prev && prev.versionId !== hit.versionId),
        stageTransition: false,
        exam: g === 4 ? { kind: "matura", year: y + 1, isNew: hit.versionId === "pp2027" } : undefined,
      });
    }
  }

  const e8 = spSteps.find((s) => s.exam)?.exam;
  const matura = loSteps.find((s) => s.exam)?.exam;
  const switchInSp = spSteps.find((s) => s.isSwitch);
  const loEntry = loSteps[0];
  const v = firstLookup.versionId;

  let headline = "";
  let verdict = "";
  const facts: CohortSummary["facts"] = [];

  if (school === "sp") {
    if (v === "pp2026") {
      headline = "Reforma26 „Kompas Jutra”";
      verdict =
        grade === 4 && anchorYearStr === "2026/2027"
          ? "To pierwszy rocznik starszych klas objęty Reformą26. Od klasy IV aż do końca podstawówki uczysz się już według nowej podstawy programowej."
          : grade <= 3
            ? "Zaczynasz podstawówkę już w nowej podstawie (Reforma26) i przechodzisz nią spójnie przez wszystkie osiem klas."
            : "Całą resztę szkoły podstawowej przechodzisz według nowej podstawy programowej (Reforma26).";
      facts.push({
        label: "Egzamin ósmoklasisty",
        value: e8 ? `Nowa formuła w ${e8.year} r.` : "Nowa formuła",
        tone: "accent",
      });
      facts.push({
        label: "Układ przedmiotów",
        value: grade <= 6 ? "Przyroda w kl. IV–VI; biologia, geografia, chemia i fizyka od kl. VII" : "Nowa podstawa z wymaganiami do wyboru i tygodniem projektowym",
      });
      facts.push({
        label: "Dalsza nauka w liceum",
        value: loEntry ? `Od ${shortYear(loEntry.schoolYear)}: ${versionCode(loEntry.versionId)} (projekt)` : "Planowana PP 2027",
        tone: "muted",
      });
    } else if (switchInSp) {
      // SP kl. II lub III w 2026/27 (albo kl. III w 2027/28): kończą I–III w pp2025, ale od kl. IV przechodzą na pp2026!
      headline = "Dotychczasowa podstawa – zmiana od klasy IV";
      verdict = `W klasach I–III uczysz się według dotychczasowej podstawy (PP 2025), a po wejściu do klasy IV w roku ${shortYear(switchInSp.schoolYear)} przechodzisz już na nową podstawę (Reforma26).`;
      facts.push({
        label: "Moment zmiany",
        value: `Klasa IV (${shortYear(switchInSp.schoolYear)}) → Reforma26 (PP 2026)`,
        tone: "accent",
      });
      facts.push({
        label: "Egzamin ósmoklasisty",
        value: e8 ? `Nowa formuła w ${e8.year} r.` : "Nowa formuła",
        tone: "accent",
      });
      facts.push({
        label: "Od klasy IV",
        value: "Przyroda w kl. IV–VI zamiast osobnej biologii i geografii",
      });
    } else {
      // SP kl. V–VIII na pp2025 – omija ich reforma w SP, ale w LO łapie ich pp2027
      headline = "Dotychczasowa podstawa (uszczuplona)";
      verdict = `Reforma szkoły podstawowej omija ten rocznik – do końca VIII klasy uczysz się według dotychczasowej podstawy.${
        loEntry?.versionId === "pp2027"
          ? ` Zmiana spotka Cię dopiero przy wejściu do liceum w roku ${shortYear(loEntry.schoolYear)} (planowana PP 2027).`
          : ""
      }`;
      facts.push({
        label: "Egzamin ósmoklasisty",
        value: e8 ? `Znana formuła w ${e8.year} r.` : "Znana formuła",
      });
      facts.push({
        label: "W szkole podstawowej",
        value: "Bez zmian układu przedmiotów (jedynie nowa edukacja zdrowotna i kształcenie obronne)",
      });
      facts.push({
        label: "Po ósmej klasie (LO)",
        value: loEntry?.versionId === "pp2027" ? `Od ${shortYear(loEntry.schoolYear)}: projekt PP 2027` : `Od ${loEntry ? shortYear(loEntry.schoolYear) : ""}: obecna PP 2026`,
        tone: loEntry?.versionId === "pp2027" ? "warn" : "muted",
      });
    }
  } else {
    // Liceum
    if (v === "pp2027") {
      headline = "Projekt nowej podstawy liceum (Reforma26)";
      verdict =
        "Według propozycji ekspertów IBE ten rocznik otwiera nową podstawę w szkołach ponadpodstawowych. Uwaga: na razie to projekt – nie ma jeszcze rozporządzenia MEN ani ostatecznych planów godzin.";
      facts.push({
        label: "Status prawny",
        value: "Projekt IBE – czeka na konsultacje i rozporządzenie MEN",
        tone: "warn",
      });
      facts.push({
        label: "Matura",
        value: matura ? `Planowana nowa matura w ${matura.year} r.` : "Planowana nowa matura",
        tone: "warn",
      });
      facts.push({
        label: "Kluczowa propozycja",
        value: "Wspólny „rok bazowy” w kl. 1, a rozszerzenia dopiero od kl. 2",
      });
    } else {
      headline = "Obecna podstawa liceum (uszczuplona + zmiany 2025/26)";
      verdict =
        grade === 1 && anchorYearStr === "2026/2027"
          ? "To ostatni rocznik liceum przed planowaną reformą (PP 2027). Przez wszystkie cztery klasy uczysz się według obecnej, uszczuplonej podstawy."
          : "Do końca liceum uczysz się według obecnej, uszczuplonej podstawy programowej – planowana reforma LO nie obejmuje już Twojego rocznika.";
      facts.push({
        label: "Matura",
        value: matura ? `Formuła 2023 w ${matura.year} r.` : "Formuła 2023",
        tone: "accent",
      });
      facts.push({
        label: "Zakres egzaminacyjny",
        value: "Uszczuplona podstawa (ok. 20% mniej wymagań względem 2018 r.)",
      });
      facts.push({
        label: "Nowe przedmioty",
        value: "Edukacja zdrowotna (obowiązkowa) oraz edukacja obywatelska",
      });
    }
  }

  return { spSteps, loSteps, headline, verdict, facts, e8, matura, switchInSp };
}

/** Wyznacza przekątną macierzy wdrażania (lata minione, bieżące i przyszłe) dla wybranego rocznika. */
function buildMatrixCohortMap(
  schoolYears: string[],
  anchorYearStr: string,
  anchorSchool: SchoolId,
  anchorGrade: number,
): Map<string, "past" | "now" | "future"> {
  const map = new Map<string, "past" | "now" | "future">();
  const anchorStart = parseStartYear(anchorYearStr);
  const anchorIdx = anchorSchool === "sp" ? anchorGrade : 8 + anchorGrade;

  for (const sy of schoolYears) {
    const diff = parseStartYear(sy) - anchorStart;
    const idx = anchorIdx + diff;
    const rel = diff < 0 ? "past" : diff === 0 ? "now" : "future";
    if (idx >= 1 && idx <= 8) {
      map.set(`${sy}|sp|${idx}`, rel);
    } else if (idx >= 9 && idx <= 12) {
      map.set(`${sy}|lo|${idx - 8}`, rel);
    }
  }
  return map;
}

export function VersionsPage() {
  useDocumentTitle("Jaka podstawa mnie obowiązuje? – podstawy programowe");
  const location = useLocation();
  const { data: catalog } = useCatalog();
  const { data: impl } = useImplementation();
  const { schools } = useClasses();

  const thisYear = currentSchoolYear();
  const nextYear = formatSchoolYear(parseStartYear(thisYear) + 1);
  const years = impl?.schoolYears ?? [];

  const [calcYear, setCalcYear] = useState(thisYear);
  const [calcSchool, setCalcSchool] = useState<SchoolId>("sp");
  const [calcGrade, setCalcGrade] = useState(4);
  const [loOverride, setLoOverride] = useState<boolean | null>(null);
  const [highlightCohort, setHighlightCohort] = useState(true);

  // przewinięcie do kotwicy po wejściu z linku w menu bocznym
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const frame = requestAnimationFrame(() => {
      if (id === "kalkulator") {
        window.scrollTo({ top: 0, behavior: "instant" });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [location.hash]);

  const selectClass = (school: SchoolId, grade: number) => {
    setCalcSchool(school);
    setCalcGrade(grade);
    setLoOverride(null);
  };

  const calcHit = lookupVersion(impl, parseStartYear(calcYear), calcSchool, calcGrade);
  const calcVersion = calcHit?.versionId;
  const calcInfo = catalog?.versions.find((v) => v.versionId === calcVersion);

  const cohort = useMemo(
    () => buildCohort(impl, calcYear, calcSchool, calcGrade),
    [impl, calcYear, calcSchool, calcGrade],
  );

  const cohortCells = useMemo(
    () => buildMatrixCohortMap(years, calcYear, calcSchool, calcGrade),
    [years, calcYear, calcSchool, calcGrade],
  );

  // Dla klas SP V–VIII od razu pokazujemy też przejście do liceum (bo tam właśnie łapie je PP 2027);
  // dla SP I–IV domyślnie skupiamy się na szkole podstawowej z przyciskiem rozwinięcia liceum.
  const showLoPath = calcSchool === "lo" ? true : loOverride !== null ? loOverride : calcGrade >= 5;

  // Sprawdza, czy dla (szkoła, klasa, wersja) są już gotowe podręczniki w katalogu Podręcznika XXI
  const textbookLinkFor = (school: SchoolId, grade: number, versionId: string | undefined) => {
    if (!versionId) return null;
    const cls = findClass(schools, { school, grade });
    const hasBooks = Boolean(cls?.versions.some((v) => v.versionId === versionId));
    if (!hasBooks) return null;
    const ver = cls!.versions.find((v) => v.versionId === versionId)!;
    return {
      href: shelfHref(schools, { school, grade }, versionId),
      subjects: ver.subjects,
      lessons: ver.lessons,
    };
  };

  const primaryBooks = textbookLinkFor(calcSchool, calcGrade, calcVersion);
  const selectedClassName = gradeLabel(calcSchool, calcGrade);
  const isNowYear = calcYear === thisYear;

  const subTagForVerdict = !calcVersion
    ? ""
    : calcInfo?.status === "projekt"
      ? "(projekt)"
      : isNowYear
        ? "(obecna)"
        : "(od " + shortYear(calcYear) + ")";

  const renderStepNode = (step: JourneyStep, idx: number) => {
    const books = textbookLinkFor(step.school, step.grade, step.versionId);
    const verColor = colorFor(step.versionId);
    const content = (
      <>
        <div className="jn-top">
          <span className="jn-year">{shortYear(step.schoolYear)}</span>
          {step.isAnchor && <span className="jn-badge is-anchor">{isNowYear ? "teraz" : "start"}</span>}
          {!step.isAnchor && step.isSwitch && <span className="jn-badge is-switch">zmiana</span>}
        </div>
        <strong className="jn-grade">{shortGrade(step.school, step.grade)}</strong>
        <span className="jn-ver">
          <i aria-hidden="true" />
          {versionCode(step.versionId)}
          {step.versionId === "pp2027" && <small>projekt</small>}
        </span>
        {step.exam && (
          <span className={`jn-exam${step.exam.isNew ? " is-new" : ""}`}>
            {step.exam.kind === "e8"
              ? step.exam.isNew
                ? `Nowy E8 · ${step.exam.year}`
                : `E8 · ${step.exam.year}`
              : step.exam.isNew
                ? `Nowa matura · ${step.exam.year}`
                : `Matura · ${step.exam.year}`}
          </span>
        )}
      </>
    );

    const style = { "--v": verColor, "--i": idx } as CSSProperties;
    const cls = `journey-node${step.isAnchor ? " is-anchor" : ""}${step.isSwitch ? " is-switch" : ""}${books ? " is-link" : ""}`;

    return books ? (
      <Link
        key={`${step.schoolYear}-${step.school}-${step.grade}`}
        to={books.href}
        className={cls}
        style={style}
        title={`Otwórz podręczniki: ${gradeLabel(step.school, step.grade)} (${versionCode(step.versionId)})`}
      >
        {content}
      </Link>
    ) : (
      <div key={`${step.schoolYear}-${step.school}-${step.grade}`} className={cls} style={style}>
        {content}
      </div>
    );
  };

  return (
    <div id="kalkulator" className="page versions-page">
      <header className="learn-hero versions-hero">
        <span className="eyebrow">podstawy programowe</span>
        <h1>
          Jaka podstawa <span className="gradient-text">Cię obowiązuje?</span>
        </h1>
        <p className="muted" style={{ maxWidth: 660 }}>
          Reformy wchodzą rocznikami, więc w tym samym roku szkolnym sąsiednie klasy uczą się według różnych podstaw.
          Wskaż klasę poniżej – od razu zobaczysz swoją podstawę, egzaminy i całą drogę przez kolejne lata.
        </p>
      </header>

      <section className="cohort-calc glass" aria-labelledby="calc-heading">
        <div className="calc-head">
          <div>
            <span className="eyebrow">kalkulator rocznika</span>
            <h2 id="calc-heading">W której klasie się uczysz?</h2>
          </div>
          <div className="calc-year-box">
            <span className="calc-year-label">Rok odniesienia</span>
            <Segmented role="group" aria-label="Rok szkolny odniesienia">
              <button type="button" aria-pressed={calcYear === thisYear} onClick={() => setCalcYear(thisYear)}>
                Ten rok ({shortYear(thisYear)})
              </button>
              <button type="button" aria-pressed={calcYear === nextYear} onClick={() => setCalcYear(nextYear)}>
                Przyszły ({shortYear(nextYear)})
              </button>
            </Segmented>
          </div>
        </div>

        <div className="calc-picker" role="group" aria-label="Wybierz szkołę i klasę">
          <div className="picker-group">
            <span className="picker-label">Szkoła podstawowa</span>
            <div className="picker-chips is-sp">
              {SP_GRADES.map((g) => {
                const v = lookupVersion(impl, parseStartYear(calcYear), "sp", g)?.versionId;
                const active = calcSchool === "sp" && calcGrade === g;
                return (
                  <button
                    key={`sp-${g}`}
                    type="button"
                    className="picker-chip"
                    aria-pressed={active}
                    style={{ "--v": colorFor(v) } as CSSProperties}
                    onClick={() => selectClass("sp", g)}
                  >
                    <span className="picker-num">{toRoman(g)}</span>
                    <i className="picker-dot" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="picker-group">
            <span className="picker-label">Liceum ogólnokształcące</span>
            <div className="picker-chips is-lo">
              {LO_GRADES.map((g) => {
                const v = lookupVersion(impl, parseStartYear(calcYear), "lo", g)?.versionId;
                const active = calcSchool === "lo" && calcGrade === g;
                return (
                  <button
                    key={`lo-${g}`}
                    type="button"
                    className="picker-chip"
                    aria-pressed={active}
                    style={{ "--v": colorFor(v) } as CSSProperties}
                    onClick={() => selectClass("lo", g)}
                  >
                    <span className="picker-num">{g}</span>
                    <i className="picker-dot" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="picker-micro-legend" aria-hidden="true">
          <span>Kolor kropki pod klasą pokazuje obowiązującą podstawę w roku {shortYear(calcYear)}:</span>
          <span className="pml-item"><i style={{ background: colorFor("pp2025") }} /> PP 2025</span>
          <span className="pml-item"><i style={{ background: colorFor("pp2026") }} /> PP 2026 (Reforma26)</span>
          <span className="pml-item"><i style={{ background: colorFor("pp2027") }} /> PP 2027 (projekt LO)</span>
        </div>

        {calcVersion && cohort ? (
          <div
            key={`${calcYear}-${calcSchool}-${calcGrade}`}
            className="calc-verdict"
            style={{ "--v": colorFor(calcVersion) } as CSSProperties}
          >
            <div className="verdict-main">
              <div className="verdict-year-box">
                <span className="calc-big">{versionYear(calcVersion)}</span>
                <span className="verdict-year-sub">{subTagForVerdict}</span>
              </div>

              <div className="verdict-copy">
                <div className="verdict-top-row">
                  <span className="verdict-context">
                    {selectedClassName} ({calcSchool === "sp" ? "szkoła podstawowa" : "liceum"}) · rok {shortYear(calcYear)}
                  </span>
                  {calcInfo && <VersionStatusPill status={calcInfo.status} />}
                </div>
                <h3>{cohort.headline}</h3>
                <p className="verdict-text">{cohort.verdict}</p>
              </div>

              <div className="verdict-actions">
                {primaryBooks ? (
                  <>
                    <Link to={primaryBooks.href} className="btn btn-primary verdict-cta">
                      Otwórz podręczniki: {selectedClassName} <span className="arrow">→</span>
                    </Link>
                    <span className="verdict-cta-note">
                      Dostępne: {primaryBooks.subjects}{" "}
                      {plural(primaryBooks.subjects, "podręcznik", "podręczniki", "podręczników")},{" "}
                      {primaryBooks.lessons} {plural(primaryBooks.lessons, "lekcja", "lekcje", "lekcji")}
                    </span>
                  </>
                ) : calcSchool === "sp" && calcGrade < 4 ? (
                  <>
                    <Link to="/podreczniki/sp/4" className="btn btn-primary verdict-cta">
                      Podręczniki zaczynają się od kl. IV <span className="arrow">→</span>
                    </Link>
                    <Link to={`/nauka?v=${calcVersion}&s=sp&g=${calcGrade}`} className="verdict-sub-link">
                      Zobacz wymagania podstawy dla kl. {toRoman(calcGrade)} →
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to={`/nauka?v=${calcVersion}&s=${calcSchool}&g=${calcGrade}`} className="btn btn-primary verdict-cta">
                      Przeglądaj wymagania tej podstawy <span className="arrow">→</span>
                    </Link>
                    <Link to="/podreczniki" className="verdict-sub-link">
                      Przejdź do katalogu podręczników →
                    </Link>
                  </>
                )}
              </div>
            </div>

            <div className="verdict-facts">
              {cohort.facts.map((f) => (
                <div key={f.label} className={`verdict-fact${f.tone ? ` is-${f.tone}` : ""}`}>
                  <span className="vf-label">{f.label}</span>
                  <span className="vf-value">{f.value}</span>
                </div>
              ))}
            </div>

            <div className="cohort-journey">
              <div className="journey-head">
                <div>
                  <span className="eyebrow">wizualizacja ścieżki</span>
                  <h4>Twoja droga szkolna rok po roku</h4>
                </div>
                {calcSchool === "sp" && (
                  <button
                    type="button"
                    className={`journey-toggle${showLoPath ? " is-on" : ""}`}
                    aria-pressed={showLoPath}
                    onClick={() => setLoOverride(!showLoPath)}
                  >
                    {showLoPath ? "Ukryj dalszą drogę w liceum" : "+ Pokaż też dalszą drogę w liceum"}
                  </button>
                )}
              </div>

              <div className="journey-stages">
                {cohort.spSteps.length > 0 && (
                  <div className="journey-stage">
                    <span className="journey-stage-label">Szkoła podstawowa</span>
                    <div className="journey-track">
                      {cohort.spSteps.map((step, i) => renderStepNode(step, i))}
                    </div>
                  </div>
                )}

                {calcSchool === "sp" ? (
                  <Collapse open={showLoPath}>
                    <div className="journey-stage is-continuation">
                      <span className="journey-stage-label">
                        <span className="journey-arrow" aria-hidden="true">↳</span> Dalej w 4-letnim liceum
                      </span>
                      <div className="journey-track">
                        {cohort.loSteps.map((step, i) => renderStepNode(step, i + cohort.spSteps.length))}
                      </div>
                      <p className="journey-footnote">
                        Dalszą ścieżkę pokazujemy na przykładzie 4-letniego liceum – w 5-letnim technikum matura wypada rok później.
                        Kliknięcie klasy z gotowymi lekcjami otwiera od razu jej podręczniki.
                      </p>
                    </div>
                  </Collapse>
                ) : (
                  <div className="journey-stage">
                    <span className="journey-stage-label">Liceum ogólnokształcące</span>
                    <div className="journey-track">
                      {cohort.loSteps.map((step, i) => renderStepNode(step, i))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="calc-empty">
            <span className="muted">Harmonogram wdrażania jest ładowany…</span>
          </div>
        )}
      </section>

      {years.length > 0 && (
        <section className="section" style={{ paddingTop: 56 }}>
          <div className="section-head">
            <div>
              <span className="eyebrow">fala reformy w czasie</span>
              <h2 className="section-title" style={{ fontSize: "clamp(26px,3.4vw,40px)", marginTop: 6 }}>
                Macierz wdrażania
              </h2>
            </div>
            <div className="matrix-controls">
              <button
                type="button"
                className={`cohort-filter-btn${highlightCohort ? " is-active" : ""}`}
                aria-pressed={highlightCohort}
                onClick={() => setHighlightCohort((v) => !v)}
              >
                <i aria-hidden="true" />
                Podświetl mój rocznik ({shortGrade(calcSchool, calcGrade)})
              </button>
              <div className="legend">
                {(catalog?.versions ?? []).map((v) => (
                  <span key={v.versionId} className="legend-item">
                    <i style={{ background: colorFor(v.versionId) }} /> {v.shortName}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="matrix-wrap">
            <table className={`matrix${highlightCohort ? " has-cohort" : ""}`}>
              <thead>
                <tr>
                  <th>rok szkolny</th>
                  {SP_GRADES.map((g) => (
                    <th key={`sp${g}`}>SP {toRoman(g)}</th>
                  ))}
                  {LO_GRADES.map((g) => (
                    <th key={`lo${g}`}>LO {g}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {years.map((y) => (
                  <tr key={y} className={y === thisYear ? "is-now" : ""}>
                    <th>
                      {y}
                      {y === thisYear && <span className="now-tag">teraz</span>}
                    </th>
                    {(["sp", "lo"] as const).flatMap((s) =>
                      (s === "sp" ? SP_GRADES : LO_GRADES).map((g) => {
                        const v = impl?.matrix?.[y]?.[s]?.[String(g)];
                        const label = v ? v.replace("pp", "’").replace("’20", "’") : "–";
                        const gradeText = shortGrade(s, g);
                        const rel = cohortCells.get(`${y}|${s}|${g}`);
                        const books = textbookLinkFor(s, g, v);
                        const href = books ? books.href : `/nauka?v=${v}&s=${s}&g=${g}`;
                        const cellCls = [
                          "cell",
                          "cell-link",
                          rel ? `is-cohort is-cohort-${rel}` : "",
                        ]
                          .filter(Boolean)
                          .join(" ");
                        return (
                          <td key={`${s}${g}`}>
                            {v ? (
                              <Link
                                to={href}
                                className={cellCls}
                                style={{ "--v": colorFor(v) } as CSSProperties}
                                title={`${y}, ${gradeText}: ${versionCode(v)} – ${
                                  books ? "kliknij, aby otworzyć podręczniki" : "kliknij, aby zobaczyć wymagania podstawy"
                                }`}
                                aria-label={`${y}, ${gradeText}, ${versionCode(v)}${rel === "now" ? " (wybrany rocznik)" : ""}`}
                              >
                                {label}
                              </Link>
                            ) : (
                              <span className="cell" style={{ "--v": "transparent" } as CSSProperties}>
                                –
                              </span>
                            )}
                          </td>
                        );
                      }),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="dim" style={{ marginTop: 14, fontSize: 13.5 }}>
            {highlightCohort
              ? `Podświetlona przekątna pokazuje drogę wybranego rocznika (${shortGrade(calcSchool, calcGrade)} w roku ${shortYear(calcYear)}) przez falę zmian. `
              : ""}
            Kliknij wybraną komórkę tabeli, aby od razu otworzyć podręczniki lub wymagania tej klasy. Nowa podstawa szkoły
            podstawowej (PP 2026) wchodzi stopniowo od klas I i IV, a podstawa liceum (PP 2027) ma na razie status projektu.
          </p>
        </section>
      )}

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="section-head" style={{ marginBottom: 24 }}>
          <div>
            <span className="eyebrow">szczegóły i akty prawne</span>
            <h2 className="section-title" style={{ fontSize: "clamp(24px,3vw,36px)", marginTop: 6 }}>
              Czym różnią się poszczególne podstawy?
            </h2>
          </div>
        </div>
        <div className="vcards">
          {(catalog?.versions ?? []).map((v) => {
            const isSelected = v.versionId === calcVersion;
            const booksHref = v.versionId === "pp2027" ? "/podreczniki?podstawa=nowa" : v.versionId === "pp2024" ? null : "/podreczniki";
            return (
              <article
                key={v.versionId}
                className={`vcard glass${isSelected ? " is-selected" : ""}`}
                style={{ "--v": colorFor(v.versionId) } as CSSProperties}
              >
                <div className="row wrap" style={{ justifyContent: "space-between", alignItems: "center" }}>
                  <span className="vcard-year">{versionYear(v.versionId)}</span>
                  <div className="row wrap" style={{ gap: 8 }}>
                    {isSelected && <span className="vcard-mine">Wybrana klasa</span>}
                    <VersionStatusPill status={v.status} />
                  </div>
                </div>
                <h3>{v.name}</h3>
                <p className="dim mono" style={{ fontSize: 12 }}>
                  od {new Date(v.effectiveFrom).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" })}
                  {!v.verified && " · dane robocze"}
                </p>
                <p className="muted">{v.summary}</p>
                {v.highlights.length > 0 && (
                  <ul className="vcard-list">
                    {v.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {v.legalActs.length > 0 && (
                  <div className="vcard-acts">
                    <p className="eyebrow">podstawa prawna</p>
                    {v.legalActs.map((a) => (
                      <p key={a.title} className="vcard-act">
                        {a.url ? (
                          <a href={a.url} target="_blank" rel="noreferrer">
                            {a.title}
                          </a>
                        ) : (
                          a.title
                        )}
                        {a.dzU && <span className="mono dim"> · {a.dzU}</span>}
                      </p>
                    ))}
                  </div>
                )}
                <div className="vcard-foot">
                  {booksHref && (
                    <Link to={booksHref} className="btn btn-sm">
                      {v.versionId === "pp2027" ? "Podgląd podręczników (projekt)" : "Otwórz podręczniki"} <span className="arrow">→</span>
                    </Link>
                  )}
                  <Link to={`/nauka?v=${v.versionId}`} className={booksHref ? "vcard-req-link" : "btn btn-sm"}>
                    Wymagania podstawy <span className="arrow">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
