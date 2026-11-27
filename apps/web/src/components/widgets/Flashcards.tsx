import { useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface FlashcardsSpec {
  title?: string;
  cards: { front: string; back: string }[];
}

export function Flashcards({ spec }: { spec: FlashcardsSpec }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const cards = spec.cards ?? [];
  const card = cards[i];
  if (!card) return null;
  const go = (d: number) => {
    setFlipped(false);
    setTimeout(() => setI((x) => (x + d + cards.length) % cards.length), 120);
  };
  return (
    <div className="widget flashcards">
      <div className="widget-label">
        <span>⧉</span> {spec.title ?? "Fiszki"} <span className="dim mono" style={{ marginLeft: "auto" }}>{i + 1}/{cards.length}</span>
      </div>
      <button className={`flashcard${flipped ? " flipped" : ""}`} onClick={() => setFlipped((f) => !f)} aria-label="Odwróć fiszkę">
        <span className="flashcard-face front">
          <MiniMarkdown text={card.front} />
        </span>
        <span className="flashcard-face back">
          <MiniMarkdown text={card.back} />
        </span>
      </button>
      <div className="row" style={{ justifyContent: "center" }}>
        <button className="btn btn-sm" onClick={() => go(-1)} aria-label="Poprzednia">
          ←
        </button>
        <span className="dim" style={{ fontSize: 13 }}>kliknij kartę, by ją odwrócić</span>
        <button className="btn btn-sm" onClick={() => go(1)} aria-label="Następna">
          →
        </button>
      </div>
    </div>
  );
}
