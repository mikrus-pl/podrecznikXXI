import { useCallback, useContext, useEffect, useLayoutEffect, useState, type MouseEvent, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { useTheme } from "../../lib/theme";
import { TopicsMark, topicsName, topicsPath } from "../TopicsMark";
import { World3DMark, world3DName, world3DPath } from "../World3DMark";
import { Logo } from "../Logo";
import { Segmented } from "../Segmented";
import { SubjectIcon } from "../subject-icons/SubjectIcon";
import { LessonSplitContext } from "../LessonPeekContext";
import { useShell } from "./ShellContext";
import "./shell.css";

/**
 * Rama widoków nauki: pływające menu boczne o stałej, niezmiennej strukturze:
 * – u góry zawsze: logo, strona główna, podręczniki, Świat 3D i Sięgając dalej;
 * – w środku: kontekst (w katalogu: podstawa programowa i klasy; w przedmiocie: przedmioty klasy i rozdziały; w lekcji: spis i części);
 * – na dole zawsze: „Szukaj”, linki „Manifest” i „O autorze” oraz motyw „Jasny / Ciemny”.
 * Na telefonie i tablecie (< 1024 px) menu chowa się do szuflady, a u góry zostaje pasek powrotu i szukania.
 */

const SIDE_KEY = "pxxi:side";
type SideMode = "full" | "rail";

function initialMode(): SideMode {
  try {
    const v = localStorage.getItem(SIDE_KEY);
    if (v === "full" || v === "rail") return v;
  } catch {
    /* brak dostępu do pamięci – bierzemy domyślne */
  }
  return "full";
}

const svg = (children: ReactNode, size = 20) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const ICON = {
  home: svg(
    <>
      <path d="M3.5 10.8 12 4l8.5 6.8" />
      <path d="M5.8 9.4V19a1.4 1.4 0 0 0 1.4 1.4h9.6a1.4 1.4 0 0 0 1.4-1.4V9.4" />
    </>,
    19,
  ),
  back: svg(<path d="M19 12H5M11 6l-6 6 6 6" />, 19),
  books: svg(
    <>
      <path d="M3 6.4c3-1.2 6-1.1 9 .6 3-1.7 6-1.8 9-.6v11.2c-3-1.2-6-1.1-9 .6-3-1.7-6-1.8-9-.6z" />
      <path d="M12 7v11.2" />
    </>,
    19,
  ),
  search: svg(
    <>
      <circle cx="11" cy="11" r="6.6" />
      <path d="m20 20-4.2-4.2" />
    </>,
    19,
  ),
  manifest: svg(
    <>
      <path d="M5 19c6.4-1 11.4-6 14-14-8.2 1.2-13 6.2-14 14z" />
      <path d="M5 19l6-6" />
    </>,
    16,
  ),
  author: svg(
    <>
      <circle cx="12" cy="8.5" r="3.4" />
      <path d="M5.5 19.2c1.2-3.2 3.8-4.7 6.5-4.7s5.3 1.5 6.5 4.7" />
    </>,
    16,
  ),
  compass: svg(
    <>
      <circle cx="12" cy="12" r="8.6" />
      <polygon points="15.6 8.4 13.7 13.7 8.4 15.6 10.3 10.3 15.6 8.4" />
    </>,
    17,
  ),
  more: svg(
    <>
      <circle cx="6" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="18" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </>,
    18,
  ),
  sun: svg(
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
    </>,
    18,
  ),
  moon: svg(<path d="M20 14.2A8 8 0 0 1 9.8 4a8 8 0 1 0 10.2 10.2z" />, 18),
  panel: svg(
    <>
      <rect x="3.2" y="4.2" width="17.6" height="15.6" rx="3.4" />
      <path d="M9.4 4.2v15.6" />
    </>,
  ),
  menu: svg(<path d="M4 7h16M4 12h16M4 17h10" />, 22),
  list: svg(<path d="M8.5 7h11M8.5 12h11M8.5 17h11M4.4 7h.1M4.4 12h.1M4.4 17h.1" />),
  close: svg(<path d="M6 6l12 12M18 6 6 18" />),
  play: svg(<polygon points="7 5 19 12 7 19 7 5" fill="currentColor" stroke="none" />, 16),
  spark: svg(<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />, 14),
};

export function AppFrame({
  side,
  color,
  bar,
  back,
  inCatalog,
  catalogHref = "/podreczniki",
  children,
}: {
  /** Kontekstowa zawartość menu bocznego (pod stałymi odsyłaczami „Strona główna” i „Wszystkie podręczniki”). */
  side: ReactNode;
  /** Kolor przedmiotu z katalogu; akcent `--el` wylicza z niego arkusz stylów, osobno dla każdego motywu. */
  color?: string;
  /** Pasek na telefonie i tablecie: gdzie jestem (drobnym pismem) i bieżący tytuł. */
  bar: { where: string; now: string };
  /** Powrót o jeden poziom wyżej na pasku mobilnym. */
  back?: { to: string; label: string };
  /** Aktywne podświetlenie pozycji „Wszystkie podręczniki” u góry menu. */
  inCatalog?: boolean;
  /** Adres odsyłacza „Wszystkie podręczniki” (np. z zachowaną wybraną podstawą programową). */
  catalogHref?: string;
  children: ReactNode;
}) {
  const [mode, setMode] = useState<SideMode>(initialMode);
  const split = useContext(LessonSplitContext);
  const [temporaryMenu, setTemporaryMenu] = useState(false);
  const effectiveMode: SideMode = split ? (temporaryMenu ? "full" : "rail") : mode;
  const menuLabel = effectiveMode === "full" ? "Zwiń menu" : "Rozwiń menu";
  const [drawer, setDrawer] = useState(false);
  const [tip, setTip] = useState<{ text: string; top: number; left: number } | null>(null);
  const [theme, setTheme] = useTheme();
  const { openSearch } = useShell();
  const location = useLocation();

  // kolor przedmiotu trafia na <html>, żeby miały go też dymki i okna rysowane poza ramą
  useLayoutEffect(() => {
    if (!color) return;
    document.documentElement.style.setProperty("--subject", color);
    return () => {
      document.documentElement.style.removeProperty("--subject");
    };
  }, [color]);

  useEffect(() => setDrawer(false), [location.pathname, location.hash, location.search]);
  useEffect(() => {
    setTemporaryMenu(false);
    setTip(null);
  }, [split, location.key]);
  useEffect(() => {
    if (!drawer && !temporaryMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || document.querySelector(".term-popover, .search-overlay")) return;
      e.preventDefault();
      setDrawer(false);
      setTemporaryMenu(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawer, temporaryMenu]);

  const toggleMode = useCallback(() => {
    setTip(null);
    if (split) {
      setTemporaryMenu((open) => !open);
      return;
    }
    setMode((m) => {
      const next = m === "full" ? "rail" : "full";
      try {
        localStorage.setItem(SIDE_KEY, next);
      } catch {
        /* zostaje do końca wizyty */
      }
      return next;
    });
  }, [split]);

  // podpisy przy zwiniętym menu: pojawiają się obok listwy (menu ma własne przewijanie, więc dymek jest poza nim)
  const onOver = (e: MouseEvent<HTMLElement>) => {
    if (effectiveMode !== "rail" || drawer) return;
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tip]");
    if (!el) return setTip(null);
    const r = el.getBoundingClientRect();
    const sideBox = e.currentTarget.getBoundingClientRect();
    setTip({ text: el.dataset.tip ?? "", top: r.top + r.height / 2, left: sideBox.right + 10 });
  };

  return (
    <div className="app" data-side={effectiveMode} data-split={split || undefined} data-drawer={drawer ? "open" : undefined}>
      <header className="app-bar">
        {back ? (
          <Link to={back.to} className="app-bar-btn app-bar-back" aria-label={back.label} title={back.label}>
            {ICON.back}
          </Link>
        ) : (
          <Link to="/" className="app-bar-btn" aria-label="Strona główna" title="Strona główna">
            {ICON.home}
          </Link>
        )}
        <span className="app-bar-text">
          <span className="app-bar-where">{bar.where}</span>
          <span className="app-bar-now">{bar.now}</span>
        </span>
        <button className="app-bar-btn" onClick={openSearch} aria-label="Szukaj lekcji i tematów">
          {ICON.search}
        </button>
        <button className="app-bar-btn" onClick={() => setDrawer(true)} aria-expanded={drawer} aria-haspopup="dialog" aria-label="Otwórz menu">
          {ICON.menu}
        </button>
      </header>

      {split && temporaryMenu && <div className="peek-menu-scrim" onClick={() => setTemporaryMenu(false)} aria-hidden="true" />}
      {drawer && <div className="side-scrim" onClick={() => setDrawer(false)} />}
      <aside className="side" aria-label="Menu nawigacyjne" onMouseOver={onOver} onMouseLeave={() => setTip(null)}>
        <div className="side-head">
          <Logo />
          <button className="side-icon side-toggle" onClick={toggleMode} aria-expanded={effectiveMode === "full"} aria-label={menuLabel} data-tip={menuLabel}>
            {ICON.panel}
          </button>
          <button className="side-icon side-close" onClick={() => setDrawer(false)} aria-label="Zamknij menu">
            {ICON.close}
          </button>
        </div>

        <nav className="side-primary" aria-label="Główna nawigacja">
          <Link to="/" className="side-nav-item" data-tip="Strona główna">
            {ICON.home}
            <span>Strona główna</span>
          </Link>
          <Link to={catalogHref} className="side-nav-item" aria-current={inCatalog ? "page" : undefined} data-tip="Wszystkie podręczniki">
            {ICON.books}
            <span>Wszystkie podręczniki</span>
          </Link>
          <Link to={world3DPath} className="side-nav-item" data-tip={world3DName} aria-label={world3DName}>
            <World3DMark />
            <span>{world3DName}</span>
          </Link>
          <Link to={topicsPath} className="side-nav-item topics-link" data-tip={topicsName} aria-label={topicsName}>
            <TopicsMark />
            <span>{topicsName}</span>
          </Link>
        </nav>

        <div className="side-body">{side}</div>

        <div className="side-foot">
          <button className="side-tool" onClick={openSearch} data-tip="Szukaj (⌘K)">
            {ICON.search}
            <span>Szukaj</span>
            <kbd className="side-kbd">⌘K</kbd>
          </button>
          <Link to="/wersje#kalkulator" className="side-help-link" data-tip="Jaka podstawa mnie obowiązuje?">
            {ICON.compass}
            <span>Jaka podstawa mnie obowiązuje?</span>
          </Link>
          <div className="side-about-links" aria-label="O projekcie">
            <Link to="/o-projekcie" className="side-meta-link" data-tip="Manifest projektu">
              {ICON.manifest}
              <span>Manifest</span>
            </Link>
            <Link to="/o-projekcie#autor" className="side-meta-link" data-tip="O autorze">
              {ICON.author}
              <span>O autorze</span>
            </Link>
          </div>
          <Segmented className="theme-switch" role="group" aria-label="Motyw">
            <button aria-pressed={theme === "light"} onClick={() => setTheme("light")} data-tip="Jasny motyw">
              {ICON.sun}
              <span>Jasny</span>
            </button>
            <button aria-pressed={theme === "dark"} onClick={() => setTheme("dark")} data-tip="Ciemny motyw">
              {ICON.moon}
              <span>Ciemny</span>
            </button>
          </Segmented>
        </div>
      </aside>
      {tip && (
        <div className="side-tip" role="presentation" style={{ top: tip.top, left: tip.left }}>
          {tip.text}
        </div>
      )}

      <div className="app-main">{children}</div>
    </div>
  );
}

/** Karta podręcznika na górze menu lekcji: jednoznaczny powrót do spisu tematów z postępem. */
export function BookCard({
  subjectId,
  name,
  sub,
  done,
  total,
  to,
  current,
}: {
  subjectId: string;
  name: string;
  sub: string;
  done: number;
  total: number;
  to: string;
  /** Jesteśmy już na stronie spisu – karta nie jest wtedy odsyłaczem. */
  current?: boolean;
}) {
  const body = (
    <>
      {!current && (
        <span className="book-back-row">
          <span className="book-back-arrow" aria-hidden="true">
            ←
          </span>
          <span>Spis tematów</span>
        </span>
      )}
      <SubjectIcon subjectId={subjectId} size={42} still className="book-tile" />
      <span className="book-text">
        <strong>{name}</strong>
        <span>{sub}</span>
      </span>
      {total > 0 && (
        <span className="book-progress">
          <span className="book-bar" aria-hidden="true">
            <span style={{ width: `${(done / total) * 100}%` }} />
          </span>
          <span>
            {done} z {total}
          </span>
        </span>
      )}
    </>
  );
  const tip = current ? `${name} · ${sub}` : `← ${name} · spis tematów`;
  return current ? (
    <div className="book-card" data-tip={tip}>
      {body}
    </div>
  ) : (
    <Link className="book-card is-back" to={to} data-tip={tip} aria-label={`Wróć do spisu tematów: ${name}, ${sub}`}>
      {body}
    </Link>
  );
}
