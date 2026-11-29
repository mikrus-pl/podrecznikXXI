import { useEffect, useState, type CSSProperties } from "react";
import { NavLink, Outlet, ScrollRestoration, useLocation } from "react-router";
import { CosmicBackground } from "./CosmicBackground";
import { Logo } from "./Logo";
import { SearchDialog } from "./SearchDialog";

const NAV = [
  // podręczniki i mapa są główną drogą do nauki; konfigurator zostaje dostępny jako narzędzie pomocnicze
  { to: "/mapa", label: "Podręczniki", short: "Książki", also: ["/podrecznik/", "/lekcja/"] },
  { to: "/o-projekcie", label: "Manifest", short: "Manifest", also: [] as string[] },
  { to: "/wersje", label: "Podstawy programowe", short: "Podstawy", also: ["/podstawa/"] },
  { to: "/nauka", label: "Konfigurator", short: "Wybór", also: [] as string[] },
];

export function Layout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === "/" && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => setSearchOpen(false), [location.pathname]);
  const inSection = (prefixes: string[]) => prefixes.some((p) => location.pathname.startsWith(p));

  return (
    <>
      <a href="#main" className="sr-only">
        Przejdź do treści
      </a>
      <CosmicBackground quiet={location.pathname.startsWith("/lekcja/")} />
      <header className="topbar">
        <div className="page topbar-inner">
          <Logo />
          <nav className="nav" aria-label="Główna nawigacja">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive || inSection(n.also) ? "active" : undefined)}>
                {n.label === n.short ? (
                  n.label
                ) : (
                  <>
                    <span className="nav-long">{n.label}</span>
                    <span className="nav-short">{n.short}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <button className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Szukaj (Ctrl+K)">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span className="label">Szukaj w podstawie i lekcjach</span>
            <span className="kbd">⌘K</span>
          </button>
        </div>
      </header>
      <nav className="mobile-nav" aria-label="Nawigacja mobilna">
        <NavLink to="/" end>
          Start
        </NavLink>
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive || inSection(n.also) ? "active" : undefined)}>
            {n.short}
          </NavLink>
        ))}
      </nav>
      <main id="main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="page row wrap" style={{ justifyContent: "space-between", gap: 24 }}>
          <div className="stack" style={{ "--gap": "8px" } as CSSProperties}>
            <div className="logo" style={{ fontSize: 15 }}>
              Podręcznik<span className="gradient-text">XXI</span>
            </div>
            <p>Darmowy, interaktywny podręcznik po polsku · bez logowania · SP kl. I–VIII · LO kl. 1–4</p>
          </div>
          <div className="row wrap" style={{ gap: 20 }}>
            <NavLink to="/mapa">Podręczniki i mapa</NavLink>
            <NavLink to="/o-projekcie">Manifest</NavLink>
            <NavLink to="/wersje">Podstawy programowe</NavLink>
            <NavLink to="/nauka">Konfigurator krok po kroku</NavLink>
          </div>
        </div>
      </footer>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ScrollRestoration />
    </>
  );
}
