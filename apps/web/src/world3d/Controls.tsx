import { useState } from "react";
import { GestureDrawing } from "./GestureDrawing";
import { gestures } from "./gestures";
import { handsElsewhere, isPhone } from "./phone";

const direct: { title: string; rows: [string, string][] }[] = [
  {
    title: "Myszka",
    rows: [
      ["przeciągnij", "obrót modelu"],
      ["kółko", "przybliżanie i oddalanie"],
      ["podpis z „i”", "wyjaśnienie"],
      ["podpis ze strzałką", "poziom głębiej"],
    ],
  },
  {
    title: "Klawiatura",
    rows: [
      ["↓", "poziom głębiej"],
      ["↑", "poziom wyżej"],
      ["← →", "obrót modelu"],
      ["+ −", "przybliżanie i oddalanie"],
      ["spacja", "zatrzymanie ruchu"],
      ["Esc", "zamknięcie wyjaśnienia lub pokazu"],
    ],
  },
  {
    title: "Tablet i telefon",
    rows: [
      ["jeden palec", "obrót modelu"],
      ["dwa palce", "przybliżanie i oddalanie"],
      ["numer", "wyjaśnienie"],
      ["numer w żółtej ramce", "poziom głębiej"],
    ],
  },
];

/** Siedem gestów dłoni: wybrany duży i w ruchu, obok spis. */
function Gestures() {
  const [chosen, setChosen] = useState(0);
  const gesture = gestures[chosen]!;

  return (
    <>
      <p className="world-status">Włączysz je po otwarciu modelu. Kliknij gest, żeby zobaczyć go w ruchu.</p>
      <div className="world-gestures">
        <figure>
          <GestureDrawing gesture={gesture} play />
          <figcaption aria-live="polite">
            <strong>{gesture.name}: {gesture.does}</strong>
            <span>{gesture.text}</span>
          </figcaption>
        </figure>
        <ul>
          {gestures.map((item, i) => (
            <li key={item.id}>
              <button type="button" aria-pressed={i === chosen} onClick={() => setChosen(i)}>
                <GestureDrawing gesture={item} />
                <span><strong>{item.name}</strong> <span>{item.does}</span></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/**
 * Jak sterować modelem: gesty dłoni z dużym, ruchomym rysunkiem, a pod nimi myszka, klawiatura i dotyk.
 * Telefon pokazuje tylko dotyk i informację, gdzie działa sterowanie dłońmi.
 */
export function Controls() {
  const phone = isPhone();

  return (
    <section className="world-controls" aria-labelledby="world-controls-heading">
      <h2 id="world-controls-heading">Jak sterować modelem</h2>
      {!phone && (
        <p className="world-status">
          Dłońmi przed kamerą albo myszką i klawiaturą. Oba sposoby działają jednocześnie, więc można je dowolnie łączyć.
        </p>
      )}

      {!phone && <><h3>Gesty dłoni</h3><Gestures /></>}

      {!phone && <h3>Bez kamery</h3>}
      <div className="world-direct">
        {(phone ? direct.slice(-1) : direct).map(group => (
          <div key={group.title}>
            <h4>{phone ? "Dotykiem" : group.title}</h4>
            <dl>
              {group.rows.map(([how, does]) => (
                <div key={how}><dt>{how}</dt><dd>{does}</dd></div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      {phone
        ? <><h3>Gesty dłoni przed kamerą</h3><p className="world-status">{handsElsewhere}</p></>
        : <p className="world-status">Klawisze działają od razu po otwarciu modelu.</p>}
    </section>
  );
}
