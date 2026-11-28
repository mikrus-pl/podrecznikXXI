import type React from "react";
import { Link } from "react-router";
import { plural } from "@podrecznik/shared";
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
          Otwarte, interaktywne podręczniki dla szkoły podstawowej (klasy I–VIII) i liceum ogólnokształcącego (klasy 1–4) –
          zbudowane na polskich podstawach programowych, z modelami 3D, doświadczeniami i zadaniami do samodzielnego odkrywania.
        </p>
      </header>
      <div className="stack" style={{ "--gap": "18px" } as React.CSSProperties}>
        {[
          {
            t: "Najpierw obraz i działanie, potem definicja",
            d: "Każda lekcja prowadzi od prostego przykładu z życia przez sceny interaktywne i małe kroki aż do podsumowania. Zamiast ściany tekstu uczeń obraca model, przesuwa suwaki i od razu widzi, co się zmienia.",
          },
          {
            t: "W pełnej zgodzie z podstawą programową",
            d: "Rozporządzenia MEN rozkładamy na konkretne cele i wymagania szczegółowe z oficjalną numeracją. Przy każdej lekcji widać dokładnie, które wymagania realizuje – to pomoc dla nauczycieli i rodziców.",
          },
          {
            t: "Cztery wersje podstawy na jednej osi czasu",
            d: "Reformy wchodzą rocznikami, więc w tej samej szkole różne klasy uczą się według różnych podstaw (2024–2027). Portal pilnuje tych różnic i pomaga od razu trafić do właściwego programu.",
          },
          {
            t: "Otwarte i stale rozwijane",
            d: "Podręczniki powstają w otwartym repozytorium z pełną historią zmian i wersjonowaniem. Każdy rozdział może być recenzowany przez nauczycieli i ulepszany bez czekania na nowy druk.",
          },
        ].map((x) => (
          <section key={x.t} className="glass" style={{ padding: 26 }}>
            <h2 style={{ fontSize: 21, marginBottom: 8 }}>{x.t}</h2>
            <p className="muted">{x.d}</p>
          </section>
        ))}
        {data && (
          <p className="dim mono" style={{ fontSize: 12.5 }}>
            {data.stats.curatedTextbooks}{" "}
            {plural(data.stats.curatedTextbooks, "opracowany podręcznik", "opracowane podręczniki", "opracowanych podręczników")} ·{" "}
            {data.stats.lessonsWithContent}{" "}
            {plural(data.stats.lessonsWithContent, "interaktywna lekcja", "interaktywne lekcje", "interaktywnych lekcji")} ·{" "}
            {data.stats.lessonsWithScene} ze sceną 3D/SVG ·{" "}
            {data.stats.requirements.toLocaleString("pl-PL")}{" "}
            {plural(data.stats.requirements, "wymaganie podstawy", "wymagania podstawy", "wymagań podstawy")}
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
