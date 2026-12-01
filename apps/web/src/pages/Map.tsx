import { Segmented } from "../components/Segmented";
import { useMemo, type CSSProperties } from "react";
import { Link, useSearchParams } from "react-router";
import { gradeLabel, plural, toRoman, type MapCell, type MapRow, type MapSchool, type MapVersion, type SchoolId, type Subject } from "@podrecznik/shared";
import { VersionStatusPill } from "../components/VersionStatusPill";
import { useCatalog, useProjectMap } from "../lib/api";
import { subjectTint } from "../lib/color";
import { useDocumentTitle } from "../lib/hooks";
import { versionYear } from "../lib/labels";
import "./Map.css";

const STATUS_TEXT: Record<MapCell["status"], string> = {
  lekcje: "ma lekcje",
  rozklad: "rozkład materiału gotowy, lekcje w przygotowaniu",
  szkic: "spis tematów wygenerowany z podstawy – lekcji jeszcze nie ma",
  "brak-danych": "wymagania podstawy w przygotowaniu",
};

function gradeName(school: SchoolId, grade: number) {
  return school === "sp" ? toRoman(grade) : String(grade);
}

function cellLabel(subject: string, school: SchoolId, c: MapCell) {
  const base = `${subject}, ${gradeLabel(school, c.grade)}`;
  const suffix = c.outOfScope ? " (poza planem projektu)" : "";
  if (c.status === "lekcje") {
    const scenes = c.lessonsWithScene > 0 ? `, ${c.lessonsWithScene} ze sceną interaktywną` : "";
    return `${base}: ${c.lessonsWithContent} z ${c.totalLessons} tematów ma lekcje${scenes}${suffix}`;
  }
  return `${base}: ${STATUS_TEXT[c.status]}${suffix}`;
}

/** Jedna komórka mapy: przedmiot × klasa. */
function Cell({ cell, subject, school }: { cell: MapCell; subject: string; school: SchoolId }) {
  const ratio = cell.totalLessons > 0 ? cell.lessonsWithContent / cell.totalLessons : 0;
  const label = cellLabel(subject, school, cell);
  const inner = (
    <>
      {cell.status === "lekcje" && (
        <>
          <span className="pm-count">
            {cell.lessonsWithContent}
            <span className="pm-of">/{cell.totalLessons}</span>
          </span>
          <span className="pm-bar" aria-hidden="true">
            <span style={{ width: `${Math.max(6, ratio * 100)}%` }} />
          </span>
        </>
      )}
    </>
  );
  const cls = `pm-cell is-${cell.status}${cell.outOfScope ? " is-out" : ""}`;
  if (!cell.href)
    return (
      <span className={cls} title={label} aria-label={label} role="img">
        {inner}
      </span>
    );
  return (
    <Link className={cls} to={cell.href} title={label} aria-label={label}>
      {inner}
    </Link>
  );
}

/** Legenda pokazuje tylko te stany, które naprawdę występują na widocznej siatce. */
function Legend({ present }: { present: Set<MapCell["status"]> }) {
  return (
    <ul className="pm-legend" aria-label="Legenda mapy">
      <li>
        <span className="pm-cell is-lekcje pm-sample" aria-hidden="true">
          <span className="pm-bar">
            <span style={{ width: "40%" }} />
          </span>
        </span>
        ma lekcje (pasek: ile tematów jest gotowych)
      </li>
      {present.has("rozklad") && (
        <li>
          <span className="pm-cell is-rozklad pm-sample" aria-hidden="true" />
          rozkład materiału gotowy, lekcje w przygotowaniu
        </li>
      )}
      {present.has("szkic") && (
        <li>
          <span className="pm-cell is-szkic pm-sample" aria-hidden="true" />
          w przygotowaniu – na razie szkic spisu tematów z podstawy
        </li>
      )}
      {present.has("brak-danych") && (
        <li>
          <span className="pm-cell is-brak-danych pm-sample" aria-hidden="true" />
          wymagania podstawy w przygotowaniu
        </li>
      )}
    </ul>
  );
}

