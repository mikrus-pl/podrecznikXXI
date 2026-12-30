import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { NavLink, Outlet, ScrollRestoration, useLocation } from "react-router";
import { TopicsMark, topicsName, topicsPath } from "./TopicsMark";
import { World3DMark, world3DName, world3DPath } from "./World3DMark";
import { worldTopics } from "../world3d/catalog";
import { CosmicBackground } from "./CosmicBackground";
import { Logo } from "./Logo";
import { SearchDialog } from "./SearchDialog";
import { ShellContext } from "./shell/ShellContext";

/** Widoki nauki (wybór klasy, spis tematów, lekcja) mają własną powłokę z menu bocznym – bez górnego paska i stopki. */
const APP_ROUTE = /^\/(lekcja\/|podrecznik\/|podreczniki(\/|$))/;

const icon = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

/** Ikony dolnego paska na telefonie – proste kreski w stylu portalu. */
const ICONS = {
  start: icon(
    <>
      <circle cx="12" cy="12" r="4.1" />
      <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(-24 12 12)" />
    </>,
  ),
  books: icon(
    <>
      <path d="M3 6.4c3-1.2 6-1.1 9 .6 3-1.7 6-1.8 9-.6v11.2c-3-1.2-6-1.1-9 .6-3-1.7-6-1.8-9-.6z" />
      <path d="M12 7v11.2" />
    </>,
  ),
  manifest: icon(
    <>
      <path d="M5 19c6.4-1 11.4-6 14-14-8.2 1.2-13 6.2-14 14z" />
      <path d="M5 19l6-6" />
    </>,
  ),
  curricula: icon(
    <>
      <path d="M6 3.5h9l4 4v13H6z" />
      <path d="M15 3.5v4h4M9 12h7M9 15.6h7" />
    </>,
  ),
  picker: icon(
    <>
      <path d="M4 7h9M19 7h1M4 17h1M11 17h9" />
      <circle cx="16" cy="7" r="2.4" />
      <circle cx="8" cy="17" r="2.4" />
    </>,
  ),
};

const NAV = [
  { to: "/podreczniki", label: "Podręczniki", short: "Podręczniki", icon: ICONS.books, also: ["/podrecznik/", "/przedmiot/", "/lekcja/", "/mapa", "/nauka"] },
  { to: "/o-projekcie", label: "Manifest", short: "Manifest", icon: ICONS.manifest, also: [] as string[] },
  { to: "/wersje", label: "Podstawy programowe", short: "Podstawy", icon: ICONS.curricula, also: ["/podstawa/"] },
  { to: world3DPath, label: world3DName, short: world3DName, icon: <World3DMark />, also: [], showIcon: true },
  { to: topicsPath, label: topicsName, short: topicsName, icon: <TopicsMark />, also: [], showIcon: true },
];

export function Layout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [ink, setInk] = useState<{ x: number; w: number } | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const inTopics = location.pathname === topicsPath || location.pathname.startsWith(`${topicsPath}/`);

  // Model „Świata 3D” zajmuje cały ekran: bez paska, stopki i tła, z własnym przyciskiem powrotu.
  const inModel = worldTopics.some((t) => location.pathname.replace(/\/$/, "") === `${world3DPath}/${t.id}`);
  const bare = inTopics || inModel;

  useEffect(() => {
    if (bare) return;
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
  }, [bare]);

  // pasek jest przezroczysty na samej górze strony (scena i niebo sięgają pod niego), gęstnieje po przewinięciu
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setSearchOpen(false), [location.pathname]);
  const inSection = (prefixes: string[]) => prefixes.some((p) => location.pathname.startsWith(p));

  // limonkowy wskaźnik pod pozycją menu: stoi pod bieżącą sekcją, a przy najechaniu przesuwa się pod kursor
  const place = useCallback((el: HTMLElement | null) => setInk(el ? { x: el.offsetLeft, w: el.offsetWidth } : null), []);
  const toActive = useCallback(() => place(navRef.current?.querySelector<HTMLElement>("a.active") ?? null), [place]);
  useLayoutEffect(() => {
    toActive();
    void document.fonts?.ready.then(toActive);
    window.addEventListener("resize", toActive);
    return () => window.removeEventListener("resize", toActive);
  }, [location.pathname, toActive]);

  const isApp = APP_ROUTE.test(location.pathname);
  // <html data-shell="app"> włącza tokeny nowej powłoki (dwa motywy); pierwszy raz ustawia je skrypt w index.html
  useLayoutEffect(() => {
    if (isApp) document.documentElement.dataset.shell = "app";
    else delete document.documentElement.dataset.shell;
  }, [isApp]);
  const shell = useMemo(() => ({ openSearch: () => setSearchOpen(true) }), []);

  if (bare) {
    return <>
      <Outlet />
      <ScrollRestoration />
    </>;
  }

  if (isApp) {
    return (
      <ShellContext.Provider value={shell}>
        <a href="#main" className="sr-only">
          Przejdź do treści
        </a>
        <CosmicBackground quiet />
        <main id="main">
          <Outlet />
        </main>
        <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
        <ScrollRestoration />
      </ShellContext.Provider>
    );
  }

  const mobileItems = [{ to: "/", short: "Start", icon: ICONS.start, also: [] as string[], end: true }, ...NAV.map((n) => ({ ...n, end: false }))];
  const mobileActive = mobileItems.findIndex((n) => (n.end ? location.pathname === "/" : location.pathname.startsWith(n.to) || inSection(n.also)));

  return (
    <>
      <a href="#main" className="sr-only">
        Przejdź do treści
      </a>
      <CosmicBackground quiet={location.pathname.startsWith("/lekcja/")} />
      <header className={`topbar${stuck ? " is-stuck" : ""}`}>
        <div className="page topbar-inner">
          <Logo />
          <nav
            ref={navRef}
            className="nav"
            aria-label="Główna nawigacja"
            onMouseOver={(e) => {
              const a = (e.target as HTMLElement).closest<HTMLElement>("a");
              if (a) place(a);
            }}
            onMouseLeave={toActive}
            onFocus={(e) => place((e.target as HTMLElement).closest<HTMLElement>("a"))}
            onBlur={toActive}
          >
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => n.to === topicsPath ? "topics-link" : isActive || inSection(n.also) ? "active" : undefined}>
                {n.showIcon && n.icon}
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
            <span
              className="nav-ink"
              aria-hidden="true"
              style={ink ? { transform: `translateX(${ink.x + 14}px)`, width: Math.max(0, ink.w - 28), opacity: 1 } : { opacity: 0 }}
            />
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
      <nav className="mobile-nav" aria-label="Nawigacja mobilna" style={{ "--i": mobileActive, "--n": mobileItems.length } as CSSProperties} data-active={mobileActive >= 0}>
        <span className="mobile-nav-ink" aria-hidden="true" />
        {mobileItems.map((n, i) => (
          <NavLink key={n.to} to={n.to} end={n.end} className={n.to === topicsPath ? "topics-link" : i === mobileActive ? "active" : undefined}>
            {n.icon}
            <span>{n.short}</span>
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
          <div className="row wrap footer-links" style={{ gap: 20 }}>
            <NavLink to="/podreczniki">Podręczniki</NavLink>
            <NavLink to="/o-projekcie">Manifest</NavLink>
            <NavLink to="/wersje">Podstawy programowe</NavLink>
            <NavLink to={world3DPath}>{world3DName}</NavLink>
            <NavLink to={topicsPath}>{topicsName}</NavLink>
            <NavLink to="/mapa">Stan prac projektu</NavLink>
          </div>
        </div>
      </footer>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ScrollRestoration />
    </>
  );
}
