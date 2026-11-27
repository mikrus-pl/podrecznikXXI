import type React from "react";
import { Link } from "react-router";
import { useCatalog } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import "./Learn.css";

export function AboutPage() {
  useDocumentTitle("O projekcie");
  const { data } = useCatalog();
  return (
    <div className="page" style={{ maxWidth: 860, paddingBottom: 40 }}>
      <header className="learn-hero">
        <span className="eyebrow">o projekcie</span>
        <h1>
          Podręcznik <span className="gradient-text">XXI</span>
        </h1>
        <p className="muted">
          Otwarty projekt interaktywnych podręczników dla szkoły podstawowej (klasy I–VIII) i liceum ogólnokształcącego (klasy
          1–4), budowanych ściśle na podstawach programowych MEN i wersjonowanych w Git — jak oprogramowanie.
        </p>
      </header>
      <div className="stack" style={{ "--gap": "18px" } as React.CSSProperties}>
        {[
          {
            t: "Podstawa programowa jako kod źródłowy",
            d: "Rozporządzenia MEN rozbieramy na cele kształcenia i wymagania szczegółowe z oficjalną numeracją. Każda lekcja wskazuje wymagania, które realizuje — dzięki temu widać pokrycie podstawy i luki.",
          },
          {
            t: "Wersje podstawy 2024–2027",
            d: "Reformy wchodzą rocznikami. Każda wersja podstawy (pp2024…pp2027) jest osobnym zestawem danych, a przedmioty bez zmian dziedziczą treść z poprzedniej wersji.",
          },
          {
            t: "Podręcznik = repozytorium",
            d: "Spis treści to plik textbook.json z wersją semantyczną, lekcje to pliki Markdown z interaktywnymi widżetami (quizy, laboratoria, fiszki, oś liczbowa). Każda zmiana ma autora, datę i historię.",
          },
          {
            t: "Zespoły agentów przedmiotowych",
            d: "Szkice spisów treści powstają automatycznie z podstawy. Zespoły przedmiotowe (ludzie i agenci AI) zamieniają je w docelowy rozkład materiału i piszą lekcje według przewodnika treści.",
          },
        ].map((x) => (
          <section key={x.t} className="glass" style={{ padding: 26 }}>
            <h2 style={{ fontSize: 21, marginBottom: 8 }}>{x.t}</h2>
            <p className="muted">{x.d}</p>
          </section>
        ))}
        {data && (
          <p className="dim mono" style={{ fontSize: 12.5 }}>
            rewizja treści {data.contentRevision} · {data.stats.requirementSets} zestawów wymagań · {data.stats.requirements} wymagań ·{" "}
            {data.stats.curatedTextbooks} podręczników · {data.stats.lessonsWithContent} lekcji
          </p>
        )}
        <p className="row wrap" style={{ gap: 10 }}>
          <Link to="/nauka" className="btn btn-primary">
            Do nauki <span className="arrow">→</span>
          </Link>
          <Link to="/pracownia" className="btn">
            Pracownia widżetów
          </Link>
        </p>
      </div>
    </div>
  );
}
