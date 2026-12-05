import { useCallback, useEffect, useLayoutEffect, useState, type MouseEvent, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { useTheme } from "../../lib/theme";
import { Logo } from "../Logo";
import { Segmented } from "../Segmented";
import { SubjectIcon } from "../subject-icons/SubjectIcon";
import { useShell } from "./ShellContext";
import "./shell.css";

/**
 * Rama widoków nauki: pływające menu boczne (pełne albo zwinięte ręcznie do wąskiej listwy), a obok treść.
 * Na telefonie i tablecie (poniżej 1024 px) menu chowa się do szuflady, a u góry zostaje pasek nawigacji:
 * powrót o poziom wyżej, kontekst miejsca, szybkie szukanie i przycisk menu.
 * Stopka menu bocznego jest stała na każdym ekranie nauki: Wszystkie podręczniki, Szukaj, Motyw.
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
  // pełne menu już od 1024 px (typowy laptop i okno obok siebie); zwinięcie do listwy pozostaje wyborem użytkownika
  return "full";
}

const svg = (children: ReactNode, size = 20) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const ICON = {
  back: svg(<path d="M19 12H5M11 6l-6 6 6 6" />, 19),
  books: svg(
    <>
      <path d="M3 6.4c3-1.2 6-1.1 9 .6 3-1.7 6-1.8 9-.6v11.2c-3-1.2-6-1.1-9 .6-3-1.7-6-1.8-9-.6z" />
      <path d="M12 7v11.2" />
    </>,
  ),
  search: svg(
    <>
      <circle cx="11" cy="11" r="6.6" />
      <path d="m20 20-4.2-4.2" />
    </>,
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
  children,
}: {
  /** Zawartość menu bocznego – między znakiem a stałą stopką narzędzi. */
  side: ReactNode;
  /** Kolor przedmiotu z katalogu; akcent `--el` wylicza z niego arkusz stylów, osobno dla każdego motywu. */
  color?: string;
  /** Pasek na telefonie i tablecie: gdzie jestem (drobnym pismem) i bieżący tytuł. */
  bar: { where: string; now: string };
  /** Powrót o jeden poziom wyżej na pasku mobilnym (Lekcja → Spis tematów → Półka klasy → Wszystkie podręczniki). */
  back?: { to: string; label: string };
  /** Aktywne podświetlenie pozycji „Wszystkie podręczniki” w stopce menu. */
  inCatalog?: boolean;
  children: ReactNode;
}) {
  const [mode, setMode] = useState<SideMode>(initialMode);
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
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  const toggleMode = useCallback(() => {
    setMode((m) => {
      const next = m === "full" ? "rail" : "full";
      try {
        localStorage.setItem(SIDE_KEY, next);
      } catch {
        /* zostaje do końca wizyty */
      }
      return next;
    });
    setTip(null);
  }, []);

  // podpisy przy zwiniętym menu: pojawiają się obok listwy (menu ma własne przewijanie, więc dymek jest poza nim)
  const onOver = (e: MouseEvent<HTMLElement>) => {
    if (mode !== "rail" || drawer) return;
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tip]");
    if (!el) return setTip(null);
    const r = el.getBoundingClientRect();
    const sideBox = e.currentTarget.getBoundingClientRect();
    setTip({ text: el.dataset.tip ?? "", top: r.top + r.height / 2, left: sideBox.right + 10 });
  };

  return (
    <div className="app" data-side={mode} data-drawer={drawer ? "open" : undefined}>
      <header className="app-bar">
        {back ? (
          <Link to={back.to} className="app-bar-btn app-bar-back" aria-label={back.label} title={back.label}>
            {ICON.back}
          </Link>
        ) : (
          <Link to="/" className="app-bar-btn" aria-label="Podręcznik XXI – strona główna" title="Strona główna">
            {ICON.books}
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

      {drawer && <div className="side-scrim" onClick={() => setDrawer(false)} />}
      <aside className="side" aria-label="Menu nawigacyjne" onMouseOver={onOver} onMouseLeave={() => setTip(null)}>
        <div className="side-head">
          <Logo />
          <button className="side-icon side-toggle" onClick={toggleMode} aria-label={mode === "full" ? "Zwiń menu" : "Rozwiń menu"} data-tip="Rozwiń menu">
            {ICON.panel}
          </button>
          <button className="side-icon side-close" onClick={() => setDrawer(false)} aria-label="Zamknij menu">
            {ICON.close}
          </button>
        </div>
        <div className="side-body">{side}</div>
        <div className="side-foot">
          <Link to="/podreczniki?widok=wszystkie" className="side-tool" aria-current={inCatalog ? "page" : undefined} data-tip="Wszystkie podręczniki">
            {ICON.books}
            <span>Wszystkie podręczniki</span>
          </Link>
          <button className="side-tool" onClick={openSearch} data-tip="Szukaj (⌘K)">
            {ICON.search}
            <span>Szukaj</span>
            <kbd className="side-kbd">⌘K</kbd>
          </button>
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
