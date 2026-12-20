import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { TopicsMark, topicsName, topicsPath } from "../components/TopicsMark";
import { topics } from "./catalog";
import { Arrow, Chevron } from "./lesson";
import { findTopics, stepUrl } from "./navigation";

function TopicMenu({ current }: { current?: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const el = menu.current!;
    function closeOutside(event: Event) {
      if (!el.contains(event.target as Node)) el.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (el.open && event.key === "Escape") {
        el.open = false;
        el.querySelector("summary")!.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <details ref={menu} className="topic-menu">
      <summary>Tematy <Chevron /></summary>
      <nav aria-label="Wybór tematu" onClick={() => { menu.current!.open = false; }}>
        <Link to={topicsPath} aria-current={!current ? "page" : undefined}>Wszystkie tematy <Arrow /></Link>
        {topics.map(topic => (
          <Link key={topic.id} to={stepUrl(topic, topic.chapters[0].steps[0])}
            aria-current={current === topic.id ? "true" : undefined}>
            <span>{topic.field}</span>
            {topic.title}
          </Link>
        ))}
      </nav>
    </details>
  );
}

function TopicSearch() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const hits = findTopics(topics, query);
  const navigate = useNavigate();

  function openSearch() {
    dialog.current!.showModal();
    input.current!.focus();
  }
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (dialog.current!.open || e.defaultPrevented) return;
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.matches("input,textarea"));
      if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typing)) {
        e.preventDefault();
        openSearch();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button className="topic-search-trigger" type="button" onClick={openSearch} aria-label="Szukaj w Sięgając dalej" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" width="23" height="23" stroke="currentColor" strokeWidth="1.7" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7.5"/><path d="m15.5 15.5 6 6"/>
        </svg>
      </button>
      <dialog className="topic-search" ref={dialog} aria-label="Szukaj tematu, rozdziału lub kroku"
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onClose={() => setQuery("")}>
        <form onSubmit={e => {
          e.preventDefault();
          if (hits.length) {
            dialog.current!.close();
            navigate(hits[0]!.href);
          }
        }}>
          <input type="search" autoComplete="off" ref={input} value={query} onChange={e => setQuery(e.target.value)}
            aria-label="Szukaj tematu, rozdziału lub kroku" placeholder="Temat, rozdział lub krok…"/>
          <button type="button" onClick={() => dialog.current!.close()} aria-label="Zamknij wyszukiwarkę">
            <svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="m5 5 14 14M19 5 5 19"/>
            </svg>
          </button>
        </form>
        <div className="topic-results">
          {hits.map(hit => (
            <Link key={hit.href + hit.title} to={hit.href} onClick={() => dialog.current!.close()}>
              <span>{hit.context}</span>{hit.title}
            </Link>
          ))}
          {!hits.length && <p role="status">Brak wyników. Spróbuj wpisać krótszą frazę.</p>}
        </div>
      </dialog>
    </>
  );
}

export function TopicBar({ current }: { current?: string }) {
  return (
    <header className="topic-bar">
      <div className="topic-wrap topic-bar-inner">
        <Link className="topic-brand" to={topicsPath} aria-label={topicsName}>
          <TopicsMark /><span>{topicsName}</span>
        </Link>
        <TopicMenu current={current} />
        <Link to="/podreczniki" className="topic-books">
          <Arrow back />
          <svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none" aria-hidden="true">
            <path d="M12 6C9 3.5 5 3 1.7 4.7v14C5 17 9 17.5 12 20c3-2.5 7-3 10.3-1.3v-14C19 3 15 3.5 12 6v14"/>
          </svg>
          Podręczniki
        </Link>
        <TopicSearch />
      </div>
    </header>
  );
}
