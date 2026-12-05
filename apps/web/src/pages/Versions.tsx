import { useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { toRoman, type SchoolId } from "@podrecznik/shared";
import { VersionStatusPill } from "../components/VersionStatusPill";
import { useCatalog, useImplementation } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import { currentSchoolYear, versionYear } from "../lib/labels";
import "./Learn.css";
import "./Versions.css";

const VERSION_COLORS: Record<string, string> = {
  pp2024: "#8f8cb3",
  pp2025: "var(--cyan)",
  pp2026: "var(--lime)",
  pp2027: "var(--pink)",
};
const colorFor = (v?: string) => (v ? (VERSION_COLORS[v] ?? "var(--violet)") : "transparent");

export function VersionsPage() {
  useDocumentTitle("Podstawy programowe");
  const { data: catalog } = useCatalog();
  const { data: impl } = useImplementation();
  const thisYear = currentSchoolYear();
  const years = impl?.schoolYears ?? [];
  const [calcYear, setCalcYear] = useState(thisYear);
  const [calcSchool, setCalcSchool] = useState<SchoolId>("sp");
  const [calcGrade, setCalcGrade] = useState(4);
  const calcVersion = impl?.matrix?.[calcYear]?.[calcSchool]?.[String(calcGrade)];
  const calcInfo = catalog?.versions.find((v) => v.versionId === calcVersion);

  return (
    <div className="page versions-page">
      <header className="learn-hero">
        <span className="eyebrow">podstawy programowe</span>
        <h1 style={{ fontSize: "clamp(40px,6vw,80px)", margin: "14px 0 18px" }}>
          Która podstawa <span className="gradient-text">obowiązuje?</span>
        </h1>
        <p className="muted" style={{ maxWidth: 640 }}>
          Reformy wchodzą rocznikami: w tym samym roku szkolnym różne klasy mogą uczyć się według różnych podstaw. Tu widać, co
          obowiązuje gdzie – i od kiedy.
        </p>
      </header>

      <section className="calc glass">
        <div className="calc-form">
          <label>
            <span className="eyebrow">rok szkolny</span>
            <select className="input" value={calcYear} onChange={(e) => setCalcYear(e.target.value)}>
              {(years.length ? years : [thisYear]).map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="eyebrow">szkoła</span>
            <select
              className="input"
              value={calcSchool}
              onChange={(e) => {
                const s = e.target.value as SchoolId;
                setCalcSchool(s);
                setCalcGrade(1);
              }}
            >
              <option value="sp">szkoła podstawowa</option>
              <option value="lo">liceum</option>
            </select>
          </label>
          <label>
            <span className="eyebrow">klasa</span>
            <select className="input" value={calcGrade} onChange={(e) => setCalcGrade(Number(e.target.value))}>
              {(calcSchool === "sp" ? [1, 2, 3, 4, 5, 6, 7, 8] : [1, 2, 3, 4]).map((g) => (
                <option key={g} value={g}>
                  {calcSchool === "sp" ? toRoman(g) : g}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="calc-result" style={{ "--v": colorFor(calcVersion) } as CSSProperties}>
          {calcVersion ? (
            <>
              <span className="calc-big">{versionYear(calcVersion)}</span>
              <span>
                <strong>{calcInfo?.name ?? calcVersion}</strong>
                <span className="muted">
                  w roku {calcYear}, {calcSchool === "sp" ? `klasa ${toRoman(calcGrade)} SP` : `klasa ${calcGrade} LO`}
                </span>
                <Link
                  to={
                    calcSchool === "sp" && calcGrade < 4
                      ? `/nauka?v=${calcVersion}&s=${calcSchool}&g=${calcGrade}`
                      : `/podreczniki/${calcSchool}/${calcGrade}?podstawa=${calcVersion}`
                  }
                  className="timeline-link"
                >
                  Otwórz podręczniki tej klasy →
                </Link>
              </span>
            </>
          ) : (
            <span className="muted">Harmonogram wdrażania jest jeszcze uzupełniany przez bazę wiedzy.</span>
          )}
        </div>
      </section>

      {years.length > 0 && (
        <section className="section" style={{ paddingTop: 56 }}>
          <div className="section-head">
            <h2 className="section-title" style={{ fontSize: "clamp(26px,3.4vw,40px)" }}>
              Macierz wdrażania
            </h2>
            <div className="legend">
              {(catalog?.versions ?? []).map((v) => (
                <span key={v.versionId} className="legend-item">
                  <i style={{ background: colorFor(v.versionId) }} /> {v.shortName}
                </span>
              ))}
            </div>
          </div>
          <div className="matrix-wrap">
            <table className="matrix">
              <thead>
                <tr>
                  <th>rok szkolny</th>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((g) => (
                    <th key={`sp${g}`}>SP {toRoman(g)}</th>
                  ))}
                  {[1, 2, 3, 4].map((g) => (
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
                      (s === "sp" ? [1, 2, 3, 4, 5, 6, 7, 8] : [1, 2, 3, 4]).map((g) => {
                        const v = impl?.matrix?.[y]?.[s]?.[String(g)];
                        const label = v ? v.replace("pp", "’").replace("’20", "’") : "–";
                        const gradeText = s === "sp" ? `SP kl. ${toRoman(g)}` : `LO kl. ${g}`;
                        return (
                          <td key={`${s}${g}`}>
                            {v ? (
                              <Link
                                to={`/nauka?v=${v}&s=${s}&g=${g}`}
                                className="cell cell-link"
                                style={{ "--v": colorFor(v) } as CSSProperties}
                                title={`${y}, ${gradeText}: ${v.replace("pp", "PP ")} – kliknij, aby otworzyć przedmioty`}
                                aria-label={`${y}, ${gradeText}, ${v.replace("pp", "PP ")}`}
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
            Kliknij wybraną komórkę tabeli, aby od razu otworzyć przedmioty dla danej klasy i podstawy. Nowa podstawa szkoły
            podstawowej (PP 2026) wchodzi stopniowo od klas I i IV, a podstawa liceum (PP 2027) ma na razie status projektu.
          </p>
        </section>
      )}

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="vcards">
          {(catalog?.versions ?? []).map((v) => (
            <article key={v.versionId} className="vcard glass" style={{ "--v": colorFor(v.versionId) } as CSSProperties}>
              <div className="row wrap" style={{ justifyContent: "space-between" }}>
                <span className="vcard-year">{versionYear(v.versionId)}</span>
                <VersionStatusPill status={v.status} />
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
              <Link to={`/nauka?v=${v.versionId}`} className="btn btn-sm" style={{ alignSelf: "flex-start", marginTop: "auto" }}>
                Ucz się według tej podstawy <span className="arrow">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
