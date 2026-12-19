import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { useDocumentTitle } from "../lib/hooks";
import { NotFoundPage } from "../pages/NotFound";
import { Arrow, Chevron, type Step, type Topic } from "./lesson";
import { topics } from "./catalog";
import "./topics.css";

function stepUrl(topic: Topic, step: Step) {
  const base = `/tematy/${topic.id}`;
  return step === topic.chapters[0].steps[0] ? base : `${base}/${step.id}`;
}

function Contents({ topic, current }: { topic: Topic; current?: Step }) {
  return (
    <nav aria-label="Rozdziały tematu" className="topic-chapters">
      {topic.chapters.map((chapter, i) => (
        <details key={chapter.id} open={current && chapter.steps.includes(current)} name={`chapters-${topic.id}`}>
          <summary>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {chapter.title}
            <Chevron />
          </summary>
          <ol>
            {chapter.steps.map(step => (
              <li key={step.id}>
                <Link aria-current={step === current ? "step" : undefined} to={stepUrl(topic, step)}>{step.title}</Link>
              </li>
            ))}
          </ol>
        </details>
      ))}
    </nav>
  );
}

function TopicsIndex() {
  useDocumentTitle("Wielkie zagadnienia");
  return (
    <div className="page topic-index">
      <h1>Wielkie zagadnienia</h1>
      <p className="topic-lead">Duże pomysły matematyki i nauki rozłożone na małe kroki — z interaktywnymi doświadczeniami i odsyłaczami do szkolnych podstaw, gdy trzeba coś przypomnieć.</p>
      {topics.map(topic => (
        <section key={topic.id} className="topic-entry">
          <div>
            <h2>{topic.title}</h2>
            <p>{topic.description}</p>
            <Link className="btn btn-primary" to={stepUrl(topic, topic.chapters[0].steps[0])}>
              Zacznij od początku <Arrow />
            </Link>
          </div>
          <Contents topic={topic} />
        </section>
      ))}
    </div>
  );
}

function Outline({ topic, step }: { topic: Topic; step: Step }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="topic-outline" data-open={open}>
      <h2>{topic.title}</h2>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {topic.title} <span className="sr-only">Spis treści</span><Chevron />
      </button>
      <Contents topic={topic} current={step} />
    </div>
  );
}

function Reader({ topic, steps, index }: { topic: Topic; steps: Step[]; index: number }) {
  const step = steps[index]!;
  const chapterIndex = topic.chapters.findIndex(c => c.steps.includes(step));
  const chapter = topic.chapters[chapterIndex]!;
  const prev = steps[index - 1];
  const next = steps[index + 1];
  const heading = useRef<HTMLHeadingElement>(null);
  useDocumentTitle(`${step.title} · ${topic.title}`);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  return (
    <div className="page topic-reader">
      <aside className="topic-rail">
        <Link to="/tematy"><Arrow back /> Wszystkie tematy</Link>
        <Outline key={step.id} topic={topic} step={step} />
      </aside>
      <article className="topic-article" key={step.id}>
        <div className="topic-position">
          <div className="topic-position-meta">
            <span>Rozdział {chapterIndex + 1} · {chapter.title}</span>
            <span>Krok {index + 1} z {steps.length}</span>
          </div>
          <div className="topic-progress"><span style={{ width: `${100 * (index + 1) / steps.length}%` }} /></div>
        </div>
        <h1 tabIndex={-1} ref={heading}>{step.title}</h1>
        <div className="topic-flow">{step.body}</div>
        {step.sources && (
          <details className="topic-sources">
            <summary><Chevron /> Źródła do tego kroku</summary>
            <ul>
              {step.sources.map(source => (
                <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>
              ))}
            </ul>
          </details>
        )}
        <nav className="topic-turn" aria-label="Przejdź do kroku">
          {prev && <Link to={stepUrl(topic, prev)} className="btn btn-ghost"><Arrow back /> Wstecz</Link>}
          <Link className="btn btn-primary" to={next ? stepUrl(topic, next) : "/tematy"}>
            {next ? "Dalej" : "Wszystkie tematy"} <Arrow />
          </Link>
        </nav>
      </article>
    </div>
  );
}

export default function TopicsPage() {
  const { topicId, stepId } = useParams();
  if (!topicId) return <TopicsIndex />;
  const topic = topics.find(t => t.id === topicId);
  if (!topic) return <NotFoundPage />;
  const steps = topic.chapters.flatMap(chapter => chapter.steps);
  const index = stepId ? steps.findIndex(step => step.id === stepId) : 0;
  if (index === -1) return <NotFoundPage />;
  return <Reader topic={topic} steps={steps} index={index} />;
}
