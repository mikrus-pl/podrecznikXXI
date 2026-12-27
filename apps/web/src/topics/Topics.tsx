import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { useDocumentTitle } from "../lib/hooks";
import { NotFoundPage } from "../pages/NotFound";
import { topicsName, topicsPath } from "../components/TopicsMark";
import { TopicBar } from "./TopicBar";
import { chapterNumber, stepUrl, topicSize, topicUrl } from "./navigation";
import { Arrow, Chevron, type Step, type Topic } from "./lesson";
import { topics } from "./catalog";
import "./shell.css";
import "./topics.css";

function Contents({ topic, current }: { topic: Topic; current?: Step }) {
  return (
    <nav aria-label="Rozdziały tematu" className="topic-chapters">
      {topic.chapters.map((chapter, i) => (
        <details key={chapter.id} open={current && chapter.steps.includes(current)} name={`chapters-${topic.id}`}>
          <summary>
            <span>{chapterNumber(i)}</span>
            {chapter.title}
            <svg className="topic-plus" viewBox="0 0 20 20" width="18" height="18" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M2 10h16"/><path d="M10 2v16"/></svg>
          </summary>
          {!current && <p className="topic-chapter-blurb">{chapter.opening}</p>}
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
  useDocumentTitle(topicsName);
  return (
    <div className="topic-index">
      <header className="topic-intro">
        <h1>Sięgając <em>dalej</em></h1>
        <p>Jak komputer uczy się języka? Co zdradza światło odległej gwiazdy? Tu jest miejsce na pytania, które zostają po lekcjach.</p>
      </header>
      {topics.map(topic => (
        <section key={topic.id} className="topic-entry" aria-labelledby={topic.id}>
          <div>
            <div className="topic-data">{topic.field} / {topicSize(topic)}</div>
            <h2 id={topic.id}><Link to={topicUrl(topic)}>{topic.title}</Link></h2>
            <p>{topic.description}</p>
            <Link className="topic-cta" to={topicUrl(topic)}>Czytaj wprowadzenie <Arrow /></Link>
          </div>
          {topic.illustration}
          <details className="topic-directory">
            <summary>Spis rozdziałów <Chevron /></summary>
            <Contents topic={topic} />
          </details>
        </section>
      ))}
    </div>
  );
}

function Outline({ topic, step }: { topic: Topic; step?: Step }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="topic-outline" data-open={open}>
      <h2>{topic.title}</h2>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {topic.title} <span className="sr-only">Spis treści</span><Chevron />
      </button>
      <div className="topic-outline-list">
        <Link className="topic-opening" to={topicUrl(topic)} aria-current={step ? undefined : "page"}>Wprowadzenie</Link>
        <Contents topic={topic} current={step} />
      </div>
    </div>
  );
}

function Reader({ topic, steps, index }: { topic: Topic; steps: Step[]; index: number }) {
  const step = steps[index];
  const reading = step ?? topic.introduction;
  const readingId = step?.id ?? topic.id;
  const chapterIndex = step ? topic.chapters.findIndex(c => c.steps.includes(step)) : -1;
  const chapter = topic.chapters[chapterIndex];
  const prev = steps[index - 1];
  const next = steps[index + 1];
  const article = useRef<HTMLElement>(null);
  const rail = useRef<HTMLElement>(null);
  useDocumentTitle(`${reading.title} · ${topic.title}`);
  // Przy wejściu z wyszukiwarki lub linku przesuń tylko spis, bez przewijania artykułu.
  useLayoutEffect(() => {
    const panel = rail.current!;
    if (panel.scrollHeight <= panel.clientHeight) return;
    const active = panel.querySelector<HTMLElement>('[aria-current]')!;
    const rect = active.getBoundingClientRect();
    const top = rect.top - panel.getBoundingClientRect().top;
    if (top < 0 || top + rect.height > panel.clientHeight) {
      panel.scrollTop += top + (rect.height - panel.clientHeight) / 2;
    }
  }, [step]);
  useEffect(() => {
    article.current!.focus({ preventScroll: true });
  }, [step]);

  return (
    <div className="topic-reader">
      <aside className="topic-rail" ref={rail}>
        <Link to={topicsPath}><Arrow back /> Wszystkie tematy</Link>
        <Outline key={readingId} topic={topic} step={step} />
      </aside>
      <article className="topic-article" key={readingId} tabIndex={-1} ref={article} aria-labelledby="topic-heading">
        {chapter ? <div className="topic-position">
          <div className="topic-position-meta">
            <span><b>Rozdział {chapterNumber(chapterIndex)} /</b> {chapter.title}</span>
            <span><b>Krok</b> {index + 1} z {steps.length}</span>
          </div>
          <div className="topic-progress"><span style={{ width: `${100 * (index + 1) / steps.length}%` }} /></div>
        </div> : <div className="topic-data topic-prelude">{topic.title} / Wprowadzenie</div>}
        {chapter && chapter.steps[0] === step && <p className="topic-chapter-blurb">{chapter.opening}</p>}
        <h1 id="topic-heading">{reading.title}</h1>
        <div className="topic-flow">{reading.body}</div>
        {reading.sources && (
          <details className="topic-sources">
            <summary><Chevron /> Źródła i dalsza lektura</summary>
            <ul>
              {reading.sources.map(source => (
                <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>
              ))}
            </ul>
          </details>
        )}
        <nav className="topic-turn" aria-label="Przejdź do kroku">
          {step && <Link to={prev ? stepUrl(topic, prev) : topicUrl(topic)} className="topic-prev">
            <Arrow back /> {prev ? "Wstecz" : "Wprowadzenie"}
          </Link>}
          <Link className="topic-cta" to={next ? stepUrl(topic, next) : topicsPath}>
            {!step ? "Czytaj pierwszy rozdział" : next ? "Dalej" : "Wszystkie tematy"} <Arrow />
          </Link>
        </nav>
        {step?.questions && (
          <details className="topic-extras">
            <summary><Chevron /> Pytania dla chętnych</summary>
            {step.questions}
          </details>
        )}
      </article>
    </div>
  );
}

function TopicContent() {
  const { topicId, stepId } = useParams();
  if (!topicId) return <TopicsIndex />;
  const topic = topics.find(t => t.id === topicId);
  if (!topic) return <NotFoundPage />;
  const steps = topic.chapters.flatMap(chapter => chapter.steps);
  const index = stepId === undefined ? -1 : steps.findIndex(step => step.id === stepId);
  if (stepId && index === -1) return <NotFoundPage />;
  return <Reader key={topic.id} topic={topic} steps={steps} index={index} />;
}

export default function TopicsPage() {
  const { topicId } = useParams();
  return (
    <div className="topic-shell">
      <a href="#main" className="sr-only">Przejdź do treści</a>
      <TopicBar current={topicId} />
      <main id="main" className="topic-wrap">
        <TopicContent />
      </main>
      <footer className="topic-wrap topic-footer">
        <Link to="/">Podręcznik XXI</Link>
      </footer>
    </div>
  );
}
