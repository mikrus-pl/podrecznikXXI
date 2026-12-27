import { useState, type ReactNode } from "react";
import { blekit, linie, tlo } from "../kit/Plansza";

interface ProbaProps {
  children: ReactNode;
  pytanie: string;
  opcje: readonly string[];
  wybrane: readonly number[];
  wybierz: (opcja: number) => void;
}

/** Przyciski należą do bieżącej próby, niezależnej od wyboru przykładu w przewodniku. */
export function Proba({ children, pytanie, opcje, wybrane, wybierz }: ProbaProps) {
  return (
    <div style={{ display: "grid", height: "100%", gridTemplateRows: "minmax(0,1fr) auto", paddingBottom: 12 }}>
      <div style={{ position: "relative" }} aria-live="polite" aria-atomic="true">
        {children}
      </div>
      <div
        className="chemia-proba"
        role="group"
        aria-label={pytanie}
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 6,
          position: "relative",
          zIndex: 1,
        }}
      >
        {opcje.map((opcja, i) => {
          const aktywna = wybrane.includes(i);
          return (
            <button
              key={opcja}
              type="button"
              aria-pressed={aktywna}
              style={{
                borderRadius: 12,
                border: "1px solid " + (aktywna ? blekit : linie),
                color: aktywna ? tlo : blekit,
                background: aktywna ? blekit : tlo,
                minWidth: 42,
                minHeight: 42,
                padding: "5px 10px",
                fontSize: 15,
                fontWeight: 650,
                cursor: "pointer",
              }}
              onClick={() => wybierz(i)}
            >
              {opcja}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface RozpoznajProps {
  pytanie: string;
  opcje: readonly string[];
  poprawna: number;
  wskazowka: string;
  wyjasnienie: string;
  rysuj: (wynik: string, odslon: boolean) => ReactNode;
}

/** Przed odpowiedzią nie zdradzamy nazwy ani miejsca rozstrzygającego o klasyfikacji. */
export function Rozpoznaj({ pytanie, opcje, poprawna, wskazowka, wyjasnienie, rysuj }: RozpoznajProps) {
  const [wybor, ustaw] = useState<number | null>(null);
  const podpis = wybor === null ? pytanie : wybor === poprawna ? wyjasnienie : wskazowka;
  return (
    <Proba
      pytanie={pytanie}
      opcje={opcje}
      wybrane={wybor === null ? [] : [wybor]}
      wybierz={(i) => ustaw(wybor === i ? null : i)}
    >
      {rysuj(podpis, wybor !== null)}
    </Proba>
  );
}
