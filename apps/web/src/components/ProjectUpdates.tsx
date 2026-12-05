import { useState } from "react";
import { Link } from "react-router";
import { PROJECT_UPDATES, UPDATE_KIND_LABEL, type ProjectUpdate } from "../content/updates";
import { Collapse } from "./Collapse";
import "./ProjectUpdates.css";

/** Liczba wierszy widocznych domyślnie na stronie głównej – reszta rozwija się jednym kliknięciem. */
const DEFAULT_VISIBLE = 3;

function UpdateRow({ item, latest }: { item: ProjectUpdate; latest?: boolean }) {
  const isAnchor = item.href?.startsWith("#");
  return (
    <li className={`update-row is-${item.kind}${latest ? " is-latest" : ""}`}>
      <time className="update-date mono" dateTime={item.date}>
        {item.dateLabel}
      </time>
      <span className={`update-badge is-${item.kind} mono`}>{UPDATE_KIND_LABEL[item.kind]}</span>
      <p className="update-line">
        <strong className="update-title">{item.title}</strong>
        <span className="update-note"> – {item.note}</span>
      </p>
      {item.href && item.linkLabel ? (
        isAnchor ? (
          <a href={item.href} className="update-link">
            {item.linkLabel}
          </a>
        ) : (
          <Link to={item.href} className="update-link">
            {item.linkLabel}
          </Link>
        )
      ) : (
        <span className="update-link-spacer" aria-hidden="true" />
      )}
    </li>
  );
}

/** Kompaktowy pasek głównych zmian i kamieni milowych projektu (sekcja 2 na stronie głównej). */
export function ProjectUpdates() {
  const [expanded, setExpanded] = useState(false);

  const latest = PROJECT_UPDATES[0];
  if (!latest) return null;

  const visible = PROJECT_UPDATES.slice(0, DEFAULT_VISIBLE);
  const older = PROJECT_UPDATES.slice(DEFAULT_VISIBLE);

  return (
    <section id="zmiany" className="updates-band" aria-labelledby="zmiany-tytul">
      <div className="page">
        <div className="updates-panel">
          <header className="updates-head">
            <div className="updates-head-left">
              <span className="updates-dot" aria-hidden="true" />
              <h2 id="zmiany-tytul" className="updates-heading">
                Postępy w projekcie
              </h2>
            </div>
            {older.length > 0 && (
              <button
                type="button"
                className="updates-toggle mono"
                aria-expanded={expanded}
                onClick={() => setExpanded((v) => !v)}
              >
                {expanded ? "Zwiń ↑" : `Wszystkie etapy (${PROJECT_UPDATES.length}) ↓`}
              </button>
            )}
          </header>

          <ol className="updates-list">
            {visible.map((item, idx) => (
              <UpdateRow key={item.id} item={item} latest={idx === 0} />
            ))}
          </ol>

          {older.length > 0 && (
            <Collapse open={expanded}>
              <ol className="updates-list updates-list-older">
                {older.map((item) => (
                  <UpdateRow key={item.id} item={item} />
                ))}
              </ol>
            </Collapse>
          )}
        </div>
      </div>
    </section>
  );
}