function Grid({ school, rows, subjects, label, out = false }: { school: MapSchool; rows: MapRow[]; subjects: Map<string, Subject>; label: string; out?: boolean }) {
  return (
    <div className={`pm-scroll${out ? " is-out" : ""}`}>
      <div className="pm-grid" style={{ "--cols": school.grades.length } as CSSProperties} role="table" aria-label={label}>
        <div className="pm-row pm-head" role="row">
          <span className="pm-name" role="columnheader">
            przedmiot
          </span>
          {school.grades.map((g) => {
            const gradeOut = school.school === "sp" && g <= 3;
            return (
              <span
                key={g}
                className={`pm-grade${gradeOut ? " is-out" : ""}`}
                role="columnheader"
                aria-label={`${gradeLabel(school.school, g)}${gradeOut ? " (poza planem projektu)" : ""}`}
                title={gradeOut ? "Klasy I–III – poza planem projektu" : undefined}
              >
                {gradeName(school.school, g)}
              </span>
            );
          })}
        </div>
        {rows.map((r) => {
          const subj = subjects.get(r.subjectId);
          const has = r.cells.some((c) => c.status === "lekcje" || c.status === "rozklad");
          return (
            <div key={r.subjectId} className={`pm-row${has ? " has-content" : ""}`} role="row">
              <span className="pm-name" role="rowheader" title={r.name}>
                {subj && (
                  <span className="pm-symbol" style={{ "--el": subjectTint(subj.color) } as CSSProperties} aria-hidden="true">
                    {subj.symbol}
                  </span>
                )}
                <span className="pm-name-text">{r.name}</span>
              </span>
              {school.grades.map((g) => {
                const c = r.cells.find((x) => x.grade === g);
                return (
                  <span key={g} className="pm-slot" role="cell">
                    {c ? <Cell cell={c} subject={r.name} school={school.school} /> : <span className="pm-none" aria-label="przedmiotu nie ma w tej klasie" />}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const hasLessons = (r: MapRow) => r.cells.some((c) => c.status === "lekcje" || c.status === "rozklad");

/**
 * Siatka wybranej podstawy i szkoły: na górze przedmioty z planu projektu, na samym dole – w zwiniętej, wyszarzonej
 * tabeli – przedmioty poza projektem (ich podstawę i szkic spisu tematów nadal da się otworzyć).
 */
function SchoolMap({
  school,
  onlyContent,
  subjects,
  showOut,
  onToggleOut,
}: {
  school: MapSchool;
  onlyContent: boolean;
  subjects: Map<string, Subject>;
  showOut: boolean;
  onToggleOut: (open: boolean) => void;
}) {
  if (!school.hasData) return <p className="empty">Dla tej podstawy i tego typu szkoły nie mamy jeszcze danych.</p>;
  const inScope = school.rows.filter((r) => !r.outOfScope);
  const outOfScope = school.rows.filter((r) => r.outOfScope);
  const rows = onlyContent ? inScope.filter(hasLessons) : inScope;
  return (
    <>
      {rows.length === 0 ? (
        <p className="empty">
          W tej podstawie i tej szkole nie ma jeszcze żadnych lekcji. Wszystkie przedmioty mają na razie tylko szkic spisu
          tematów wygenerowany z podstawy – wyłącz filtr, żeby je zobaczyć.
        </p>
      ) : (
        <Grid school={school} rows={rows} subjects={subjects} label={`Przedmioty i klasy – ${school.name}`} />
      )}
      <Legend present={new Set(school.rows.flatMap((r) => r.cells.map((c) => c.status)))} />
      {!onlyContent && outOfScope.length > 0 && (
        <details className="pm-out" open={showOut} onToggle={(e) => onToggleOut(e.currentTarget.open)}>
          <summary>
            Poza planem projektu
            <span className="pm-out-count">
              {outOfScope.length} {plural(outOfScope.length, "przedmiot", "przedmioty", "przedmiotów")}
            </span>
          </summary>
          <p className="muted pm-out-lead">
            Do tych przedmiotów nie przygotowujemy podręczników. Kliknij pole, żeby obejrzeć podstawę programową i szkic
            spisu tematów.
          </p>
          <Grid school={school} rows={outOfScope} subjects={subjects} label={`Przedmioty poza planem projektu – ${school.name}`} out />
        </details>
      )}
    </>
  );
}

/** Podręczniki, które mają już lekcje – najkrótsza droga do tego, co w projekcie naprawdę jest. */
function Ready({ versions, subjects, subjectOrder }: { versions: MapVersion[]; subjects: Map<string, Subject>; subjectOrder: Map<string, number> }) {
  const items = versions.flatMap((v) =>
    v.schools.flatMap((s) =>
      s.rows.flatMap((r) =>
        r.cells
          .filter((c) => c.status === "lekcje" || c.status === "rozklad")
          .flatMap((c) =>
            c.textbooks.map((t) => ({ v, school: s.school, subjectId: r.subjectId, name: r.name, grade: c.grade, t })),
          ),
      ),
    ),
  );
  // jak w szkole: najpierw podstawówka, potem liceum; klasami; w klasie w kolejności katalogu przedmiotów
  items.sort(
    (a, b) =>
      (a.school === b.school ? 0 : a.school === "sp" ? -1 : 1) ||
      a.grade - b.grade ||
      (subjectOrder.get(a.subjectId) ?? 999) - (subjectOrder.get(b.subjectId) ?? 999),
  );
  if (items.length === 0) return <p className="empty">Jeszcze żaden podręcznik nie ma lekcji.</p>;
  return (
    <ul className="pm-ready">
      {items.map(({ v, school, subjectId, name, grade, t }) => {
        const subj = subjects.get(subjectId);
        const ratio = t.totalLessons ? t.lessonsWithContent / t.totalLessons : 0;
        return (
          <li key={t.id}>
            <Link to={t.href} className="pm-card" style={{ "--el": subjectTint(subj?.color ?? "#c8f257") } as CSSProperties}>
              <span className="pm-card-top">
                <span className="pm-symbol" aria-hidden="true">
                  {subj?.symbol ?? "?"}
                </span>
                <span className="pm-card-title">
                  <strong>{name}</strong>
                  <span className="muted">
                    {gradeLabel(school, grade)}
                    {t.level ? ` · zakres ${t.level}` : ""}
                  </span>
                </span>
              </span>
              <span className="pm-card-meta mono">
                PP {versionYear(v.versionId)} · {school.toUpperCase()} · v{t.version}
              </span>
              <span className="pm-card-progress">
                <span className="pm-bar" aria-hidden="true">
                  <span style={{ width: `${Math.max(4, ratio * 100)}%` }} />
                </span>
                <span>
                  {t.lessonsWithContent === t.totalLessons ? (
                    <>
                      <strong>{t.lessonsWithContent}</strong> {plural(t.lessonsWithContent, "lekcja", "lekcje", "lekcji")}
                    </>
                  ) : (
                    <>
                      <strong>{t.lessonsWithContent}</strong> z {t.totalLessons} {plural(t.totalLessons, "tematu", "tematów", "tematów")} ma lekcje
                    </>
                  )}
                  {t.lessonsWithScene > 0 && (
                    <span className="pm-card-scenes"> · {t.lessonsWithScene} ze sceną</span>
                  )}
                </span>
              </span>
              <span className="pm-card-go">Spis tematów →</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function MapPage() {
  useDocumentTitle("Mapa podręczników");
  const { data, isLoading, error } = useProjectMap();
  const { data: catalog } = useCatalog();
  const [params, setParams] = useSearchParams();
  const subjects = useMemo(() => new Map((catalog?.subjects ?? []).map((s) => [s.id, s])), [catalog]);
  const subjectOrder = useMemo(() => new Map((catalog?.subjects ?? []).map((s, i) => [s.id, i])), [catalog]);

  const versions = data?.versions ?? [];
  // domyślnie: podstawa, w której jest najwięcej treści (a gdy nigdzie nic – obowiązująca)
  const defaultVersion = useMemo(() => {
    const best = [...versions].sort((a, b) => b.totals.withLessons - a.totals.withLessons)[0];
    if (best && best.totals.withLessons > 0) return best.versionId;
    return versions.find((v) => v.status === "obowiazujaca")?.versionId ?? versions[0]?.versionId;
  }, [versions]);
  const vId = params.get("v") ?? defaultVersion;
  const version = versions.find((v) => v.versionId === vId) ?? versions[0];
  // domyślnie: szkoła, w której ta podstawa ma lekcje (PP 2027 ma na razie lekcje tylko w liceum)
  const schoolWithLessons = (v: MapVersion | undefined) => {
    const withLessons = (s: MapSchool) => s.rows.reduce((a, r) => a + r.cells.filter((c) => c.status === "lekcje").length, 0);
    const best = [...(v?.schools ?? [])].sort((a, b) => withLessons(b) - withLessons(a))[0];
    return best && withLessons(best) > 0 ? best.school : "sp";
  };
  const schoolId = (params.get("s") as SchoolId | null) ?? schoolWithLessons(version);
  const school = version?.schools.find((s) => s.school === schoolId) ?? version?.schools[0];
  const onlyContent = params.get("tylko") === "1";
  // rozwinięta tabela „poza planem projektu” zostaje w adresie – po powrocie ze spisu tematów nadal jest otwarta
  const showOut = params.get("poza") === "1";

  const set = (patch: Record<string, string | null>) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [k, v] of Object.entries(patch)) {
          if (v === null) next.delete(k);
          else next.set(k, v);
        }
        return next;
      },
      // przełączniki zmieniają tylko adres – strona zostaje w miejscu (inaczej rozwinięcie tabeli na dole skacze na górę)
      { replace: true, preventScrollReset: true },
    );

  const allLessons = versions.reduce((a, v) => a + v.totals.lessonsWithContent, 0);
  const allScenes = versions.reduce((a, v) => a + v.totals.lessonsWithScene, 0);
  const allTextbooks = versions.reduce((a, v) => a + v.totals.textbooks, 0);

  return (
    <div className="page pmap">
      <header className="pmap-hero">
        <span className="eyebrow">mapa projektu</span>
        <h1>Co już jest w Podręczniku XXI</h1>
        <p className="muted">
          Każda podstawa programowa, klasa i przedmiot w jednym miejscu: gdzie są gotowe lekcje, gdzie na razie tylko spis
          tematów z podstawy. Kliknij pole, żeby otworzyć spis tematów.
        </p>
        {data && (
          <p className="pmap-stats">
            <span>
              <strong>{allTextbooks}</strong> {plural(allTextbooks, "podręcznik", "podręczniki", "podręczników")} w budowie
            </span>
            <span>
              <strong>{allLessons}</strong> {plural(allLessons, "lekcja", "lekcje", "lekcji")} z treścią
            </span>
            <span>
              <strong>{allScenes}</strong> ze sceną interaktywną
            </span>
          </p>
        )}
      </header>

      {isLoading && <div className="skeleton" style={{ height: 420 }} />}
      {error && <p className="empty">Nie udało się wczytać mapy.</p>}

      {data && (
        <>
          <section className="pmap-section" aria-labelledby="pm-gotowe">
            <h2 id="pm-gotowe">Gotowe do nauki</h2>
            <p className="muted pmap-lead">Podręczniki, które mają już lekcje z treścią, scenami i ćwiczeniami.</p>
            <Ready versions={versions} subjects={subjects} subjectOrder={subjectOrder} />
          </section>

          <section className="pmap-section" aria-labelledby="pm-mapa">
            <h2 id="pm-mapa">Mapa: przedmioty i klasy</h2>
            <div className="pmap-controls">
              <Segmented className="segmented pmap-versions" role="group" aria-label="Podstawa programowa">
                {versions.map((v) => (
                  <button
                    key={v.versionId}
                    aria-pressed={v.versionId === version?.versionId}
                    onClick={() => set({ v: v.versionId, s: null })}
                    aria-label={`Podstawa ${versionYear(v.versionId)}${v.totals.withLessons ? `, ${v.totals.withLessons} z lekcjami` : ""}`}
                  >
                    <span className="pp-prefix">PP </span>
                    {versionYear(v.versionId)}
                    {v.totals.withLessons > 0 && <span className="pmap-badge">{v.totals.withLessons}</span>}
                  </button>
                ))}
              </Segmented>
              <Segmented role="group" aria-label="Szkoła">
                {(version?.schools ?? []).map((s) => (
                  <button key={s.school} aria-pressed={s.school === school?.school} onClick={() => set({ s: s.school })}>
                    {s.school === "sp" ? "Szkoła podstawowa" : "Liceum"}
                  </button>
                ))}
              </Segmented>
              <button
                className={`pm-toggle${onlyContent ? " is-on" : ""}`}
                onClick={() => set({ tylko: onlyContent ? null : "1" })}
                aria-pressed={onlyContent}
              >
                <span className="pm-toggle-knob" aria-hidden="true" />
                Tylko przedmioty z lekcjami
              </button>
            </div>

            {version && (
              <div className="pmap-version">
                <VersionStatusPill status={version.status} />
                <span className="muted">
                  {version.shortName}
                  {!version.verified && " · dane robocze"}
                </span>
                <span className="dim pmap-version-count">
                  {version.totals.withLessons > 0
                    ? `${version.totals.withLessons} z ${version.totals.cells} pól ma lekcje`
                    : `${version.totals.cells} ${plural(version.totals.cells, "pole", "pola", "pól")} – na razie same szkice z podstawy`}
                </span>
              </div>
            )}

            {school && (
              <SchoolMap
                school={school}
                onlyContent={onlyContent}
                subjects={subjects}
                showOut={showOut}
                onToggleOut={(open) => open !== showOut && set({ poza: open ? "1" : null })}
              />
            )}
          </section>
        </>
      )}
    </div>
  );
}
