import { useRef, useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface FlashcardsSpec {
  title?: string;
  cards: { front: string; back: string }[];
}

export function Flashcards({ spec }: { spec: FlashcardsSpec }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const timer = useRef<number | null>(null);
  const cards = spec.cards ?? [];
  const card = cards[i];
  if (!card) return null;
  const go = (d: number) => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    const step = () => setI((x) => (x + d + cards.length) % cards.length);
    if (flipped) {
      setFlipped(false);
      timer.current = window.setTimeout(step, 160);
    } else {
      step();
    }
  };
  return (
    <div
      className="widget flashcards"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(-1);
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(1);
        }
      }}
    >
      <div className="widget-label">
        <span>⧉</span> {spec.title ?? "Fiszki"}{" "}
        <span className="dim mono" style={{ marginLeft: "auto" }}>
          {i + 1}/{cards.length}
        </span>
      </div>
      <button
        className={`flashcard${flipped ? " flipped" : ""}`}
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Odwróć fiszkę na przód" : "Odwróć fiszkę, by zobaczyć odpowiedź"}
        aria-pressed={flipped}
      >
        <span className="flashcard-face front">
          <span className="flashcard-tag">pojęcie</span>
          <MiniMarkdown text={card.front} glossary={false} />
        </span>
        <span className="flashcard-face back">
          <span className="flashcard-tag">wyjaśnienie</span>
          <MiniMarkdown text={card.back} glossary={false} />
        </span>
      </button>
      <div className="row" style={{ justifyContent: "center" }}>
        <button className="btn btn-sm" onClick={() => go(-1)} aria-label="Poprzednia fiszka">
          ← Poprzednia
        </button>
        <span className="dim" style={{ fontSize: 13 }}>
          kliknij kartę, by ją odwrócić
        </span>
        <button className="btn btn-sm" onClick={() => go(1)} aria-label="Następna fiszka">
          Następna →
        </button>
      </div>
    </div>
  );
}
