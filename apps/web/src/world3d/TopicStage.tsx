import type { Control } from "swiat-3d";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { world3DName, world3DPath } from "../components/World3DMark";
import type { WorldTopic } from "./catalog";
import { isComputer, isPhone } from "./phone";

/** Wybór z tej wizyty: pytanie pada raz, a kolejne modele otwierają się z tym samym sterowaniem. */
let control: Control | undefined;

/**
 * Model tematu na całym ekranie, z przyciskiem powrotu w rogu. Kod modeli i three.js pobierają się dopiero tutaj, po otwarciu tematu,
 * a rozpoznawanie dłoni jeszcze później: gdy ktoś sam włączy kamerę.
 */
export function TopicStage({ topic }: { topic: WorldTopic }) {
  const host = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLAnchorElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const box = host.current;
    if (!box) return;
    let gone = false;
    let close = () => {};
    setFailed(false);
    void import("swiat-3d")
      .then(async ({ TOPICS, TopicView }) => {
        const model = TOPICS.find(item => item.id === topic.id);
        if (gone || !model) return;
        const phone = isPhone();
        const view = await TopicView.open(box, model, {
          globalKeys: true, corner: back.current, hands: !phone, quality: phone ? "medium" : "high",
          control: control ?? (isComputer() ? "ask" : "pointer"),
          onControl: next => { control = next; },
        });
        if (gone) view.dispose();
        else close = () => view.dispose();
      })
      .catch(() => {
        if (!gone) setFailed(true);
      });
    return () => {
      gone = true;
      close();
    };
  }, [topic]);

  return (
    <div className="world-stage topic-host" ref={host}>
      <Link className="world-back" to={world3DPath} ref={back}><span aria-hidden="true">←</span> {world3DName}</Link>
      {failed && (
        <p className="world-stage-failed" role="status">
          Nie udało się pokazać modelu. Ta przeglądarka może nie wyświetlać grafiki 3D.
        </p>
      )}
    </div>
  );
}
