import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { levelLabel, plural, type Level, type RequirementItem, type SchoolId } from "@podrecznik/shared";
import { ApiError, useCatalog, useRequirements } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import { stageLabel } from "../lib/labels";
import "./Curriculum.css";
import "./Toc.css";
import { subjectTint } from "../lib/color";

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ł/g, "l")
    .toLowerCase();

function matches(it: RequirementItem, f: string): boolean {
  return norm(it.text).includes(f) || it.code.toLowerCase().includes(f) || (it.items ?? []).some((c) => matches(c, f));
}

function ItemTree({ items, filter, focus }: { items: RequirementItem[]; filter: string; focus: string | null }) {
  return (
    <ol className="req-tree">
      {items
        .filter((it) => !filter || matches(it, filter))
        .map((it) => (
          <li key={it.code} id={`req-${it.code}`} className={focus === it.code ? "is-focus" : ""}>
            <div className="req-line">
              <span className="code-chip">{it.code}</span>
              <span className="req-text">{it.text}</span>
              {it.grades && it.grades.length > 0 && <span className="pill">kl. {it.grades.join(", ")}</span>}
            </div>
            {it.items && it.items.length > 0 && <ItemTree items={it.items} filter={filter} focus={focus} />}
          </li>
        ))}
    </ol>
  );
}

export function CurriculumPage() {
  const params = useParams();
  const [search] = useSearchParams();
  const level = (search.get("level") as Level | null) ?? null;
  const variant = search.get("variant");
  const focus = search.get("code");
  const stage = search.get("stage");
  const { data: catalog } = useCatalog();
  const req = useRequirements({
    versionId: params.versionId,
    school: params.school as SchoolId,
    subjectId: params.subjectId,
    level,
    variant,
    stage,
  });
  const [filter, setFilter] = useState("");
  const subject = catalog?.subjects.find((s) => s.id === params.subjectId);
  const version = catalog?.versions.find((v) => v.versionId === params.versionId);
  const color = subject?.color ?? "#38e8ff";
  useDocumentTitle(subject ? `Podstawa: ${subject.name}` : "Podstawa programowa");

  useEffect(() => {
    if (focus && req.data) setTimeout(() => document.getElementById(`req-${focus}`)?.scrollIntoView({ block: "center" }), 120);
  }, [focus, req.data]);

  const f = norm(filter.trim());
  const sections = useMemo(
    () => (req.data?.sections ?? []).filter((s) => !f || norm(s.title).includes(f) || s.items.some((it) => matches(it, f))),
    [req.data, f],
  );

  if (req.isLoading) return <div className="page"><div className="skeleton" style={{ height: 500, marginTop: 40 }} /></div>;
  if (req.error || !req.data) {
    return (
      <div className="page">
        <div className="empty" style={{ marginTop: 60 }}>
          <h2 style={{ fontSize: 26, marginBottom: 10 }}>Brak danych podstawy</h2>
          <p>{req.error instanceof ApiError ? req.error.message : "Nie udało się wczytać wymagań."}</p>
        </div>
      </div>
    );
  }
  const d = req.data;

  return (
    <div className="page curriculum" style={{ "--chip": subjectTint(color), "--el": subjectTint(color) } as CSSProperties}>
      <header className="cur-hero">
        <span className="eyebrow">podstawa programowa · {version?.name ?? d.versionId}</span>
        <h1>
          {d.subjectName}
          {d.level && <span className="cur-level"> {levelLabel(d.level)}</span>}
        </h1>
        <div className="row wrap" style={{ gap: 8 }}>
          <span className="pill">{d.school === "sp" ? "szkoła podstawowa" : "liceum"}</span>
          <span className="pill">{stageLabel(d.stage)}</span>
          {d.grades.length > 0 && <span className="pill">klasy {d.grades.join(", ")}</span>}
          {d.variant && <span className="pill mono">{d.variant}</span>}
          {d.resolvedFrom !== d.versionId && <span className="pill cyan">bez zmian od {d.resolvedFrom.replace("pp", "PP ")}</span>}
          <span className="pill lime">
            {d.requirementCount} {plural(d.requirementCount, "wymaganie", "wymagania", "wymagań")}
          </span>
        </div>
        {(d.source.act || d.source.url) && (
          <p className="dim cur-source">
            Źródło: {d.source.act}
            {d.source.url && (
              <>
                {" · "}
                <a href={d.source.url} target="_blank" rel="noreferrer">
                  dokument urzędowy ↗
                </a>
              </>
            )}
          </p>
        )}
      </header>

      {version?.status === "projekt" && (
        <div className="toc-notice" style={{ marginBottom: 20 }}>
          ⚠ To <strong>projekt</strong> podstawy programowej, a nie obowiązujące rozporządzenie – treść może się jeszcze zmienić.
        </div>
      )}

      {d.description && !f && (
        <details className="cur-description">
          <summary>O przedmiocie – wstęp z podstawy programowej</summary>
          <p className="muted">{d.description}</p>
        </details>
      )}

      <input className="input cur-filter" placeholder="Szukaj w wymaganiach…" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Szukaj w wymaganiach" />

      {d.generalGoals.length > 0 && !f && (
        <section className="cur-goals">
          <h2>Cele kształcenia – wymagania ogólne</h2>
          <ol>
            {d.generalGoals.map((g) => (
              <li key={g.code}>
                <span className="code-chip">{g.code}</span>
                <span>
                  {g.title && <strong>{g.title}. </strong>}
                  {g.text}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="cur-sections">
        <h2>Treści nauczania – wymagania szczegółowe</h2>
        {sections.map((s) => (
          <details key={s.code} className="cur-section" open={Boolean(f) || sections.length <= 6 || s.items.some((it) => it.code === focus || focus?.startsWith(`${it.code}.`))}>
            <summary>
              <span className="cur-section-code">{s.code}</span>
              <span className="grow">{s.title}</span>
              {s.grades && s.grades.length > 0 && <span className="pill">kl. {s.grades.join(", ")}</span>}
            </summary>
            {s.intro && <p className="muted cur-intro">{s.intro}</p>}
            <ItemTree items={s.items} filter={f} focus={focus} />
          </details>
        ))}
      </section>

      {d.conditions && (
        <section className="cur-conditions">
          <h2>Warunki i sposób realizacji</h2>
          <p className="muted">{d.conditions}</p>
        </section>
      )}

      <p style={{ marginTop: 40 }}>
        <Link to="/nauka" className="btn">
          ← Konfigurator
        </Link>
      </p>
    </div>
  );
}
