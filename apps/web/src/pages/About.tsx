import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import { plural } from "@podrecznik/shared";
import { ManifestAuthor } from "../components/ManifestAuthor";
import { MANIFEST } from "../content/manifest";
import { useCatalog, useGlossary } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import "./About.css";

export function AboutPage() {
  useDocumentTitle("Manifest projektu");
  const { data } = useCatalog();
  const { data: glossary } = useGlossary();
  const location = useLocation();

  useEffect(() => {
    if (location.hash !== "#autor") return;
    const go = () => document.getElementById("autor")?.scrollIntoView({ behavior: "smooth", block: "start" });
    const t = window.setTimeout(go, 80);
    return () => window.clearTimeout(t);
  }, [location.hash]);

  return (
    <div className="page about-page">
      <header className="about-header">
        <h1 className="about-title">
          Manifest <span className="about-accent">Podręcznika XXI</span>
        </h1>
        <p className="about-lead">
          Otwarty, interaktywny podręcznik po polsku dla szkoły podstawowej i liceum – bez konta, bez logowania i bez
          paywalla. Zbudowany w zgodzie z polską podstawą programową.
        </p>
      </header>

      <article className="about-manifest" aria-label="Manifest projektu">
        <aside className="about-margin">
          <blockquote className="about-pull">{MANIFEST.pullQuote}</blockquote>
          <p className="about-note">{MANIFEST.note}</p>
        </aside>

        <div className="about-prose">
          {MANIFEST.sections.map((section) => (
            <section key={section.id} className="about-section" aria-labelledby={`about-${section.id}`}>
              <h2 id={`about-${section.id}`}>{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          ))}
          <section className="about-section about-closing" aria-labelledby="about-closing">
            <h2 id="about-closing">{MANIFEST.closingHeading}</h2>
            <p className="about-closing-line">
              {MANIFEST.closingLead} <strong>{MANIFEST.closingQuote}</strong> {MANIFEST.closingTail}
            </p>
          </section>
          <ManifestAuthor />
        </div>
      </article>

      <section className="about-facts" aria-labelledby="about-stan">
        <div className="about-facts-head">
          <h2 id="about-stan">Stan projektu dziś</h2>
          <p className="muted">
            Wszystkie materiały powstają jawnie, z historią zmian i wersjonowaniem. Lekcje mają na razie status szkicu –
            są kompletne do nauki i czekają na recenzję merytoryczną oraz dydaktyczną z nauczycielami.
          </p>
        </div>

        {data && (
          <p className="about-summary">
            Dziś w portalu znajdziesz <strong>{data.stats.curatedTextbooks}</strong>{" "}
            {plural(data.stats.curatedTextbooks, "opracowany podręcznik", "opracowane podręczniki", "opracowanych podręczników")},{" "}
            <strong>{data.stats.lessonsWithContent}</strong>{" "}
            {plural(data.stats.lessonsWithContent, "gotową lekcję", "gotowe lekcje", "gotowych lekcji")},{" "}
            <strong>{data.stats.lessonsWithScene}</strong> interaktywnych scen oraz{" "}
            <strong>{glossary?.entries.length ?? 100}</strong> pojęć w słowniku od podstaw.
          </p>
        )}

        <div className="about-actions">
          <Link to="/podreczniki" className="btn btn-primary">
            Wszystkie podręczniki <span className="arrow">→</span>
          </Link>
          <Link to="/wersje" className="btn">
            Podstawy programowe
          </Link>
          <Link to="/pracownia" className="btn btn-ghost">
            Pracownia widżetów
          </Link>
        </div>
      </section>
    </div>
  );
}
