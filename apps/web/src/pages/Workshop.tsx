import type { CSSProperties } from "react";
import { LessonMarkdown } from "../components/LessonMarkdown";
import { useDocumentTitle } from "../lib/hooks";
import source from "./pracownia.md?raw";
import "./Lesson.css";
import { subjectTint } from "../lib/color";

/** Pracownia widżetów – żywe przykłady widżetów lekcji z zapisem YAML (dla autorów i nauczycieli). */
export function WorkshopPage() {
  useDocumentTitle("Pracownia widżetów");
  return (
    <div className="lesson-page" style={{ "--el": subjectTint("#2ee59d") } as CSSProperties}>
      <div className="page">
        <article className="lesson-article" style={{ paddingTop: 40 }}>
          <header className="lesson-hero">
            <p className="eyebrow">dla autorów podręczników</p>
            <h1>Pracownia widżetów</h1>
          </header>
          <LessonMarkdown markdown={source} />
        </article>
      </div>
    </div>
  );
}
