import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import type { SearchHit } from "@podrecznik/shared";
import { fetchSearch } from "../lib/api";
import "./SearchDialog.css";

const KIND_LABEL: Record<SearchHit["kind"], string> = {
  subject: "Przedmiot",
  lesson: "Lekcja",
  requirement: "Wymaganie",
};

const VERSION_LABEL = (v?: string) => (v ? v.replace("pp", "PP ") : "");

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 10);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (q.trim().length < 2) {
      setHits([]);
      return;
    }
    setLoading(true);
    const ctrl = { cancelled: false };
    const t = setTimeout(async () => {
      try {
        const res = await fetchSearch(q);
        if (!ctrl.cancelled) {
          setHits(res.hits);
          setActive(0);
        }
      } finally {
        if (!ctrl.cancelled) setLoading(false);
      }
    }, 160);
    return () => {
      ctrl.cancelled = true;
      clearTimeout(t);
    };
  }, [q]);

  if (!open) return null;

  const go = (h: SearchHit | undefined) => {
    if (!h) return;
    onClose();
    navigate(h.href);
  };

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Wyszukiwarka" onMouseDown={onClose}>
      <div className="search-panel glass" onMouseDown={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Szukaj: ułamki, prawo Ohma…"
            aria-label="Szukaj"
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(hits.length - 1, a + 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(0, a - 1));
              }
              if (e.key === "Enter") go(hits[active]);
            }}
          />
          <span className="kbd search-esc">Esc</span>
          <button type="button" className="search-close" onClick={onClose} aria-label="Zamknij wyszukiwarkę">
            ✕
          </button>
        </div>
        <div className="search-results" role="listbox">
          {q.trim().length < 2 && (
            <div className="search-hint">
              Szukaj tematów lekcji, przedmiotów i wymagań podstawy programowej. Wpisz co najmniej 2 znaki.
            </div>
          )}
          {q.trim().length >= 2 && loading && hits.length === 0 && <div className="search-hint">Szukam…</div>}
          {q.trim().length >= 2 && !loading && hits.length === 0 && (
            <div className="search-hint">Nic nie znaleziono dla „{q.trim()}”. Spróbuj innego słowa.</div>
          )}
          {hits.map((h, i) => (
            <button
              key={`${h.href}-${i}`}
              role="option"
              aria-selected={i === active}
              className={`search-hit${i === active ? " active" : ""}${h.kind === "lesson" && h.hasContent === false ? " is-upcoming" : ""}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(h)}
            >
              <span className={`pill ${h.kind === "lesson" ? "lime" : h.kind === "subject" ? "pink" : "cyan"}`}>{KIND_LABEL[h.kind]}</span>
              <span className="search-hit-body">
                <span className="search-hit-title">
                  {h.title}
                  {h.hasScene && <span className="search-hit-tag">Symulacja</span>}
                  {h.kind === "lesson" && h.hasContent === false && <span className="search-hit-tag is-plan">W przygotowaniu</span>}
                </span>
                <span className="search-hit-snippet">{h.snippet}</span>
              </span>
              {/* lekcja mówi o klasie i podstawie w opisie; kolumna z wersją zostaje dla wymagań podstawy */}
              {h.kind === "requirement" && (
                <span className="dim mono search-hit-meta">
                  {VERSION_LABEL(h.versionId)} {h.school?.toUpperCase()}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
