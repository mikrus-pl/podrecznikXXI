import { Link, useParams } from "react-router";
import { ParticleFigure } from "../hero/ParticleFigure";
import { world3DName, world3DPath } from "../components/World3DMark";
import { useDocumentTitle } from "../lib/hooks";
import { NotFoundPage } from "../pages/NotFound";
import { worldTopics, type WorldTopic } from "./catalog";
import { Controls } from "./Controls";
import { handsElsewhere, isPhone } from "./phone";
import { TopicStage } from "./TopicStage";
import hand from "./dlon.webp";
import "./World3D.css";

const ATOM = ["atom"];

function Welcome() {
  useDocumentTitle(world3DName);
  const phone = isPhone();
  const byHands = (
    <div>
      <svg viewBox="0 0 32 32" width="40" height="40" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 19V7a2 2 0 0 1 4 0v8V4a2 2 0 0 1 4 0v11V6a2 2 0 0 1 4 0v10-6a2 2 0 0 1 4 0v10c0 6-3 10-9 10-4 0-7-2-9-5l-5-8c-1.6-2.7 1.4-4.7 3.4-2.7z" />
      </svg>
      <p>
        <strong>Dłońmi przed kamerą.</strong>{" "}
        {phone
          ? handsElsewhere
          : "Włączysz ją po otwarciu modelu. Obraz z kamery zostaje na Twoim urządzeniu."}
      </p>
    </div>
  );
  const byTouch = (
    <div>
      <svg viewBox="0 0 32 32" width="40" height="40" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="9" y="3" width="14" height="26" rx={phone ? 3 : 7} />
        <path d={phone ? "M14.5 25h3" : "M16 8v5"} />
      </svg>
      <p>
        <strong>{phone ? "Dotykiem." : "Myszką, klawiaturą albo dotykiem."}</strong> Od razu, bez kamery.
        Wszystkie ruchy opisujemy <a href="#world-controls-heading">na dole strony</a>.
      </p>
    </div>
  );
  return (
    <header className="world-welcome">
      <div>
        <h1>Witaj w świecie <span className="gradient-text">3D</span></h1>
        <p className="world-lead">
          {phone
            ? "Obróć palcem atom, zajrzyj do jego środka i zobacz, z czego jest zrobiony świat."
            : "Obróć atom, zajrzyj do jego środka i zobacz, z czego jest zrobiony świat. Dłońmi albo myszką."}
        </p>
      </div>
      <div className="world-hand">
        <img src={hand} width="1672" height="941" alt="" />
        {/* Ten sam rysunek z cząstek co w scenie otwarcia strony głównej portalu. */}
        <div className="world-hand-atom">
          <ParticleFigure figures={ATOM} current="atom" hint={false} label="Atom z cząstek światła nad otwartą dłonią" />
        </div>
      </div>
      <div className="world-modes">
        <h2>{phone ? "Jak sterować" : "Dwa sposoby, które działają razem"}</h2>
        {phone ? <>{byTouch}{byHands}</> : <>{byHands}{byTouch}</>}
      </div>
    </header>
  );
}

/** Model na całym ekranie. Poza nim jest tylko powrót; menu, opisy sterowania i wybór tematu zostają na stronie trybu. */
function TopicPage({ topic }: { topic: WorldTopic }) {
  useDocumentTitle(`${topic.title} · ${world3DName}`);
  return (
    <main id="main">
      <h1 className="sr-only">{topic.title}: {topic.question}</h1>
      <TopicStage topic={topic} />
    </main>
  );
}

function TopicMenu() {
  return (
    <nav aria-labelledby="world-menu-heading">
      <div className="world-menu-header">
        <h2 id="world-menu-heading">Wybierz temat</h2>
      </div>
      <div className="world-menu">
        {worldTopics.map(topic => (
          <Link key={topic.id} to={`${world3DPath}/${topic.id}`} className="world-topic">
            <span className="world-illustration" data-topic={topic.id} aria-hidden="true" />
            <span>
              <strong>{topic.title}</strong>
              <span>{topic.summary ?? `${topic.levels.length} poziomy zbliżenia`}</span>
            </span>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default function World3DPage() {
  const { topicId } = useParams();
  const topic = worldTopics.find(item => item.id === topicId);
  if (topicId && !topic) return <NotFoundPage />;

  if (topic) return <TopicPage key={topic.id} topic={topic} />;

  return (
    <div className="page world3d">
      <Welcome />
      <TopicMenu />
      <Controls />
    </div>
  );
}
