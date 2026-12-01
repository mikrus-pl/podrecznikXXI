import { useEffect, type CSSProperties } from "react";
import { Link, useSearchParams } from "react-router";
import { AppFrame } from "../components/shell/AppFrame";
import { SUBJECT_ICON_IDS, SubjectIcon } from "../components/subject-icons/SubjectIcon";
import { useCatalog } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import "./IconGallery.css";

/**
 * Przegląd ikon przedmiotów – strona robocza do oceny i zrzutów.
 * `?only=fizyka,chemia` zawęża listę, `?t=2.5` zatrzymuje wszystkie animacje w podanej sekundzie.
 */
export function IconGalleryPage() {
  useDocumentTitle("Ikony przedmiotów");
  const { data: catalog } = useCatalog();
  const [params] = useSearchParams();
  const only = params.get("only")?.split(",").filter(Boolean) ?? null;
  const t = params.get("t") === null ? null : Number(params.get("t"));
  const subjects = (catalog?.subjects ?? []).filter((s) => (only ? only.includes(s.id) : !s.outOfScope));
  const frozen = t !== null && Number.isFinite(t);

  useEffect(() => {
    if (!frozen) return;
    const id = requestAnimationFrame(() => {
      for (const a of document.getAnimations()) {
        a.pause();
        a.currentTime = (t as number) * 1000;
      }
    });
    return () => cancelAnimationFrame(id);
  }, [frozen, t, subjects.length]);

  return (
    <AppFrame side={<p className="side-kicker">Strona robocza</p>} bar={{ where: "Podręcznik XXI", now: "Ikony przedmiotów" }}>
      <div className="icons-page">
        <header>
          <h1>Ikony przedmiotów</h1>
          <p>
            {subjects.length} przedmiotów, {subjects.filter((s) => SUBJECT_ICON_IDS.includes(s.id)).length} z własną ikoną.{" "}
            <Link to="/podreczniki">← Podręczniki</Link>
          </p>
        </header>
        <ul className="icons-grid">
          {subjects.map((s) => (
            <li key={s.id} className="icons-card tinted" style={{ "--subject": s.color } as CSSProperties} data-missing={SUBJECT_ICON_IDS.includes(s.id) ? undefined : ""}>
              <SubjectIcon subjectId={s.id} size={112} />
              <div className="icons-sizes">
                <SubjectIcon subjectId={s.id} size={72} />
                <SubjectIcon subjectId={s.id} size={44} still />
                <SubjectIcon subjectId={s.id} size={30} still />
              </div>
              <strong>{s.name}</strong>
              <small>{s.id}</small>
            </li>
          ))}
        </ul>
      </div>
    </AppFrame>
  );
}
