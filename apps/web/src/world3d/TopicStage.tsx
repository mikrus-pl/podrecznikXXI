import { useEffect, useRef, useState } from "react";
import type { WorldTopic } from "./catalog";
import { isPhone } from "./phone";

/**
 * Model tematu w portalu. Kod modeli i three.js pobierają się dopiero tutaj, po otwarciu tematu,
 * a rozpoznawanie dłoni jeszcze później: gdy ktoś sam włączy kamerę.
 */
export function TopicStage({ topic, onLevel }: { topic: WorldTopic; onLevel: (level: number) => void }) {
  const host = useRef<HTMLDivElement>(null);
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
        const view = await TopicView.open(box, model, { onLevel, hands: !phone, quality: phone ? "medium" : "high" });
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
  }, [topic, onLevel]);

  return (
    <div className="world-stage topic-host" ref={host}>
      {failed && (
        <p className="world-stage-failed" role="status">
          Nie udało się pokazać modelu. Ta przeglądarka może nie wyświetlać grafiki 3D.
        </p>
      )}
    </div>
  );
}
