import { useEffect, useRef, useState } from "react";
import poster from "./slonce-znika.webp";
import "./slonce-znika.css";

/**
 * „Co by było, gdyby Słońce znikło?”: model Układu Słonecznego ze „Świata 3D” (`gesty/src/topics/uklad-sloneczny`, miejsce
 * `grawitacja`) z gotowym pokazem krok po kroku. Kod modelu i three.js pobierają się dopiero po kliknięciu, bo zbudowanie
 * układu zajmuje chwilę i przycinałoby przewijanie lekcji.
 */
export default function SlonceZnika() {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"plakat" | "wczytuje" | "model" | "blad">("plakat");

  const wanted = state === "wczytuje" || state === "model";
  useEffect(() => {
    const box = host.current;
    if (!wanted || !box) return;
    let gone = false;
    let close = () => {};
    void import("swiat-3d")
      .then(async ({ TOPICS, TopicView }) => {
        const topic = TOPICS.find((t) => t.id === "uklad-sloneczny");
        if (gone || !topic) return;
        const view = await TopicView.open(box, topic, { hands: false, control: "pointer", onControl: () => {}, quality: "medium", place: "grawitacja", embed: true });
        if (gone) {
          view.dispose();
          return;
        }
        close = () => view.dispose();
        setState("model");
        view.startShow();
        // Na telefonie rama zajmuje prawie cały ekran, więc dosuwamy ją tak, żeby było widać i model, i przyciski.
        box.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      })
      .catch(() => {
        if (!gone) setState("blad");
      });
    return () => {
      gone = true;
      close();
    };
  }, [wanted]);

  return (
    <div className="world-embed topic-host" ref={host}>
      {state !== "model" && (
        <div className="world-embed-poster">
          <img src={poster} alt="Słońce, a wokół niego cztery najbliższe planety. Od Ziemi odchodzą dwie strzałki: w bok i w stronę Słońca." loading="lazy" />
          {state === "blad" ? (
            <p role="status">Nie udało się pokazać modelu. Ta przeglądarka może nie wyświetlać grafiki 3D.</p>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => setState("wczytuje")} disabled={state === "wczytuje"}>
              {state === "wczytuje" ? "Buduję model…" : "Zabierz Słońce i zobacz, co się stanie"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
